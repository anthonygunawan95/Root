package payment

import (
	"bytes"
	"context"
	"encoding/base64"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"strings"

	"github.com/RootCreatorID/monorepo/backend/db"
	dbtype "github.com/RootCreatorID/monorepo/backend/db/dbtype"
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
