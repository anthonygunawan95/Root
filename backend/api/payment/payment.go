package payment

import (
	"context"
	"crypto/subtle"
	"encoding/base64"
	"encoding/json"
	"fmt"
	"io"
	"log/slog"
	"math/big"
	"math/rand"
	"net/http"
	"net/url"
	"os"
	"strconv"
	"strings"
	"time"

	"github.com/RootCreatorID/monorepo/backend/api/mailer"
	"github.com/RootCreatorID/monorepo/backend/db"
	"github.com/RootCreatorID/monorepo/backend/db/dbtype"
	"github.com/google/uuid"
	"github.com/jackc/pgx/v5/pgtype"
	"github.com/xendit/xendit-go/v6"
	"golang.org/x/crypto/bcrypt"
)

const (
	MaxWithdrawalOTPAttemptCount = 3
)

type Payment struct {
	db                      DB
	sendgrid                *mailer.Sendgrid
	logger                  *slog.Logger
	xenditClient            *xendit.APIClient
	xenditRedirectUrl       string
	withdrawalOTPTemplateID string
	// New layered architecture components
	repo    PaymentRepository
	service PaymentService
	handler *PaymentHandler

	httpClient *http.Client
}

const (
	WithdrawalStatusPending   = "PENDING"   //row created, otp sent, no money movement yet
	WithdrawalStatusProcessed = "PROCESSED" // otp verified, disbursement request sent to flip
	WithdrawalStatusDone      = "DONE"      // withdrawal done, flip disbursement done
	WithdrawalStatusCancelled = "CANCELLED" // withdrawal cancelled, flip disbursement cancelled
)

type DB interface {
	db.TxCreator[DB]

	GetUserBalance(ctx context.Context, userID string) (db.BalanceUserBalance, error)
	UpsertUserBalance(ctx context.Context, params db.UpsertUserBalanceParams) (db.BalanceUserBalance, error)
	CreateBalanceHistory(ctx context.Context, params db.CreateBalanceHistoryParams) (db.BalanceBalanceHistory, error)

	CreatePaymentOrder(ctx context.Context, params db.CreatePaymentOrderParams) (db.PaymentsOrder, error)
	GetPaymentOrderByID(ctx context.Context, id pgtype.UUID) (db.PaymentsOrder, error)
	UpdatePaymentOrderStatus(ctx context.Context, params db.UpdatePaymentOrderStatusParams) error
	UpdatePaymentOrderWithDetails(ctx context.Context, params db.UpdatePaymentOrderWithDetailsParams) error
	GetPaymentOrders(ctx context.Context, params db.GetPaymentOrdersParams) ([]db.PaymentsOrder, error)
	GetAllPaymentOrders(ctx context.Context, creatorID string) ([]db.PaymentsOrder, error)
	GetPaymentWithdrawals(ctx context.Context, params db.GetPaymentWithdrawalsParams) ([]db.PaymentsWithdrawal, error)
	GetAllPaymentWithdrawals(ctx context.Context, userID dbtype.Text) ([]db.PaymentsWithdrawal, error)

	CreateBankAccount(ctx context.Context, params db.CreateBankAccountParams) (db.PaymentsBankAccount, error)
	GetBankAccounts(ctx context.Context, userID string) ([]db.PaymentsBankAccount, error)
	GetBankAccount(ctx context.Context, id dbtype.UUID) (db.PaymentsBankAccount, error)
	UpdateBankAccount(ctx context.Context, params db.UpdateBankAccountParams) (db.PaymentsBankAccount, error)
	CreateAccountInquiry(ctx context.Context, arg db.CreateAccountInquiryParams) (db.PaymentsAccountInquiry, error)
	UpdateAccountInquiryByKey(ctx context.Context, arg db.UpdateAccountInquiryByKeyParams) (db.PaymentsAccountInquiry, error)
	GetAccountInquiryByKey(ctx context.Context, inquiryKey string) (db.PaymentsAccountInquiry, error)

	GetWithdrawal(ctx context.Context, id dbtype.UUID) (db.PaymentsWithdrawal, error)
	CreateWithdrawal(ctx context.Context, params db.CreateWithdrawalParams) (db.PaymentsWithdrawal, error)
	UpdateWithdrawalStatus(ctx context.Context, params db.UpdateWithdrawalStatusParams) (db.PaymentsWithdrawal, error)
	UpdateWithdrawalRawCallback(ctx context.Context, params db.UpdateWithdrawalRawCallbackParams) (db.PaymentsWithdrawal, error)
	CreateWithdrawalOTP(ctx context.Context, params db.CreateWithdrawalOTPParams) (db.PaymentsOtp, error)
	GetWithdrawalOTP(ctx context.Context, id dbtype.UUID) (db.PaymentsOtp, error)
	IncrementWithdrawalOTPAttempt(ctx context.Context, id dbtype.UUID) (db.PaymentsOtp, error)
	MarkWithdrawalOTPUsed(ctx context.Context, id dbtype.UUID) (db.PaymentsOtp, error)
	UpdateWithdrawalOTPForResend(ctx context.Context, params db.UpdateWithdrawalOTPForResendParams) (db.PaymentsOtp, error)
	GetOAuthUser(ctx context.Context, id string) (db.OauthUser, error)
}

type ErrorResponse struct {
	Error string `json:"error"`
}

