package payment

import (
	"context"
	"encoding/json"
	"log/slog"
	"time"

	"github.com/RootCreatorID/monorepo/backend/api/mailer"
	"github.com/RootCreatorID/monorepo/backend/db"
)

const (
	// Flip callback statuses
	FlipStatusSuccessful = "SUCCESSFUL"
	FlipStatusFailed     = "FAILED"
	FlipStatusCancelled  = "CANCELLED"
)

const (
	// Flip disbursement statuses
	BalanceHistoryTypeDebit                 = "DEBIT"
	BalanceHistoryTypeCredit                = "CREDIT"
	BalanceHistoryTransactionTypeWithdrawal = "WITHDRAWAL"
	BalanceHistoryTransactionTypeOrder      = "ORDER"
	BalanceHistoryTransactionTypeServiceFee = "SERVICE_FEE"
	ServiceFeePercentage                    = 85
	ServiceFeeDivisor                       = 1000
	ServiceFeeConstant                      = 0
)

// PaymentRepository interface defines what the service needs from the repository
type PaymentRepository interface {
	// API calls to payment gateways
	CreateFlipPayment(ctx context.Context, req *FlipPaymentRequest) (*FlipPaymentResponse, error)

	// Database operations
	SavePaymentOrder(ctx context.Context, params SavePaymentOrderParams) (*db.PaymentsOrder, error)
	GetPaymentOrderByID(ctx context.Context, orderID string) (*db.PaymentsOrder, error)
	UpdatePaymentOrderStatus(ctx context.Context, orderID string, status string) error
	UpdatePaymentOrderWithDetails(ctx context.Context, orderID string, params UpdatePaymentOrderParams) error

	// NEW: withdrawals & bank accounts
	GetWithdrawal(ctx context.Context, withdrawalID string) (*db.PaymentsWithdrawal, error)
	GetBankAccount(ctx context.Context, bankAccountID string) (*db.PaymentsBankAccount, error)

	// NEW: call Flip disbursement
	CreateFlipDisbursement(ctx context.Context, req *FlipDisbursementRequest) (*FlipDisbursementResponse, error)

	// NEW: update withdrawal status (used in callback)
	UpdateWithdrawalStatus(ctx context.Context, withdrawalID string, status string, reason *string) error
	UpdateWithdrawalRawCallback(ctx context.Context, withdrawalID string, rawCallback []byte) error

	//balance

	GetUserBalance(ctx context.Context, userID string) (db.BalanceUserBalance, error)
	UpsertUserBalance(ctx context.Context, params db.UpsertUserBalanceParams) (db.BalanceUserBalance, error)
	CreateBalanceHistory(ctx context.Context, params db.CreateBalanceHistoryParams) (db.BalanceBalanceHistory, error)
}

// StoreService interface defines what the service needs from the store
type StoreService interface {
	GetProduct(ctx context.Context, productID string) (*db.StoreProduct, error)
	GetStoreByID(ctx context.Context, storeID string) (*db.StoreStore, error)
}

// PaymentOrderData represents the core payment order information
type PaymentOrderData struct {
	ProductID   string
	ProductName string
	ProductType string
	Amount      int
	CreatorID   string
	UserEmail   string
	UserName    string
	Metadata    json.RawMessage
	ItemDetails []PaymentItemDetail
}

// PaymentItemDetail represents a payment item (gateway-agnostic)
type PaymentItemDetail struct {
	ID          string
	Name        string
	Price       float64
	Quantity    int
	Description string
	ImageURL    string
}

// FlipPaymentRequest represents Flip-specific API request structure
type FlipPaymentRequest struct {
	Title                 string                  `json:"title"`
	Type                  string                  `json:"type"`
	Amount                int                     `json:"amount"`
	ExpiredDate           string                  `json:"expired_date"`
	RedirectURL           string                  `json:"redirect_url"`
	ReferenceID           string                  `json:"reference_id"`
	IsAddressRequired     bool                    `json:"is_address_required"`
	IsPhoneNumberRequired bool                    `json:"is_phone_number_required"`
	Step                  string                  `json:"step"`
	SenderName            string                  `json:"sender_name"`
	SenderEmail           string                  `json:"sender_email"`
	ItemDetails           []FlipPaymentItemDetail `json:"item_details"`
}

