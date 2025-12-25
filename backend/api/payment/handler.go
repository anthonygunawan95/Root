package payment

import (
	"context"
	"encoding/json"
	"fmt"
	"log/slog"
	"net/http"
	"strings"
	"time"
)

// PaymentService interface defines the payment service methods
type PaymentService interface {
	// Payment operations
	CreatePayment(ctx context.Context, req *CreatePaymentRequest) (*CreatePaymentResponse, error)
	ProcessPaymentCallback(ctx context.Context, req *PaymentCallbackRequest) error

	// NEW:
	StartDisbursement(ctx context.Context, req *StartDisbursementRequest) (*StartDisbursementResponse, error)

	// Disbursement callback operations
	ProcessDisbursementCallback(ctx context.Context, req *DisbursementCallbackRequest) error
}

// ToFlipPaymentItemDetail converts PaymentItemDetail to FlipPaymentItemDetail
func (p PaymentItemDetail) ToFlipPaymentItemDetail() FlipPaymentItemDetail {
	return FlipPaymentItemDetail(p)
}

type PaymentStatusResponse struct {
	PaymentID   string
	Status      string
	Amount      int
	CreatedDate time.Time
	ExpiredDate time.Time
}

// PaymentHandler handles HTTP requests for payment operations
type PaymentHandler struct {
	service PaymentService
	logger  *slog.Logger
}

// CreatePaymentHTTPRequest represents simplified HTTP request for creating payment
// Product information (name, type, amount) is automatically derived from product_id
type CreatePaymentHTTPRequest struct {
	ProductID   string          `json:"product_id" validate:"required,uuid"`
	UserEmail   string          `json:"user_email" validate:"required,email"`
	UserName    string          `json:"user_name,omitempty"`
	UserPhone   string          `json:"user_phone,omitempty"`
	UserAddress string          `json:"user_address,omitempty"`
	Metadata    json.RawMessage `json:"metadata,omitempty"`
}

type PaymentItemDetailHTTP struct {
	ID          string  `json:"id" validate:"required"`
	Name        string  `json:"name" validate:"required,min=1,max=100"`
	Price       float64 `json:"price" validate:"required,min=0"`
	Quantity    int     `json:"quantity" validate:"required,min=1"`
	Description string  `json:"description" validate:"max=500"`
	ImageURL    string  `json:"image_url" validate:"omitempty,url"`
}

// ToPaymentItemDetail converts PaymentItemDetailHTTP to PaymentItemDetail
func (p PaymentItemDetailHTTP) ToPaymentItemDetail() PaymentItemDetail {
	return PaymentItemDetail(p)
}

// PaymentCallbackHTTPRequest represents HTTP request for payment callback from Flip
// Flip sends form data with 'data' (JSON string) and 'token' parameters
type PaymentCallbackHTTPRequest struct {
	Data  string `form:"data" validate:"required"`  // JSON string from Flip
	Token string `form:"token" validate:"required"` // Verification token
}

// FlipCallbackData represents the parsed JSON data from Flip callback
type FlipCallbackData struct {
	ID             string `json:"id"`
	BillLinkID     int    `json:"bill_link_id"`
	BillLink       string `json:"bill_link"`
	BillTitle      string `json:"bill_title"`
	ReferenceID    string `json:"reference_id"` // Our original reference_id sent to Flip
	SenderName     string `json:"sender_name"`
	SenderEmail    string `json:"sender_email"`
	SenderBank     string `json:"sender_bank"`
	SenderBankType string `json:"sender_bank_type"`
	Amount         int    `json:"amount"`
	Status         string `json:"status"`
	CreatedAt      string `json:"created_at"`
}

type CreateDisbursementHTTPRequest struct {
	WithdrawalID     string `json:"withdrawal_id"`               // required (uuid)
	Remark           string `json:"remark,omitempty"`            // optional
	BeneficiaryEmail string `json:"beneficiary_email,omitempty"` // optional (comma-separated list supported by Flip)
	RecipientCity    *int   `json:"recipient_city,omitempty"`    // optional (Flip city code)
}