func MapToJSONB(m map[string]any) ([]byte, error) {
	jsonBytes, err := json.Marshal(m) // Convert map to JSON bytes
	if err != nil {
		return nil, err
	}

	return jsonBytes, nil
}

type CreatePaymentBody struct {
	Amount        float64 `json:"amount"`
	PaymentMethod string  `json:"payment_method"`
	ExternalID    string  `json:"external_id"`
	UserID        string  `json:"user_id"`
}

func (p *Payment) GetFlipBanksRaw() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		ctx := r.Context()

		// read env *inside* the handler (as requested)
		testKey := os.Getenv("FLIP_API_TEST_KEY") // sandbox key for dev/testing
		if testKey == "" {
			// optional: fallback to prod key if you want it to still work in prod
			testKey = os.Getenv("FLIP_API_KEY")
		}
		if testKey == "" {
			http.Error(w, `{"error":"missing FLIP_API_TEST_KEY/FLIP_API_KEY"}`, http.StatusInternalServerError)
			return
		}

		// read env *inside* the handler (as requested)
		testBaseURL := os.Getenv("FLIP_TEST_BASE_URL") // sandbox key for dev/testing
		if testBaseURL == "" {
			// optional: fallback to prod key if you want it to still work in prod
			testBaseURL = os.Getenv("FLIP_BASE_URL")
		}
		if testBaseURL == "" {
			http.Error(w, `{"error":"missing FLIP_BASE_URL"}`, http.StatusInternalServerError)
			return
		}

		baseURL := strings.TrimRight(testBaseURL, "/")

		// build URL: /v2/general/banks[?code=...]
		u, err := url.Parse(baseURL + "/v2/general/banks")
		if err != nil {
			http.Error(w, fmt.Sprintf(`{"error":"parse url: %s"}`, err.Error()), http.StatusInternalServerError)
			return
		}
		if code := strings.TrimSpace(r.URL.Query().Get("code")); code != "" {
			q := u.Query()
			q.Set("code", code)
			u.RawQuery = q.Encode()
		}

		// prepare request to Flip
		req, err := http.NewRequestWithContext(ctx, http.MethodGet, u.String(), nil)
		if err != nil {
			http.Error(w, fmt.Sprintf(`{"error":"create request: %s"}`, err.Error()), http.StatusInternalServerError)
			return
		}
		auth := "Basic " + base64.StdEncoding.EncodeToString([]byte(testKey+":"))
		req.Header.Set("Accept", "application/json; charset=utf-8")
		req.Header.Set("Content-Type", "application/json")
		req.Header.Set("Authorization", auth)

		// do request (use Payment's shared client if present)
		client := p.httpClient
		if client == nil {
			client = http.DefaultClient
		}
		resp, err := client.Do(req)
		if err != nil {
			http.Error(w, fmt.Sprintf(`{"error":"flip request failed: %s"}`, err.Error()), http.StatusBadGateway)
			return
		}
		defer resp.Body.Close()

		// read body (pass through as-is)
		body, _ := io.ReadAll(resp.Body)

		// mirror Flip's status code & body so FE gets exactly their payload
		w.Header().Set("Content-Type", "application/json; charset=utf-8")
		w.WriteHeader(resp.StatusCode)
		if len(body) > 0 {
			_, _ = w.Write(body)
		} else if resp.StatusCode >= 400 {
			// ensure some error text if Flip sent empty
			_, _ = w.Write([]byte(fmt.Sprintf(`{"error":"flip error status %d"}`, resp.StatusCode)))
		}
	}
}

func (p *Payment) GetBalance(ctx context.Context, userID string) (db.BalanceUserBalance, error) {
	return p.db.GetUserBalance(ctx, userID)
}