type FlipPaymentItemDetail struct {
	ID          string  `json:"id"`
	Name        string  `json:"name"`
	Price       float64 `json:"price"`
	Quantity    int     `json:"quantity"`
	Description string  `json:"desc"`
	ImageURL    string  `json:"image_url"`
}

// FlipPaymentResponse represents Flip payment API response structure
type FlipPaymentResponse struct {
	LinkID                int                     `json:"link_id"`
	LinkURL               string                  `json:"link_url"`
	Title                 string                  `json:"title"`
	Type                  string                  `json:"type"`
	Amount                int                     `json:"amount"`
	ExpiredDate           string                  `json:"expired_date"`
	CreatedFrom           string                  `json:"created_from"`
	Status                string                  `json:"status"`
	Step                  string                  `json:"step"`
	IsAddressRequired     bool                    `json:"is_address_required"`
	IsPhoneNumberRequired bool                    `json:"is_phone_number_required"`
	CompanyCode           string                  `json:"company_code"`
	ProductCode           string                  `json:"product_code"`
	ReferenceID           string                  `json:"reference_id"`
	ItemDetails           []FlipPaymentItemDetail `json:"item_details"`
}

// FlipErrorResponse represents Flip API error response structure
type FlipErrorResponse struct {
	Name    string `json:"name"`
	Message string `json:"message"`
	Status  int    `json:"status"`
}

// FlipValidationError represents individual validation error
type FlipValidationError struct {
	Attribute string `json:"attribute"`
	Code      int    `json:"code"`
	Message   string `json:"message"`
}

// FlipValidationErrorResponse represents Flip API 422 validation error response
type FlipValidationErrorResponse struct {
	Code   string                `json:"code"`
	Errors []FlipValidationError `json:"errors"`
}

// Request/Response types for service layer
type CreatePaymentRequest struct {
	ProductID   string              `json:"product_id"`
	UserEmail   string              `json:"user_email"`
	UserName    string              `json:"user_name"`
	Metadata    json.RawMessage     `json:"metadata"`
	ItemDetails []PaymentItemDetail `json:"item_details"`
}

type CreatePaymentResponse struct {
	PaymentID  int    `json:"payment_id"`
	PaymentURL string `json:"payment_url"`
}

type PaymentCallbackRequest struct {
	ReferenceID string
	Status      string
	Token       string
	FlipData    FlipCallbackData
}

// Flip Disbursement request/response payloads we care about
type FlipDisbursementRequest struct {
	AccountNumber    string // form: account_number
	BankCode         string // form: bank_code
	Amount           int    // form: amount (IDR int)
	Remark           string // form: remark (optional)
	RecipientCity    *int   // form: recipient_city (optional)
	BeneficiaryEmail string // form: beneficiary_email (optional)
	IdempotencyKey   string // header: idempotency-key
}

type FlipDisbursementResponse struct {
	ID               int    `json:"id"`
	UserID           int    `json:"user_id"`
	Amount           int    `json:"amount"`
	Status           string `json:"status"` // PENDING | ...
	Reason           string `json:"reason"`
	Timestamp        string `json:"timestamp"`
	BankCode         string `json:"bank_code"`
	AccountNumber    string `json:"account_number"`
	RecipientName    string `json:"recipient_name"`
	SenderBank       string `json:"sender_bank"`
	Remark           string `json:"remark"`
	Receipt          string `json:"receipt"`
	TimeServed       string `json:"time_served"`
	BundleID         int    `json:"bundle_id"`
	CompanyID        int    `json:"company_id"`
	RecipientCity    int    `json:"recipient_city"`
	CreatedFrom      string `json:"created_from"`
	Direction        string `json:"direction"`
	Fee              int    `json:"fee"`
	IdempotencyKey   string `json:"idempotency_key"`
	IsVirtualAccount bool   `json:"is_virtual_account"`
}

// StartDisbursement: input from handler -> service (we only need withdrawal id + optional meta)
type StartDisbursementRequest struct {
	WithdrawalID     string
	Remark           string
	RecipientCity    *int
	BeneficiaryEmail string
}

type StartDisbursementResponse struct {
	FlipID int
	Status string
}

