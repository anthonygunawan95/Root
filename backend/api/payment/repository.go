package payment

import (
	"bytes"
	"context"
	"encoding/base64"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"os"
	"strings"
	"time"

	"github.com/RootCreatorID/monorepo/backend/db"
	dbtype "github.com/RootCreatorID/monorepo/backend/db/dbtype"
	"github.com/jackc/pgx/v5/pgtype"
)

type paymentRepository struct {
	db          DB
	httpClient  *http.Client
	flipBaseURL string
	flipAPIKey  string
}

// NewPaymentRepository creates a new payment repository
func NewPaymentRepository(db DB, httpClient *http.Client, flipBaseURL, flipAPIKey string) *paymentRepository {
	return &paymentRepository{
		db:          db,
		httpClient:  httpClient,
		flipBaseURL: flipBaseURL,
		flipAPIKey:  flipAPIKey,
	}
}

// handleFlipAPIError handles different Flip API error response formats
func (r *paymentRepository) handleFlipAPIError(resp *http.Response) error {
	if resp.StatusCode == http.StatusUnprocessableEntity {
		// 422 validation errors have different response structure
		var validationErr FlipValidationErrorResponse
		if err := json.NewDecoder(resp.Body).Decode(&validationErr); err != nil {
			return fmt.Errorf("validation error - API request failed with status: %d", resp.StatusCode)
		}

		// Build detailed validation error message
		errorMessages := make([]string, len(validationErr.Errors))
		for i, validationError := range validationErr.Errors {
			errorMessages[i] = fmt.Sprintf("%s: %s (code: %d)", validationError.Attribute, validationError.Message, validationError.Code)
		}
		return fmt.Errorf("validation error (%s): %s", validationErr.Code, strings.Join(errorMessages, "; "))
	} else {
		// Handle regular error responses (401, etc.)
		var flipErr FlipErrorResponse
		if err := json.NewDecoder(resp.Body).Decode(&flipErr); err != nil {
			// If we can't decode the error response, return generic error
			return fmt.Errorf("API request failed with status: %d", resp.StatusCode)
		}

		// Return specific error based on status code
		switch resp.StatusCode {
		case http.StatusUnauthorized:
			return fmt.Errorf("unauthorized: %s (status: %d)", flipErr.Message, flipErr.Status)
		default:
			return fmt.Errorf("API error: %s (status: %d)", flipErr.Message, flipErr.Status)
		}
	}
}