func (p *Payment) InquireAccount() http.HandlerFunc {
	type reqBody struct {
		BankCode      string `json:"bank_code"`
		AccountNumber string `json:"account_number"`
		UserID        string `json:"userID"`
	}

	return func(w http.ResponseWriter, r *http.Request) {
		ctx := r.Context()

		var in reqBody
		if err := json.NewDecoder(r.Body).Decode(&in); err != nil {
			http.Error(w, `{"message":"bad request"}`, http.StatusBadRequest)
			return
		}
		in.BankCode = strings.TrimSpace(strings.ToLower(in.BankCode))
		in.AccountNumber = strings.TrimSpace(in.AccountNumber)
		in.UserID = strings.TrimSpace(in.UserID)

		if in.BankCode == "" || in.AccountNumber == "" || in.UserID == "" {
			http.Error(w, `{"message":"bank_code, account_number, user_id are required"}`, http.StatusBadRequest)
			return
		}

		key := os.Getenv("FLIP_API_TEST_KEY")
		if key == "" {
			key = os.Getenv("FLIP_API_KEY")
		}
		if key == "" {
			http.Error(w, `{"message":"missing FLIP_API_TEST_KEY/FLIP_API_KEY"}`, http.StatusInternalServerError)
			return
		}

		testBaseUrl := os.Getenv("FLIP_TEST_BASE_URL")
		if testBaseUrl == "" {
			testBaseUrl = os.Getenv("FLIP_BASE_URL")
		}
		if testBaseUrl == "" {
			http.Error(w, `{"message":"missing FLIP_BASE_URL"}`, http.StatusInternalServerError)
			return
		}

		baseURL := strings.TrimRight(testBaseUrl, "/")

		endpoint := baseURL + "/v2/disbursement/bank-account-inquiry" // adjust if your tenant uses /v2/bank-account-inquiry

		inquiryKey := uuid.NewString()

		// persist PENDING with user_id
		if _, err := p.db.CreateAccountInquiry(ctx, db.CreateAccountInquiryParams{
			InquiryKey:    inquiryKey,
			BankCode:      in.BankCode,
			AccountNumber: in.AccountNumber,
			Status:        "PENDING",
			Raw:           json.RawMessage(`{}`),
			UserID:        in.UserID, // 👈 store owner
		}); err != nil {
			http.Error(w, fmt.Sprintf(`{"message":"db error: %s"}`, err.Error()), http.StatusInternalServerError)
			return
		}

		// call Flip (x-www-form-urlencoded)
		form := url.Values{}
		form.Set("bank_code", in.BankCode)
		form.Set("account_number", in.AccountNumber)
		form.Set("inquiry_key", inquiryKey)

		req, err := http.NewRequestWithContext(ctx, http.MethodPost, endpoint, strings.NewReader(form.Encode()))
		if err != nil {
			http.Error(w, fmt.Sprintf(`{"message":"make request: %s"}`, err.Error()), http.StatusInternalServerError)
			return
		}
		auth := "Basic " + base64.StdEncoding.EncodeToString([]byte(key+":"))
		req.Header.Set("Authorization", auth)
		req.Header.Set("Content-Type", "application/x-www-form-urlencoded")
		req.Header.Set("Accept", "application/json; charset=utf-8")

		client := p.httpClient
		if client == nil {
			client = http.DefaultClient
		}
		resp, err := client.Do(req)
		if err != nil {
			http.Error(w, fmt.Sprintf(`{"message":"flip request failed: %s"}`, err.Error()), http.StatusBadGateway)
			return
		}
		defer resp.Body.Close()
		body, _ := io.ReadAll(resp.Body)

		type flipResp struct {
			BankCode         string `json:"bank_code"`
			AccountNumber    string `json:"account_number"`
			AccountHolder    string `json:"account_holder"`
			Status           string `json:"status"`
			InquiryKey       string `json:"inquiry_key"`
			IsVirtualAccount *bool  `json:"is_virtual_account"`
			Message          string `json:"message"`
		}
		var fr flipResp
		_ = json.Unmarshal(body, &fr)
		if fr.InquiryKey == "" {
			fr.InquiryKey = inquiryKey
		}

		// update the row with immediate status (if any)
		if fr.Status != "" {
			// strings → pass directly
			statusStr := fr.Status
			holderText := pgtype.Text{String: fr.AccountHolder, Valid: fr.AccountHolder != ""}
			msgText := pgtype.Text{String: fr.Message, Valid: fr.Message != ""}

			// nullable bool → pgtype.Bool
			var isVABool pgtype.Bool
			if fr.IsVirtualAccount != nil {
				isVABool = pgtype.Bool{Bool: *fr.IsVirtualAccount, Valid: true}
			} else {
				isVABool = pgtype.Bool{Valid: false}
			}

			// raw → []byte (adjust to json.RawMessage if that's your generated type)
			rawBytes := body

			_, _ = p.db.UpdateAccountInquiryByKey(ctx, db.UpdateAccountInquiryByKeyParams{
				InquiryKey:       inquiryKey,
				Status:           statusStr,
				AccountHolder:    holderText,
				IsVirtualAccount: isVABool,
				Message:          msgText,
				Raw:              rawBytes,
			})
		}

		// respond: flip JSON + guaranteed inquiry_key
		w.Header().Set("Content-Type", "application/json; charset=utf-8")
		w.WriteHeader(resp.StatusCode)
		if fr.Status != "" || fr.BankCode != "" || fr.AccountNumber != "" {
			_ = json.NewEncoder(w).Encode(map[string]any{
				"bank_code":          fr.BankCode,
				"account_number":     fr.AccountNumber,
				"account_holder":     fr.AccountHolder,
				"status":             fr.Status,
				"inquiry_key":        fr.InquiryKey,
				"is_virtual_account": fr.IsVirtualAccount,
				"message":            fr.Message,
				"user_id":            in.UserID, // helpful to the FE if needed
			})
			return
		}
		_, _ = w.Write(body)
	}
}

func (p *Payment) InquireAccountStatus() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		ctx := r.Context()
		key := strings.TrimSpace(r.URL.Query().Get("key"))
		if key == "" {
			http.Error(w, `{"message":"missing key"}`, http.StatusBadRequest)
			return
		}

		row, err := p.db.GetAccountInquiryByKey(ctx, key)
		if err != nil {
			http.Error(w, fmt.Sprintf(`{"message":"not found: %s"}`, err.Error()), http.StatusNotFound)
			return
		}

		w.Header().Set("Content-Type", "application/json; charset=utf-8")
		_ = json.NewEncoder(w).Encode(map[string]any{
			"status":             row.Status,
			"account_holder":     row.AccountHolder,
			"account_name":       row.AccountHolder, // convenience alias
			"bank_code":          row.BankCode,
			"account_number":     row.AccountNumber,
			"is_virtual_account": row.IsVirtualAccount,
			"inquiry_key":        row.InquiryKey,
			"user_id":            row.UserID,
			"message":            row.Message,
		})
	}
}