type CreateDisbursementHTTPResponse struct {
	Success      bool   `json:"success"`
	WithdrawalID string `json:"withdrawal_id"`
	FlipID       int    `json:"flip_id,omitempty"`
	FlipStatus   string `json:"flip_status,omitempty"`
	Message      string `json:"message,omitempty"`
}

// DisbursementCallbackHTTPRequest represents HTTP request for disbursement callback
type DisbursementCallbackHTTPRequest struct {
	Data  string `json:"data"`  // JSON string containing disbursement data
	Token string `json:"token"` // Validation token
}

// CreatePaymentHTTPResponse represents HTTP response for creating payment
type CreatePaymentHTTPResponse struct {
	Success     bool   `json:"success"`
	PaymentID   string `json:"payment_id,omitempty"`
	PaymentURL  string `json:"payment_url,omitempty"`
	ReferenceID string `json:"reference_id,omitempty"`
	Status      string `json:"status,omitempty"`
	Message     string `json:"message,omitempty"`
}

// PaymentStatusHTTPResponse represents HTTP response for payment status
type PaymentStatusHTTPResponse struct {
	Success   bool   `json:"success"`
	PaymentID string `json:"payment_id,omitempty"`
	Status    string `json:"status,omitempty"`
	Amount    int    `json:"amount,omitempty"`
	Message   string `json:"message,omitempty"`
}

// NewPaymentHandler creates a new payment handler
func NewPaymentHandler(service PaymentService, logger *slog.Logger) *PaymentHandler {
	return &PaymentHandler{
		service: service,
		logger:  logger,
	}
}

// CreatePayment handles POST /api/payment/create
func (h *PaymentHandler) CreatePayment(w http.ResponseWriter, r *http.Request) {
	// Only allow POST method
	if r.Method != http.MethodPost {
		h.writeErrorResponse(w, "Method not allowed", http.StatusMethodNotAllowed)
		return
	}

	// Parse and validate request
	var req CreatePaymentHTTPRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		h.logger.Error("Failed to decode request body", "error", err)
		h.writeErrorResponse(w, "Invalid request body", http.StatusBadRequest)
		return
	}

	// Validate request
	if err := h.validateCreatePaymentRequest(&req); err != nil {
		h.logger.Error("Request validation failed", "error", err)
		h.writeErrorResponse(w, err.Error(), http.StatusBadRequest)
		return
	}

	// Convert HTTP request to service request
	// Use email as name if name is empty
	userName := req.UserName
	if userName == "" {
		userName = req.UserEmail
	}

	serviceReq := &CreatePaymentRequest{
		ProductID: req.ProductID,
		UserEmail: req.UserEmail,
		UserName:  userName,
		Metadata:  req.Metadata,
	}

	// Call service
	resp, err := h.service.CreatePayment(r.Context(), serviceReq)
	if err != nil {
		h.logger.Error("Failed to create payment", "error", err)
		h.writeErrorResponse(w, "Failed to create payment", http.StatusInternalServerError)
		return
	}

	// Return success response
	h.writeSuccessResponse(w, CreatePaymentHTTPResponse{
		Success:    true,
		PaymentID:  fmt.Sprintf("%d", resp.PaymentID),
		PaymentURL: resp.PaymentURL,
		Message:    "Payment created successfully",
	}, http.StatusCreated)
}