// CreateFlipPayment calls Flip API to create a payment
func (r *paymentRepository) CreateFlipPayment(ctx context.Context, req *FlipPaymentRequest) (*FlipPaymentResponse, error) {
	jsonData, err := json.Marshal(req)
	if err != nil {
		return nil, fmt.Errorf("failed to marshal request: %w", err)
	}

	url := r.flipBaseURL + "/v3/pwf/bill"
	httpReq, err := http.NewRequestWithContext(ctx, "POST", url, bytes.NewBuffer(jsonData))
	if err != nil {
		return nil, fmt.Errorf("failed to create HTTP request to %s: %w", url, err)
	}

	// Set headers
	httpReq.Header.Set("Content-Type", "application/json")
	httpReq.Header.Set("Accept", "application/json")
	httpReq.Header.Set("Authorization", "Basic "+base64.StdEncoding.EncodeToString([]byte(r.flipAPIKey)))

	resp, err := r.httpClient.Do(httpReq)
	if err != nil {
		return nil, fmt.Errorf("failed to make HTTP request to %s: %w", url, err)
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK && resp.StatusCode != http.StatusCreated {
		// Include URL in error context
		apiErr := r.handleFlipAPIError(resp)
		return nil, fmt.Errorf("API request to %s failed: %w", url, apiErr)
	}

	// Read response body for better error handling
	respBody, err := io.ReadAll(resp.Body)
	if err != nil {
		return nil, fmt.Errorf("failed to read response body from %s: %w", url, err)
	}

	// Log the response for debugging
	fmt.Printf("Flip API Response from %s (Status: %d):\n%s\n", url, resp.StatusCode, string(respBody))

	var flipResp FlipPaymentResponse
	if err := json.Unmarshal(respBody, &flipResp); err != nil {
		return nil, fmt.Errorf("failed to decode JSON response from %s (status: %d): %w. Response body: %s", url, resp.StatusCode, err, string(respBody))
	}

	return &flipResp, nil
}

// TODO: add transaction
func (r *paymentRepository) SavePaymentOrder(ctx context.Context, params SavePaymentOrderParams) (*db.PaymentsOrder, error) {

	order, err := r.db.CreatePaymentOrder(ctx, db.CreatePaymentOrderParams{
		ProductID:       dbtype.New(params.ProductID).UUID(),
		Amount:          dbtype.New(params.Amount).Numeric(),
		PaymentProvider: params.PaymentProvider,
		PaymentStatus:   db.PaymentsPaymentStatus(params.PaymentStatus),
		PaymentDetails:  []byte("{}"),
		ProductType:     params.ProductType,
		CreatorID:       params.CreatorID,
		UserEmail:       params.UserEmail,
		Metadata:        params.Metadata,
	})
	if err != nil {
		return nil, fmt.Errorf("failed to create payment order: %w", err)
	}

	return &order, nil
}

func (r *paymentRepository) GetPaymentOrderByID(ctx context.Context, orderID string) (*db.PaymentsOrder, error) {
	order, err := r.db.GetPaymentOrderByID(ctx, dbtype.New(orderID).UUID())
	if err != nil {
		return nil, fmt.Errorf("failed to get payment order: %w", err)
	}

	return &order, nil
}

func (r *paymentRepository) UpdatePaymentOrderStatus(ctx context.Context, orderID string, status string) error {
	err := r.db.UpdatePaymentOrderStatus(ctx, db.UpdatePaymentOrderStatusParams{
		ID:            dbtype.New(orderID).UUID(),
		PaymentStatus: db.PaymentsPaymentStatus(status),
	})
	if err != nil {
		return fmt.Errorf("failed to update payment order status: %w", err)
	}

	return nil
}

// UpdatePaymentOrderWithDetails updates payment order with full details including JSONB payment details
func (r *paymentRepository) UpdatePaymentOrderWithDetails(ctx context.Context, orderID string, params UpdatePaymentOrderParams) error {
	err := r.db.UpdatePaymentOrderWithDetails(ctx, db.UpdatePaymentOrderWithDetailsParams{
		ID:             dbtype.New(orderID).UUID(),
		PaymentStatus:  db.PaymentsPaymentStatus(params.PaymentStatus),
		PaymentDetails: params.PaymentDetails,
	})
	if err != nil {
		return fmt.Errorf("failed to update payment order with details: %w", err)
	}

	return nil
}

func (r *paymentRepository) GetWithdrawal(ctx context.Context, withdrawalID string) (*db.PaymentsWithdrawal, error) {
	w, err := r.db.GetWithdrawal(ctx, dbtype.New(withdrawalID).UUID())
	if err != nil {
		return nil, fmt.Errorf("get withdrawal: %w", err)
	}
	return &w, nil
}

func (r *paymentRepository) GetUserBalance(ctx context.Context, userID string) (db.BalanceUserBalance, error) {
	balance, err := r.db.GetUserBalance(ctx, userID)
	if err != nil {
		return db.BalanceUserBalance{}, fmt.Errorf("get user balance: %w", err)
	}
	return balance, nil
}

func (r *paymentRepository) UpsertUserBalance(ctx context.Context, params db.UpsertUserBalanceParams) (db.BalanceUserBalance, error) {
	user_balance, err := r.db.UpsertUserBalance(ctx, params)
	if err != nil {
		return db.BalanceUserBalance{}, fmt.Errorf("upsert user balance: %w", err)
	}

	return user_balance, nil
}

func (r *paymentRepository) CreateBalanceHistory(ctx context.Context, params db.CreateBalanceHistoryParams) (db.BalanceBalanceHistory, error) {
	balance_history, err := r.db.CreateBalanceHistory(ctx, params)
	if err != nil {
		return db.BalanceBalanceHistory{}, fmt.Errorf("create balance history: %w", err)
	}

	return balance_history, nil
}

func (r *paymentRepository) GetBankAccount(ctx context.Context, bankAccountID string) (*db.PaymentsBankAccount, error) {
	ba, err := r.db.GetBankAccount(ctx, dbtype.New(bankAccountID).UUID())
	if err != nil {
		return nil, fmt.Errorf("get bank account: %w", err)
	}
	return &ba, nil
}

func (r *paymentRepository) UpdateWithdrawalStatus(ctx context.Context, withdrawalID string, status string, reason *string) error {
	var reasonText pgtype.Text
	if reason != nil && strings.TrimSpace(*reason) != "" {
		reasonText = pgtype.Text{String: *reason, Valid: true}
	} else {
		reasonText = pgtype.Text{Valid: false}
	}

	// If your sqlc UpdateWithdrawalStatus has a Reason param:
	_, err := r.db.UpdateWithdrawalStatus(ctx, db.UpdateWithdrawalStatusParams{
		ID:     dbtype.New(withdrawalID).UUID(),
		Status: status,     // pass plain string
		Reason: reasonText, // <-- optional; remove if not in your schema
	})
	if err != nil {
		return fmt.Errorf("update withdrawal status: %w", err)
	}
	return nil
}

func (r *paymentRepository) UpdateWithdrawalRawCallback(
	ctx context.Context,
	withdrawalID string,
	rawCallback []byte,
) error {
	_, err := r.db.UpdateWithdrawalRawCallback(ctx, db.UpdateWithdrawalRawCallbackParams{
		ID:          dbtype.New(withdrawalID).UUID(),
		RawCallback: rawCallback,
	})
	if err != nil {
		return fmt.Errorf("update withdrawal raw callback: %w", err)
	}
	return nil
}

func (r *paymentRepository) CreateFlipDisbursement(ctx context.Context, req *FlipDisbursementRequest) (*FlipDisbursementResponse, error) {
	form := url.Values{}
	form.Set("account_number", req.AccountNumber)
	form.Set("bank_code", req.BankCode)
	form.Set("amount", fmt.Sprintf("%d", req.Amount))
	if strings.TrimSpace(req.Remark) != "" {
		form.Set("remark", req.Remark)
	}
	if req.RecipientCity != nil {
		form.Set("recipient_city", fmt.Sprintf("%d", *req.RecipientCity))
	}
	if strings.TrimSpace(req.BeneficiaryEmail) != "" {
		form.Set("beneficiary_email", req.BeneficiaryEmail)
	}

	testBaseUrl := os.Getenv("FLIP_TEST_BASE_URL")
	if testBaseUrl == "" {
		testBaseUrl = os.Getenv("FLIP_BASE_URL")
	}
	if testBaseUrl == "" {
		return nil, fmt.Errorf("missing FLIP_BASE_URL")
	}

	u := strings.TrimRight(testBaseUrl, "/") + "/v3/disbursement"
	httpReq, err := http.NewRequestWithContext(ctx, http.MethodPost, u, strings.NewReader(form.Encode()))
	if err != nil {
		return nil, fmt.Errorf("create request: %w", err)
	}

	//get key
	// read env *inside* the handler (as requested)
	testKey := os.Getenv("FLIP_API_TEST_KEY") // sandbox key for dev/testing
	if testKey == "" {
		// optional: fallback to prod key if you want it to still work in prod
		testKey = os.Getenv("FLIP_API_KEY")
	}

	// headers
	httpReq.Header.Set("Content-Type", "application/x-www-form-urlencoded")
	httpReq.Header.Set("Accept", "application/json; charset=UTF-8")
	httpReq.Header.Set("Authorization", "Basic "+base64.StdEncoding.EncodeToString([]byte(testKey+":")))
	if req.IdempotencyKey != "" {
		httpReq.Header.Set("idempotency-key", req.IdempotencyKey)
	}
	// optional X-TIMESTAMP (ISO8601)
	httpReq.Header.Set("X-TIMESTAMP", time.Now().UTC().Format(time.RFC3339))

	resp, err := r.httpClient.Do(httpReq)
	if err != nil {
		return nil, fmt.Errorf("flip disbursement http error: %w", err)
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK && resp.StatusCode != http.StatusCreated {
		// todo: update withdrawal status to failed
		_, _ = r.db.UpdateWithdrawalStatus(ctx, db.UpdateWithdrawalStatusParams{
			ID:     dbtype.New(req.IdempotencyKey).UUID(),
			Status: WithdrawalStatusCancelled,
		})

		return nil, fmt.Errorf("flip disbursement failed: %w", r.handleFlipAPIError(resp))
	}

	body, _ := io.ReadAll(resp.Body)
	var out FlipDisbursementResponse
	if err := json.Unmarshal(body, &out); err != nil {
		return nil, fmt.Errorf("decode flip response: %w", err)
	}
	return &out, nil
}