func (p *Payment) InquireAccountCallback() http.HandlerFunc {
	type payload struct {
		BankCode         string `json:"bank_code"`
		AccountNumber    string `json:"account_number"`
		AccountHolder    string `json:"account_holder"`
		Status           string `json:"status"`
		InquiryKey       string `json:"inquiry_key"`
		IsVirtualAccount *bool  `json:"is_virtual_account"`
		// Flip’s docs mention token at the root form; keep here for JSON “data” fallback too.
		Token   string `json:"token"`
		Message string `json:"message"`
	}

	logf := func(msg string, args ...any) {
		if p.logger != nil {
			p.logger.Info(msg, args...)
		} else {
			fmt.Println(append([]any{"[flip-callback]", msg}, args...)...)
		}
	}

	return func(w http.ResponseWriter, r *http.Request) {
		// 1) Parse x-www-form-urlencoded
		if err := r.ParseForm(); err != nil {
			logf("invalid form", "error", err)
			// Still ACK 200 so Flip doesn’t keep retrying forever
			w.WriteHeader(http.StatusOK)
			_, _ = w.Write([]byte(`{"ok":true}`))
			return
		}

		// 2) Validate token
		givenToken := r.FormValue("token")
		// token may also be inside "data" JSON; we’ll capture it after unmarshal too
		expected := strings.TrimSpace(os.Getenv("FLIP_TEST_TOKEN"))
		if expected == "" {
			expected = strings.TrimSpace(os.Getenv("FLIP_TOKEN"))
		}
		if expected == "" {
			// Misconfigured server – log and still 200 (to avoid retry storms while setting up)
			logf("missing expected token in env (FLIP_TEST_TOKEN/FLIP_TOKEN)")
			w.WriteHeader(http.StatusOK)
			_, _ = w.Write([]byte(`{"ok":true}`))
			return
		}

		// 3) Extract payload
		var pl payload
		if dataStr := r.FormValue("data"); dataStr != "" {
			if err := json.Unmarshal([]byte(dataStr), &pl); err != nil {
				logf("data is not valid JSON", "error", err, "data", dataStr)
			}
			// Prefer top-level token unless only available inside data
			if givenToken == "" && pl.Token != "" {
				givenToken = pl.Token
			}
		} else {
			// Fallback to individual fields
			pl = payload{
				BankCode:      r.FormValue("bank_code"),
				AccountNumber: r.FormValue("account_number"),
				AccountHolder: r.FormValue("account_holder"),
				Status:        r.FormValue("status"),
				InquiryKey:    r.FormValue("inquiry_key"),
				Token:         givenToken,
				Message:       r.FormValue("message"),
			}
			if s := strings.TrimSpace(r.FormValue("is_virtual_account")); s != "" {
				b := strings.EqualFold(s, "true")
				pl.IsVirtualAccount = &b
			}
		}

		// Raw log: everything Flip sent
		logf("callback received",
			"bank_code", pl.BankCode,
			"account_number", pl.AccountNumber,
			"account_holder", pl.AccountHolder,
			"status", pl.Status,
			"inquiry_key", pl.InquiryKey,
			"is_virtual_account", pl.IsVirtualAccount,
			"msg", pl.Message,
			"token_len", len(givenToken),
		)

		// 4) Token check (reject if wrong)
		if subtle.ConstantTimeCompare([]byte(givenToken), []byte(expected)) != 1 {
			logf("invalid token on callback")
			// You can return 401 to indicate invalid signature.
			// Flip will retry; if you prefer not to, return 200 instead.
			w.WriteHeader(http.StatusUnauthorized)
			_, _ = w.Write([]byte(`{"ok":false}`))
			return
		}

		// 5) Update DB by inquiry_key (status, account_holder, is_virtual_account)
		if strings.TrimSpace(pl.InquiryKey) != "" {
			ctx := r.Context()

			// Build pgx nullable fields without dbtype.New to avoid "*string" scan panic
			holderText := pgtype.Text{
				String: strings.TrimSpace(pl.AccountHolder),
				Valid:  strings.TrimSpace(pl.AccountHolder) != "",
			}
			msgText := pgtype.Text{
				String: strings.TrimSpace(pl.Message),
				Valid:  strings.TrimSpace(pl.Message) != "",
			}

			// Handle nullable bool
			var isVA pgtype.Bool
			if pl.IsVirtualAccount != nil {
				isVA = pgtype.Bool{Bool: *pl.IsVirtualAccount, Valid: true}
			} else {
				isVA = pgtype.Bool{Valid: false}
			}

			// Build raw JSON (just normalized payload) for debugging / audit
			rawJSON, marshalErr := json.Marshal(pl)

			var rawBytes []byte
			if marshalErr != nil {
				logf("failed to marshal raw payload", "error", marshalErr)
			} else {
				rawBytes = rawJSON
			}

			_, err := p.db.UpdateAccountInquiryByKey(ctx, db.UpdateAccountInquiryByKeyParams{
				InquiryKey:       pl.InquiryKey,              // string
				Status:           strings.ToUpper(pl.Status), // string
				AccountHolder:    holderText,                 // pgtype.Text
				IsVirtualAccount: isVA,                       // pgtype.Bool
				Message:          msgText,                    // pgtype.Text
				Raw:              rawBytes,
			})
			if err != nil {
				logf("db update error", "error", err)
				w.WriteHeader(http.StatusInternalServerError) // let Flip retry
				_, _ = w.Write([]byte(`{"ok":false}`))
				return
			}
		} else {
			logf("missing inquiry_key in callback")
		}

		// 6) Always ACK 200 when processed
		w.Header().Set("Content-Type", "application/json; charset=utf-8")
		w.WriteHeader(http.StatusOK)
		_, _ = w.Write([]byte(`{"ok":true}`))
	}
}