// Disbursement callback types
type FlipDisbursementCallbackData struct {
	ID               int64   `json:"id"`
	UserID           int64   `json:"user_id"`
	Amount           int64   `json:"amount"`
	Status           string  `json:"status"`
	Reason           string  `json:"reason"`    // may be ""
	Timestamp        string  `json:"timestamp"` // "yyyy-mm-dd hh:mm:ss" (GMT+7)
	BankCode         string  `json:"bank_code"`
	AccountNumber    string  `json:"account_number"`
	RecipientName    string  `json:"recipient_name"`
	SenderBank       *string `json:"sender_bank"` // can be null
	Remark           string  `json:"remark"`
	Receipt          string  `json:"receipt"`
	TimeServed       string  `json:"time_served"`
	BundleID         int64   `json:"bundle_id"`
	CompanyID        int64   `json:"company_id"`
	RecipientCity    int     `json:"recipient_city"`
	CreatedFrom      string  `json:"created_from"`
	Direction        string  `json:"direction"`
	Fee              int64   `json:"fee"`
	BeneficiaryEmail string  `json:"beneficiary_email"`
	IdempotencyKey   string  `json:"idempotency_key"`
	IsVirtualAccount bool    `json:"is_virtual_account"`
}

type DisbursementCallbackRequest struct {
	IdempotencyKey string
	Status         string
	Token          string
	FlipData       FlipDisbursementCallbackData
}

// Database parameter types
type SavePaymentOrderParams struct {
	ProductID       string
	Amount          int
	PaymentProvider string
	PaymentStatus   string
	PaymentDetails  []byte
	ProductType     string
	CreatorID       string
	UserEmail       string
	Metadata        json.RawMessage
}

type UpdatePaymentOrderParams struct {
	PaymentStatus  string
	PaymentDetails []byte
}

// Payment configuration
type PaymentConfig struct {
	FlipBaseURL                      string
	FlipAPIKey                       string
	FlipToken                        string
	FlipRedirectURL                  string
	SendgridPaymentSuccessTemplateID string
	SendgridPaymentFailureTemplateID string
	ViewerBaseURL                    string
}

type FundraisingService interface {
	CreateFundraisingContribution(
		ctx context.Context,
		campaignID string,
		amount int,
		userEmail string,
		isAnonymous bool,
		message string,
		paymentOrderID *string,
	) (*db.FundraisingContribution, error)
}

type CalendarService interface {
	Book(
		ctx context.Context,
		userEmail string, productID string, date time.Time, paymentOrderID *string,
	) error
}

type QnaService interface {
	CreateQuestion(
		ctx context.Context,
		userEmail string, productID string, questionText string, isPublic bool, paymentOrderID *string,
	) (*db.QnaQuestion, error)
}

type TipsService interface {
	CreateTip(
		ctx context.Context,
		userEmail string, amount int, productID string, message string, isAnonymous bool, paymentOrderID *string,
	) error
}

type FundraisingPaymentMetadata struct {
	Amount      int    `json:"amount"`
	CampaignID  string `json:"campaignID"`
	IsAnonymous bool   `json:"isAnonymous"`
	Message     string `json:"message"`
}

type CalendarPaymentMetadata struct {
	Date string    `json:"date"`
	Time time.Time `json:"-"` // parsed result
}

type QnaPaymentMetadata struct {
	Question string `json:"question"`
}

type TipsPaymentMetadata struct {
	Amount      int    `json:"amount"`
	IsAnonymous bool   `json:"isAnonymous"`
	Message     string `json:"message"`
}

// paymentService implements PaymentService interface
type paymentService struct {
	repo   PaymentRepository
	store  StoreService
	mailer *mailer.Sendgrid
	config *PaymentConfig
	logger *slog.Logger

	fundraising FundraisingService
	calendar    CalendarService
	qna         QnaService
	tips        TipsService
}

// NewPaymentService creates a new payment service instance
func NewPaymentService(
	repo PaymentRepository,
	store StoreService,
	mailer *mailer.Sendgrid,
	config *PaymentConfig,
	logger *slog.Logger,
	fundraising FundraisingService,
	calendar CalendarService,
	qna QnaService,
	tips TipsService,
) PaymentService {
	return &paymentService{
		repo:   repo,
		store:  store,
		mailer: mailer,
		config: config,
		logger: logger,

		fundraising: fundraising,
		calendar:    calendar,
		qna:         qna,
		tips:        tips,
	}
}