// PaymentCallback handles POST /api/payment/callback
func (h *PaymentHandler) PaymentCallback(w http.ResponseWriter, r *http.Request) {
	// Only allow POST method
	if r.Method != http.MethodPost {
		h.writeErrorResponse(w, "Method not allowed", http.StatusMethodNotAllowed)
		return
	}

	// Parse form data from Flip
	if err := r.ParseForm(); err != nil {
		h.logger.Error("Failed to parse form data", "error", err)
		h.writeErrorResponse(w, "Invalid form data", http.StatusBadRequest)
		return
	}

	// Extract form values
	req := PaymentCallbackHTTPRequest{
		Data:  r.FormValue("data"),
		Token: r.FormValue("token"),
	}

	// Validate request
	if err := h.validateCallbackRequest(&req); err != nil {
		h.logger.Error("Callback validation failed", "error", err)
		h.writeErrorResponse(w, err.Error(), http.StatusBadRequest)
		return
	}

	// Parse JSON data from Flip
	var flipData FlipCallbackData
	if err := json.Unmarshal([]byte(req.Data), &flipData); err != nil {
		h.logger.Error("Failed to parse Flip callback data", "error", err)
		h.writeErrorResponse(w, "Invalid callback data format", http.StatusBadRequest)
		return
	}

	// Validate that we have the reference_id
	if flipData.ReferenceID == "" {
		h.logger.Error("Missing reference_id in Flip callback data", "flip_id", flipData.ID)
		h.writeErrorResponse(w, "Missing reference_id in callback data", http.StatusBadRequest)
		return
	}

	// Log the callback for debugging
	h.logger.Info("Received Flip callback",
		"flip_id", flipData.ID,
		"reference_id", flipData.ReferenceID,
		"status", flipData.Status,
		"amount", flipData.Amount,
		"sender_email", flipData.SenderEmail,
		"bill_title", flipData.BillTitle)

	// Convert to service request
	serviceReq := &PaymentCallbackRequest{
		ReferenceID: flipData.ReferenceID, // Use our original reference_id from Flip
		Status:      flipData.Status,
		Token:       req.Token,
		FlipData:    flipData,
	}

	// Call service
	if err := h.service.ProcessPaymentCallback(r.Context(), serviceReq); err != nil {
		h.logger.Error("Failed to process payment callback", "error", err)
		h.writeErrorResponse(w, "Failed to process callback", http.StatusInternalServerError)
		return
	}

	// Return success response (required by Flip API)
	w.WriteHeader(http.StatusOK)
	json.NewEncoder(w).Encode(map[string]string{"status": "ok"})
}

// CreateDisbursement handles POST /api/disbursement/create

func (h *PaymentHandler) CreateDisbursement(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		h.writeErrorResponse(w, "Method not allowed", http.StatusMethodNotAllowed)
		return
	}

	var in CreateDisbursementHTTPRequest
	if err := json.NewDecoder(r.Body).Decode(&in); err != nil {
		h.logger.Error("decode body", "error", err)
		h.writeErrorResponse(w, "Invalid request body", http.StatusBadRequest)
		return
	}
	if strings.TrimSpace(in.WithdrawalID) == "" {
		h.writeErrorResponse(w, "withdrawal_id is required", http.StatusBadRequest)
		return
	}

	resp, err := h.service.StartDisbursement(r.Context(), &StartDisbursementRequest{
		WithdrawalID:     in.WithdrawalID,
		Remark:           in.Remark,
		RecipientCity:    in.RecipientCity,
		BeneficiaryEmail: in.BeneficiaryEmail,
	})
	if err != nil {
		h.logger.Error("start disbursement failed", "err", err, "withdrawal_id", in.WithdrawalID)
		h.writeErrorResponse(w, "Failed to create disbursement", http.StatusBadGateway)
		return
	}

	h.writeSuccessResponse(w, CreateDisbursementHTTPResponse{
		Success:      true,
		WithdrawalID: in.WithdrawalID,
		FlipID:       resp.FlipID,
		FlipStatus:   resp.Status,
		Message:      "Disbursement created; awaiting callback",
	}, http.StatusCreated)
}