func (c *Payment) GetPaymentOrderByID(ctx context.Context, id string) (db.PaymentsOrder, error) {
	return c.db.GetPaymentOrderByID(ctx, dbtype.New(id).UUID())
}

func (c *Payment) CreatePaymentOrderEntry(ctx context.Context, productID string, amount int, paymentProvider string, paymentStatus string, paymentDetails []byte, productType string, creatorID string, userEmail string) (db.PaymentsOrder, error) {
	return c.db.CreatePaymentOrder(ctx, db.CreatePaymentOrderParams{
		ProductID:       dbtype.New(productID).UUID(),
		Amount:          dbtype.New(amount).Numeric(),
		PaymentProvider: paymentProvider,
		PaymentStatus:   db.PaymentsPaymentStatus(paymentStatus),
		// PaymentDetails:  paymentDetails,
		ProductType: productType,
		CreatorID:   creatorID,
		UserEmail:   userEmail,
	})
}

func (c *Payment) GetPaymentOrders(ctx context.Context, creatorID string, startDate time.Time, endDate time.Time) ([]db.PaymentsOrder, error) {
	return c.db.GetPaymentOrders(ctx, db.GetPaymentOrdersParams{
		CreatorID:   creatorID,
		CreatedAt:   dbtype.New(startDate).Timestamptz(),
		CreatedAt_2: dbtype.New(endDate).Timestamptz(),
	})
}

func (c *Payment) GetAllPaymentOrders(ctx context.Context, creatorID string) ([]db.PaymentsOrder, error) {
	return c.db.GetAllPaymentOrders(ctx, creatorID)
}

func (c *Payment) GetPaymentWithdrawals(ctx context.Context, userID string, startDate time.Time, endDate time.Time) ([]db.PaymentsWithdrawal, error) {
	return c.db.GetPaymentWithdrawals(ctx, db.GetPaymentWithdrawalsParams{
		UserID:      dbtype.New(userID).Text(),
		CreatedAt:   dbtype.New(startDate).Timestamptz(),
		CreatedAt_2: dbtype.New(endDate).Timestamptz(),
	})
}

func (c *Payment) GetAllPaymentWithdrawals(ctx context.Context, userID string) ([]db.PaymentsWithdrawal, error) {
	return c.db.GetAllPaymentWithdrawals(ctx, dbtype.New(userID).Text())
}

// func (c *Payment) CreatePayment(w http.ResponseWriter, r *http.Request) {
// 	// Only allow POST method
// 	if r.Method != http.MethodPost {
// 		writeJSONError(w, "Method not allowed", http.StatusMethodNotAllowed)
// 		return
// 	}

// 	createPaymentBody := CreatePaymentBody{}
// 	errBody := json.NewDecoder(r.Body).Decode(&createPaymentBody)

// 	if errBody != nil {
// 		writeJSONError(w, "Could not parse request body", http.StatusBadRequest)
// 		return
// 	}

// 	createInvoiceRequest := *invoice.NewCreateInvoiceRequest(createPaymentBody.ExternalID, float64(createPaymentBody.Amount)) // [REQUIRED] | CreateInvoiceRequest
// 	createInvoiceRequest.PaymentMethods = []string{createPaymentBody.PaymentMethod}
// 	createInvoiceRequest.SuccessRedirectUrl = StrPtr(c.xenditRedirectUrl + "/about")
// 	createInvoiceRequest.FailureRedirectUrl = StrPtr(c.xenditRedirectUrl + "/search")

// 	invoice, _, err := c.xenditClient.InvoiceApi.CreateInvoice(context.Background()).
// 		CreateInvoiceRequest(createInvoiceRequest).
// 		Execute()

// 	if err != nil {
// 		*c.logger = *c.logger.With("Error crete invoice", err)
// 		writeJSONError(w, "Failed to create invoice", http.StatusBadRequest)
// 		return
// 	}

// 	invoiceMap := map[string]any{
// 		"id":          *invoice.Id,
// 		"external_id": invoice.ExternalId,
// 		"expiry_date": invoice.ExpiryDate,
// 		"invoice_url": invoice.InvoiceUrl,
// 		"amount":      invoice.Amount,
// 		"status":      invoice.Status,
// 	}

// 	jsonbData, errConvert := MapToJSONB(invoiceMap)
// 	if errConvert != nil {
// 		*c.logger = *c.logger.With("error", errConvert)
// 		writeJSONError(w, "Error convert map to jsonb", http.StatusBadRequest)
// 		return
// 	}

