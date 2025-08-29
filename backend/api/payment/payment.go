package payment

import (
	"context"
	"encoding/json"
	"log/slog"
	"net/http"
	"time"

	"github.com/RootCreatorID/monorepo/backend/api/mailer"
	"github.com/RootCreatorID/monorepo/backend/db"
	"github.com/RootCreatorID/monorepo/backend/db/dbtype"
	"github.com/jackc/pgx/v5/pgtype"
	"github.com/xendit/xendit-go/v6"
)

type Payment struct {
	db                DB
	sendgrid          *mailer.Sendgrid
	logger            *slog.Logger
	xenditClient      *xendit.APIClient
	xenditRedirectUrl string
	// New layered architecture components
	repo    PaymentRepository
	service PaymentService
	handler *PaymentHandler
}

type DB interface {
	db.TxCreator[DB]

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
	CreateWithdrawal(ctx context.Context, params db.CreateWithdrawalParams) (db.PaymentsWithdrawal, error)
	UpdateWithdrawalStatus(ctx context.Context, params db.UpdateWithdrawalStatusParams) (db.PaymentsWithdrawal, error)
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
func (c *Payment) CreateBankAccount(ctx context.Context, userID string, accountNumber string, bankCode string) (db.PaymentsBankAccount, error) {
	return c.db.CreateBankAccount(ctx, db.CreateBankAccountParams{
		UserID:        userID,
		AccountNumber: accountNumber,
		BankCode:      bankCode,
	})
}

func (c *Payment) GetBankAccounts(ctx context.Context, userID string) ([]db.PaymentsBankAccount, error) {
	return c.db.GetBankAccounts(ctx, userID)
}

func (c *Payment) GetBankAccount(ctx context.Context, id string) (db.PaymentsBankAccount, error) {
	return c.db.GetBankAccount(ctx, dbtype.New(id).UUID())
}

func (c *Payment) UpdateBankAccount(ctx context.Context, id string, accountNumber string, bankCode string) (db.PaymentsBankAccount, error) {
	return c.db.UpdateBankAccount(ctx, db.UpdateBankAccountParams{
		ID:            dbtype.New(id).UUID(),
		AccountNumber: accountNumber,
		BankCode:      bankCode,
	})
}

func (c *Payment) CreateWithdrawal(ctx context.Context, userID string, amount int, status string, bankAccountID string) (db.PaymentsWithdrawal, error) {
	return c.db.CreateWithdrawal(ctx, db.CreateWithdrawalParams{
		UserID:        dbtype.New(userID).Text(),
		Amount:        dbtype.New(amount).Numeric(),
		Status:        status,
		BankAccountID: dbtype.New(bankAccountID).UUID(),
	})
}

func (c *Payment) UpdateWithdrawalStatus(ctx context.Context, id string, status string) (db.PaymentsWithdrawal, error) {
	return c.db.UpdateWithdrawalStatus(ctx, db.UpdateWithdrawalStatusParams{
		ID:     dbtype.New(id).UUID(),
		Status: status,
	})
}

// NewPaymentComponents creates all payment layer components
func NewPaymentComponents(db DB, store StoreService, httpClient *http.Client, sendgrid *mailer.Sendgrid, logger *slog.Logger, xenditClient *xendit.APIClient, xenditRedirectUrl string, config *PaymentConfig) (*Payment, *PaymentHandler) {
	// Create repository
	repo := NewPaymentRepository(db, httpClient, config.FlipBaseURL, config.FlipAPIKey)

	// Create service
	service := NewPaymentService(repo, store, sendgrid, config, logger)

	// Create handler
	handler := NewPaymentHandler(service, logger)

	// Create legacy Payment struct for backward compatibility
	payment := &Payment{
		db:                db,
		sendgrid:          sendgrid,
		logger:            logger,
		xenditClient:      xenditClient,
		xenditRedirectUrl: xenditRedirectUrl,
		repo:              repo,
		service:           service,
		handler:           handler,
	}

	return payment, handler
}

func New(db DB, sendgrid *mailer.Sendgrid, logger *slog.Logger, xenditClient *xendit.APIClient, xenditRedirectUrl string) *Payment {
	return &Payment{
		db:                db,
		sendgrid:          sendgrid,
		logger:            logger,
		xenditClient:      xenditClient,
		xenditRedirectUrl: xenditRedirectUrl,
	}
}