// DisbursementCallback handles POST /api/disbursement/callback
func (h *PaymentHandler) DisbursementCallback(w http.ResponseWriter, r *http.Request) {
	// Only allow POST method
	if r.Method != http.MethodPost {
		h.writeErrorResponse(w, "Method not allowed", http.StatusMethodNotAllowed)
		return
	}

	// Parse form data from Flip
	if err := r.ParseForm(); err != nil {
		h.logger.Error("Failed to parse form data", "error", err)
		h.writeErrorResponse(w, "Invalid form data", http.StatusBadRequest)
		return
	}

	// Extract data and token from form
	req := DisbursementCallbackHTTPRequest{
		Data:  r.FormValue("data"),
		Token: r.FormValue("token"),
	}

	// Validate required fields
	if req.Data == "" {
		h.logger.Error("Missing data in disbursement callback")
		h.writeErrorResponse(w, "Missing data field", http.StatusBadRequest)
		return
	}

	if req.Token == "" {
		h.logger.Error("Missing token in disbursement callback")
		h.writeErrorResponse(w, "Missing token field", http.StatusBadRequest)
		return
	}

	// Parse the JSON data from Flip
	var flipData FlipDisbursementCallbackData
	if err := json.Unmarshal([]byte(req.Data), &flipData); err != nil {
		h.logger.Error("Failed to parse disbursement callback JSON", "error", err, "data", req.Data)
		h.writeErrorResponse(w, "Invalid JSON data", http.StatusBadRequest)
		return
	}

	// Validate that we have the idempotency_key
	if flipData.IdempotencyKey == "" {
		h.logger.Error("Missing idempotency_key in Flip disbursement callback data", "flip_id", flipData.ID)
		h.writeErrorResponse(w, "Missing idempotency_key in callback data", http.StatusBadRequest)
		return
	}

	// Log the callback for debugging
	h.logger.Info("Received Flip disbursement callback",
		"flip_id", flipData.ID,
		"idempotency_key", flipData.IdempotencyKey,
		"status", flipData.Status,
		"amount", flipData.Amount,
		"account_number", flipData.AccountNumber,
		"bank_code", flipData.BankCode,
		"recipient_name", flipData.RecipientName)

	// Convert to service request
	serviceReq := &DisbursementCallbackRequest{
		IdempotencyKey: flipData.IdempotencyKey,
		Status:         flipData.Status,
		Token:          req.Token,
		FlipData:       flipData,
	}

	// Call service
	if err := h.service.ProcessDisbursementCallback(r.Context(), serviceReq); err != nil {
		h.logger.Error("Failed to process disbursement callback", "error", err)
		h.writeErrorResponse(w, "Failed to process callback", http.StatusInternalServerError)
		return
	}

	// Return success response (required by Flip API)
	w.WriteHeader(http.StatusOK)
	json.NewEncoder(w).Encode(map[string]string{"status": "ok"})
}

// Helper methods
func (h *PaymentHandler) writeSuccessResponse(w http.ResponseWriter, data interface{}, statusCode int) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(statusCode)
	json.NewEncoder(w).Encode(data)
}

func (h *PaymentHandler) writeErrorResponse(w http.ResponseWriter, message string, statusCode int) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(statusCode)
	json.NewEncoder(w).Encode(map[string]interface{}{
		"success": false,
		"message": message,
	})
}

// validateCreatePaymentRequest validates the simplified create payment request
func (h *PaymentHandler) validateCreatePaymentRequest(req *CreatePaymentHTTPRequest) error {
	if req.ProductID == "" {
		return fmt.Errorf("product_id is required")
	}
	if req.UserEmail == "" {
		return fmt.Errorf("user_email is required")
	}
	if !strings.Contains(req.UserEmail, "@") {
		return fmt.Errorf("user_email must be a valid email")
	}
	return nil
}

// validateCallbackRequest validates the callback request
func (h *PaymentHandler) validateCallbackRequest(req *PaymentCallbackHTTPRequest) error {
	if req.Token == "" {
		return fmt.Errorf("token is required")
	}
	if req.Data == "" {
		return fmt.Errorf("data is required")
	}
	return nil
}