// 	data, errDb := c.db.CreatePaymentOrder(context.Background(), db.CreatePaymentOrderParams{
// 		UserID:          dbtype.New(createPaymentBody.UserID).UUID(),
// 		ProductID:       dbtype.New(createPaymentBody.ExternalID).UUID(),
// 		Amount:          dbtype.New(createPaymentBody.Amount).Numeric(),
// 		PaymentProvider: createPaymentBody.PaymentMethod,
// 		PaymentStatus:   invoice.Status.String(),
// 		PaymentDetails:  jsonbData,
// 		PaymentLink:     dbtype.New(invoice.InvoiceUrl).Text(),
// 	})

// 	if errDb != nil {
// 		*c.logger = *c.logger.With("error", errDb)
// 		writeJSON(w, errDb, http.StatusInternalServerError)
// 		return
// 	}

// 	writeJSON(w, map[string]interface{}{
// 		"data": map[string]string{
// 			"link": data.PaymentLink.String,
// 		},
// 	}, http.StatusCreated)
// }

// type UpdatePaymentStatusBody struct {
// 	ExternalID string `json:"external_id"`
// 	Status     string `json:"status"`
// }

// func (c *Payment) UpdatePaymentOrderStatus(w http.ResponseWriter, r *http.Request) {
// 	// Only allow POST method
// 	if r.Method != http.MethodPost {
// 		writeJSONError(w, "Method not allowed", http.StatusMethodNotAllowed)
// 		return
// 	}

// 	updatePaymentStatusBody := UpdatePaymentStatusBody{}
// 	errBody := json.NewDecoder(r.Body).Decode(&updatePaymentStatusBody)

// 	if errBody != nil {
// 		writeJSONError(w, "Could not parse request body", http.StatusBadRequest)
// 		return
// 	}

// 	err := c.db.UpdatePaymentOrderStatus(context.Background(), db.UpdatePaymentOrderStatusParams{
// 		ID:            dbtype.New(updatePaymentStatusBody.ExternalID).UUID(),
// 		PaymentStatus: updatePaymentStatusBody.Status,
// 	})

// 	if err != nil {
// 		*c.logger = *c.logger.With("error", err)
// 		writeJSONError(w, "Failed to update payment order status", http.StatusInternalServerError)
// 		return
// 	}

//		writeJSON(w, map[string]string{"message": "ok"}, http.StatusOK)
//	}
func (c *Payment) CreateBankAccount(ctx context.Context, userID string, accountNumber string, bankCode string, accountHolder string) (db.PaymentsBankAccount, error) {
	return c.db.CreateBankAccount(ctx, db.CreateBankAccountParams{
		UserID:        userID,
		AccountNumber: accountNumber,
		BankCode:      bankCode,
		AccountHolder: dbtype.New(accountHolder).Text(),
	})
}

func (c *Payment) GetBankAccounts(ctx context.Context, userID string) ([]db.PaymentsBankAccount, error) {
	return c.db.GetBankAccounts(ctx, userID)
}

func (c *Payment) GetBankAccount(ctx context.Context, id string) (db.PaymentsBankAccount, error) {
	return c.db.GetBankAccount(ctx, dbtype.New(id).UUID())
}

func (c *Payment) UpdateBankAccount(ctx context.Context, id string, accountNumber string, bankCode string, accountHolder string) (db.PaymentsBankAccount, error) {
	return c.db.UpdateBankAccount(ctx, db.UpdateBankAccountParams{
		ID:            dbtype.New(id).UUID(),
		AccountNumber: accountNumber,
		BankCode:      bankCode,
		AccountHolder: dbtype.New(accountHolder).Text(),
	})
}

func (c *Payment) CreateWithdrawal(ctx context.Context, userID string, amount int, status string, bankAccountID string) (db.PaymentsWithdrawal, error) {
	return c.db.CreateWithdrawal(ctx, db.CreateWithdrawalParams{
		UserID:        dbtype.New(userID).Text(),
		Amount:        dbtype.New(amount).Numeric(),
		Status:        WithdrawalStatusPending,
		BankAccountID: dbtype.New(bankAccountID).UUID(),
	})
}

func (c *Payment) UpdateWithdrawalStatus(ctx context.Context, id string, status string) (db.PaymentsWithdrawal, error) {
	return c.db.UpdateWithdrawalStatus(ctx, db.UpdateWithdrawalStatusParams{
		ID:     dbtype.New(id).UUID(),
		Status: status,
	})
}

