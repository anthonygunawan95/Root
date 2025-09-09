package payment

import (
	"context"
	"log/slog"

	"github.com/RootCreatorID/monorepo/backend/api/mailer"
	"github.com/RootCreatorID/monorepo/backend/db"
)

const (
	// Flip callback statuses
	FlipStatusSuccessful = "SUCCESSFUL"
	FlipStatusFailed     = "FAILED"
	FlipStatusCancelled  = "CANCELLED"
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

// Disbursement callback types
type FlipDisbursementCallbackData struct {
	ID               string `json:"id"`
	UserID           string `json:"user_id"`
	Amount           string `json:"amount"`
	Status           string `json:"status"`
	Reason           string `json:"reason,omitempty"`
	Timestamp        string `json:"timestamp"`
	BankCode         string `json:"bank_code"`
	AccountNumber    string `json:"account_number"`
	RecipientName    string `json:"recipient_name"`
	SenderBank       string `json:"sender_bank"`
	Remark           string `json:"remark"`
	Receipt          string `json:"receipt,omitempty"`
	TimeServed       string `json:"time_served,omitempty"`
	BundleID         int    `json:"bundle_id"`
	CompanyID        int    `json:"company_id"`
	RecipientCity    int    `json:"recipient_city"`
	CreatedFrom      string `json:"created_from"`
	Direction        string `json:"direction"`
	Fee              int    `json:"fee"`
	BeneficiaryEmail string `json:"beneficiary_email,omitempty"`
	IdempotencyKey   string `json:"idempotency_key"`
	IsVirtualAccount bool   `json:"is_virtual_account"`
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

// paymentService implements PaymentService interface
type paymentService struct {
	repo   PaymentRepository
	store  StoreService
	mailer *mailer.Sendgrid
	config *PaymentConfig
	logger *slog.Logger
}

// NewPaymentService creates a new payment service instance
func NewPaymentService(
	repo PaymentRepository,
	store StoreService,
	mailer *mailer.Sendgrid,
	config *PaymentConfig,
	logger *slog.Logger,
) PaymentService {
	return &paymentService{
		repo:   repo,
		store:  store,
		mailer: mailer,
		config: config,
		logger: logger,
	}
}