func (c *Payment) CreateWithdrawalOTP(ctx context.Context, userID string, withdrawalRequestID string, amount int, deliveryMethod string) (*int, error) {
	sl := c.logger.With("function", "CreateWithdrawalOTP", "userID", userID, "withdrawalRequestID", withdrawalRequestID, "amount", amount, "deliveryMethod", deliveryMethod)

	defer sl.Info("create withdrawal OTP")

	// generate a number between 100000 and 999999
	otp := rand.Intn(900000) + 100000
	otpBytes := fmt.Appendf(nil, "%d", otp)
	otpHash, err := bcrypt.GenerateFromPassword(otpBytes, 10)
	if err != nil {
		return nil, err
	}

	// expires at 10 minutes from now
	expiresAt := time.Now().Add(10 * time.Minute)

	// create db entry
	_, err = c.db.CreateWithdrawalOTP(ctx, db.CreateWithdrawalOTPParams{
		UserID:              userID,
		WithdrawalRequestID: dbtype.New(withdrawalRequestID).UUID(),
		OtpHash:             string(otpHash),
		IsUsed:              false,
		AttemptCount:        int32(0),
		DeliveryMethod:      deliveryMethod,
		ExpiresAt:           dbtype.New(expiresAt).Timestamptz(),
	})
	if err != nil {
		return nil, err
	}

	// get oauth user
	oauthUser, err := c.db.GetOAuthUser(ctx, userID)
	if err != nil {
		return nil, err
	}

	// prepare template data
	// format amount in IDR x,xxx,xxx
	famt := formatAmount(int64(amount))
	templateData := mailer.TemplateData{
		"otp":    fmt.Sprintf("%d", otp),
		"name":   oauthUser.FullName,
		"amount": famt,
		"time":   time.Now().Format("Monday, 2 Jan 2006 at 15:04"),
	}

	// deliver the OTP to the user
	if deliveryMethod == "email" {
		err = c.sendgrid.Send(ctx, oauthUser.Email, c.withdrawalOTPTemplateID, templateData)
		if err != nil {
			return nil, err
		}
	}

	return &otp, nil
}

func formatAmount(amount int64) string {
	str := strconv.FormatInt(amount, 10)
	n := len(str)
	if n <= 3 {
		return str
	}

	var result strings.Builder
	for i, char := range str {
		if i > 0 && (n-i)%3 == 0 {
			result.WriteString(".")
		}
		result.WriteRune(char)
	}
	return result.String()
}

func numericToInt64(n pgtype.Numeric) (int64, error) {
	if !n.Valid {
		return 0, fmt.Errorf("numeric is NULL")
	}
	if n.NaN {
		return 0, fmt.Errorf("numeric is NaN")
	}
	if n.InfinityModifier != pgtype.Finite {
		return 0, fmt.Errorf("numeric is infinite")
	}
	if n.Int == nil {
		return 0, fmt.Errorf("numeric has nil Int")
	}

	i := new(big.Int).Set(n.Int)

	switch {
	case n.Exp == 0:
		// nothing
	case n.Exp > 0:
		// i = i * 10^Exp
		pow := new(big.Int).Exp(big.NewInt(10), big.NewInt(int64(n.Exp)), nil)
		i.Mul(i, pow)
	case n.Exp < 0:
		// i = i / 10^(-Exp) (must divide evenly)
		pow := new(big.Int).Exp(big.NewInt(10), big.NewInt(int64(-n.Exp)), nil)
		q, r := new(big.Int).QuoRem(i, pow, new(big.Int))
		if r.Sign() != 0 {
			return 0, fmt.Errorf("numeric has fractional part (exp=%d)", n.Exp)
		}
		i = q
	}

	if !i.IsInt64() {
		return 0, fmt.Errorf("numeric out of int64 range")
	}
	return i.Int64(), nil
}

func (c *Payment) RedeemWithdrawal(ctx context.Context, userID string, id string, otp int) (*db.PaymentsWithdrawal, error) {
	sl := c.logger.With("function", "RedeemWithdrawal", "userID", userID, "id", id, "otp", otp)
	defer sl.Info("redeem withdrawal")

	// 1) Load withdrawal
	w, err := c.db.GetWithdrawal(ctx, dbtype.New(id).UUID())
	if err != nil {
		*sl = *sl.With("error", err)
		return nil, err
	}
	if w.UserID.String != userID {
		return nil, fmt.Errorf("withdrawal does not belong to user")
	}
	if w.Status == WithdrawalStatusDone || w.Status == WithdrawalStatusProcessed {
		return nil, fmt.Errorf("withdrawal already redeemed/processed")
	}

	// 2) Load OTP row *by withdrawal request id*
	otpRow, err := c.db.GetWithdrawalOTP(ctx, dbtype.New(id).UUID())
	if err != nil {
		*sl = *sl.With("error", err)
		return nil, err
	}

	// Guards
	if otpRow.AttemptCount >= MaxWithdrawalOTPAttemptCount {
		return nil, fmt.Errorf("withdrawal OTP attempt count greater than %d", MaxWithdrawalOTPAttemptCount)
	}
	if otpRow.ExpiresAt.Time.Before(time.Now()) {
		return nil, fmt.Errorf("withdrawal OTP expired")
	}
	if otpRow.IsUsed {
		return nil, fmt.Errorf("withdrawal OTP already used")
	}

	// 3) Compare bcrypt
	otpBytes := fmt.Appendf(nil, "%06d", otp)
	if err := bcrypt.CompareHashAndPassword([]byte(otpRow.OtpHash), otpBytes); err != nil {
		if _, upErr := c.db.IncrementWithdrawalOTPAttempt(ctx, otpRow.ID); upErr != nil {
			*sl = *sl.With("attempt_inc_error", upErr)
		}
		return nil, fmt.Errorf("withdrawal OTP incorrect")
	}

	// 4) Mark OTP as used (and optionally set used_at)
	if _, err := c.db.MarkWithdrawalOTPUsed(ctx, otpRow.ID); err != nil {
		*sl = *sl.With("mark_used_error", err)
		return nil, err
	}

	// 5) Move withdrawal to processed
	w, err = c.db.UpdateWithdrawalStatus(ctx, db.UpdateWithdrawalStatusParams{
		ID: dbtype.New(id).UUID(), Status: WithdrawalStatusProcessed,
	})
	if err != nil {
		*sl = *sl.With("update_withdrawal_error", err)
		return nil, err
	}

	// 7) Kick off Flip disbursement (idempotency-key = withdrawal id)
	//    Fire-and-forget; DB will be finalized by Flip callback (DONE/CANCELLED)
	go func(withdrawalID string) {
		bg, cancel := context.WithTimeout(context.Background(), 30*time.Second)
		defer cancel()
		if _, derr := c.service.StartDisbursement(bg, &StartDisbursementRequest{
			WithdrawalID: withdrawalID,
			Remark:       "Creator payout", // optional; customize if you want
			// RecipientCity / BeneficiaryEmail optional
		}); derr != nil {

			c.logger.Error("StartDisbursement failed", "withdrawal_id", withdrawalID, "error", derr)
			// You may enqueue a retry job here if desired.
		}
	}(id)

	return &w, nil
}

func (c *Payment) ResendWithdrawalOTP(ctx context.Context, userID, withdrawalRequestID, deliveryMethod string) (*db.PaymentsOtp, error) {
	sl := c.logger.With("fn", "ResendWithdrawalOTP", "userID", userID, "withdrawalRequestID", withdrawalRequestID)
	defer sl.Info("resend otp")

	// (1) Basic guardrails: the withdrawal must exist & belong to user
	w, err := c.db.GetWithdrawal(ctx, dbtype.New(withdrawalRequestID).UUID())
	if err != nil {
		return nil, err
	}
	if w.UserID.String != userID {
		return nil, fmt.Errorf("withdrawal does not belong to user")
	}
	if strings.EqualFold(w.Status, WithdrawalStatusDone) {
		return nil, fmt.Errorf("withdrawal already redeemed")
	}
	if strings.EqualFold(w.Status, WithdrawalStatusProcessed) {
		return nil, fmt.Errorf("withdrawal already processed")
	}

	// (2) Generate a new code + hash
	code := rand.Intn(900000) + 100000
	codeBytes := fmt.Appendf(nil, "%06d", code)
	hash, err := bcrypt.GenerateFromPassword(codeBytes, 10)
	if err != nil {
		return nil, err
	}

	exp := time.Now().Add(10 * time.Minute)

	// (3) Update existing OTP row (reset attempts, isUsed=false, new expiry)
	otpRow, err := c.db.UpdateWithdrawalOTPForResend(ctx, db.UpdateWithdrawalOTPForResendParams{
		UserID:              userID,
		WithdrawalRequestID: dbtype.New(withdrawalRequestID).UUID(),
		OtpHash:             string(hash),
		DeliveryMethod:      deliveryMethod,
		ExpiresAt:           dbtype.New(exp).Timestamptz(),
	})
	if err != nil {
		// fallback: create if row missing
		otpRow, err = c.db.CreateWithdrawalOTP(ctx, db.CreateWithdrawalOTPParams{
			UserID:              userID,
			WithdrawalRequestID: dbtype.New(withdrawalRequestID).UUID(),
			OtpHash:             string(hash),
			IsUsed:              false,
			AttemptCount:        0,
			DeliveryMethod:      deliveryMethod,
			ExpiresAt:           dbtype.New(exp).Timestamptz(),
		})
		if err != nil {
			return nil, err
		}
	}

	// (4) Send again
	oauthUser, err := c.db.GetOAuthUser(ctx, userID)
	if err != nil {
		return nil, err
	}

	// get balance
	balance, err := c.db.GetUserBalance(ctx, userID)
	if err != nil {
		return nil, err
	}

	famt := formatAmount(balance.Amount)
	data := mailer.TemplateData{
		"otp": string(codeBytes), "name": oauthUser.FullName, "amount": famt,
		"time": time.Now().Format("Monday, 2 Jan 2006 at 15:04"),
	}
	if deliveryMethod == "email" {
		if err := c.sendgrid.Send(ctx, oauthUser.Email, c.withdrawalOTPTemplateID, data); err != nil {
			return nil, err
		}
	}

	return &otpRow, nil
}

// NewPaymentComponents creates all payment layer components
func NewPaymentComponents(db DB, store StoreService, httpClient *http.Client, sendgrid *mailer.Sendgrid, logger *slog.Logger, xenditClient *xendit.APIClient, xenditRedirectUrl string, config *PaymentConfig, withdrawalOTPTemplateID string, fundraising FundraisingService, calendar CalendarService, qna QnaService, tips TipsService) (*Payment, *PaymentHandler) {
	// Create repository
	repo := NewPaymentRepository(db, httpClient, config.FlipBaseURL, config.FlipAPIKey)

	// Create service
	service := NewPaymentService(repo, store, sendgrid, config, logger, fundraising, calendar, qna, tips)

	// Create handler
	handler := NewPaymentHandler(service, logger)

	// Create legacy Payment struct for backward compatibility
	payment := &Payment{
		db:                      db,
		sendgrid:                sendgrid,
		logger:                  logger,
		xenditClient:            xenditClient,
		xenditRedirectUrl:       xenditRedirectUrl,
		repo:                    repo,
		service:                 service,
		handler:                 handler,
		withdrawalOTPTemplateID: withdrawalOTPTemplateID,
		httpClient:              httpClient,
	}

	return payment, handler
}
