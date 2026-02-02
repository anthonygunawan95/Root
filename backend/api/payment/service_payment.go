package payment

import (
	"context"
	"encoding/json"
	"fmt"
	"net/url"
	"os"
	"strings"
	"time"

	"github.com/RootCreatorID/monorepo/backend/api/mailer"
	"github.com/RootCreatorID/monorepo/backend/db"
	"github.com/jackc/pgx/v5/pgtype"
)

// uuidToString converts UUID to string (helper method)
func (s *paymentService) uuidToString(uuid pgtype.UUID) string {
	uuidValue, err := uuid.Value()
	if err != nil {
		return ""
	}
	return uuidValue.(string)
}

type VariableAmountMetadata struct {
	Amount int `json:"amount"`
}

func extractAmountFromMetadataJSON(raw json.RawMessage) (int, bool) {
	if len(raw) == 0 {
		return 0, false
	}
	var m VariableAmountMetadata
	if err := json.Unmarshal(raw, &m); err != nil {
		return 0, false
	}
	return m.Amount, m.Amount > 0
}

// convertToPaymentOrderData converts CreatePaymentRequest to PaymentOrderData
// It automatically derives CreatorID and fetches product information from ProductID
func (s *paymentService) convertToPaymentOrderData(
	ctx context.Context,
	req *CreatePaymentRequest,
) (*PaymentOrderData, error) {
	// Get product information from database
	product, err := s.store.GetProduct(ctx, req.ProductID)
	if err != nil {
		s.logger.Error("Failed to get product", "error", err, "product_id", req.ProductID)
		return nil, fmt.Errorf("failed to get product: %w", err)
	}

	// Get store information to get creator ID
	store, err := s.store.GetStoreByID(ctx, s.uuidToString(product.StoreID))
	if err != nil {
		s.logger.Error("Failed to get store", "error", err, "store_id", product.StoreID)
		return nil, fmt.Errorf("failed to get store: %w", err)
	}

	// Convert product type from db.NullProductType to string
	productType := ""
	if product.Type.Valid {
		productType = string(product.Type.ProductType)
	}

	//add log metadata
	s.logger.Info("metadata",
		"metadata", req.Metadata,
	)

	// --- Amount calculation ---
	productAmount := 0

	// ✅ If product price is NULL: fundraising/tips amount comes from user input (metadata)
	if productType == string(db.ProductTypeFundraising) || productType == string(db.ProductTypeTips) {
		amt, ok := extractAmountFromMetadataJSON(req.Metadata)

		s.logger.Info("amount from metadata",
			"amount", amt,
		)
		if !ok {
			return nil, fmt.Errorf("missing or invalid metadata.amount")
		}
		productAmount = amt
	} else {
		// Normal fixed-price product flow
		originalPrice := s.numericToInt(product.Price)

		// Calculate discount if applicable
		productAmount = originalPrice
		if discount := s.numericToInt(product.Discount); discount > 0 && discount <= 100 {
			productAmount = originalPrice * (100 - discount) / 100
			s.logger.Info("Applied discount to product",
				"product_id", req.ProductID,
				"original_price", originalPrice,
				"discount_percent", discount,
				"final_price", productAmount,
			)
		}
	}

	s.logger.Info("amount result",
		"amount", productAmount,
	)

	// Safely pick image URL (fallback to empty string)
	imageURL := ""
	if len(product.ImageURLs) > 0 {
		imageURL = product.ImageURLs[0]
	}
	if imageURL == "" {
		s.logger.Warn("No product image found; using empty string", "product_id", req.ProductID)
	}

	// Create item details from product information
	itemDetails := []PaymentItemDetail{
		{
			ID:          req.ProductID,
			Name:        product.Name,
			Price:       float64(productAmount),
			Quantity:    1,
			Description: s.trimDescription(product.ShortDescription.String),
			ImageURL:    imageURL,
		},
	}

	return &PaymentOrderData{
		ProductID:   req.ProductID,
		ProductName: product.Name,
		ProductType: productType,
		Amount:      productAmount,
		CreatorID:   store.CreatorID,
		UserEmail:   req.UserEmail,
		UserName:    req.UserName,
		ItemDetails: itemDetails,
		Metadata:    req.Metadata,
	}, nil
}

// convertToFlipPaymentRequest converts PaymentOrderData to Flip-specific request
func (s *paymentService) convertToFlipPaymentRequest(orderData *PaymentOrderData, referenceID string) *FlipPaymentRequest {
	// Convert PaymentItemDetail to FlipPaymentItemDetail
	flipItems := make([]FlipPaymentItemDetail, len(orderData.ItemDetails))
	for i, item := range orderData.ItemDetails {
		flipItems[i] = FlipPaymentItemDetail(item)
	}

	flipRequest := &FlipPaymentRequest{
		Title:                 orderData.ProductName,
		Type:                  "SINGLE",
		Amount:                orderData.Amount,
		ExpiredDate:           time.Now().Add(24 * time.Hour).Format("2006-01-02 15:04"),
		ReferenceID:           referenceID,
		IsAddressRequired:     false,
		IsPhoneNumberRequired: false,
		Step:                  "checkout_seamless",
		SenderName:            orderData.UserName,
		SenderEmail:           orderData.UserEmail,
		ItemDetails:           flipItems,
	}

	s.logger.Info("Creating Flip payment request",
		"reference_id", referenceID)

	return flipRequest
}

// CreatePayment creates a payment order and returns the payment URL
func (s *paymentService) CreatePayment(ctx context.Context, req *CreatePaymentRequest) (*CreatePaymentResponse, error) {
	// Convert request to payment order data (automatically derives CreatorID)
	orderData, err := s.convertToPaymentOrderData(ctx, req)
	if err != nil {
		return nil, fmt.Errorf("failed to convert payment request: %w", err)
	}
	// Save payment order to database
	saveParams := SavePaymentOrderParams{
		ProductID:       orderData.ProductID,
		Amount:          orderData.Amount,
		PaymentProvider: "flip",
		PaymentStatus:   string(db.PaymentStatusPending),
		PaymentDetails:  []byte("{}"),
		ProductType:     orderData.ProductType,
		CreatorID:       orderData.CreatorID,
		UserEmail:       orderData.UserEmail,
		Metadata:        orderData.Metadata,
	}

	order, err := s.repo.SavePaymentOrder(ctx, saveParams)
	if err != nil {
		s.logger.Error("Failed to save payment order", "error", err)
		return nil, fmt.Errorf("failed to save payment order: %w", err)
	}

	// reference id is the uuid of the payment order
	referenceID := s.uuidToString(order.ID)

	// Convert to Flip payment request
	flipReq := s.convertToFlipPaymentRequest(orderData, referenceID)

	// Call Flip API to create payment
	flipResp, err := s.repo.CreateFlipPayment(ctx, flipReq)
	if err != nil {
		s.logger.Error("Failed to create Flip payment", "error", err)
		return nil, fmt.Errorf("failed to create payment: %w", err)
	}

	// Marshal Flip response to JSON for storage
	flipRespJSON, err := json.Marshal(flipResp)
	if err != nil {
		s.logger.Error("Failed to marshal Flip response", "error", err)
		flipRespJSON = []byte("{}") // Use empty JSON object if marshaling fails
	}

	// update the payment details
	err = s.repo.UpdatePaymentOrderWithDetails(ctx, referenceID, UpdatePaymentOrderParams{
		PaymentStatus:  string(db.PaymentStatusPending),
		PaymentDetails: flipRespJSON,
	})
	if err != nil {
		s.logger.Error("Failed to update payment order", "error", err)
		return nil, fmt.Errorf("failed to update payment order: %w", err)
	}

	s.logger.Info("Payment created successfully",
		"payment_id", flipResp.LinkID,
		"reference_id", referenceID,
		"amount", orderData.Amount,
		"user_email", orderData.UserEmail)

	// Replace host in LinkURL with FlipBaseURL
	// since on staging it has different url from what it's returned from the server
	paymentURL := s.replaceURLHost(flipResp.LinkURL, s.config.FlipBaseURL)

	return &CreatePaymentResponse{
		PaymentID:  flipResp.LinkID,
		PaymentURL: paymentURL,
	}, nil
}

// replaceURLHost replaces the scheme and host of originalURL with values from configURL
// while preserving the path, query parameters, and fragments
// Handles URLs with or without schemes
func (s *paymentService) replaceURLHost(originalURL, configURL string) string {
	// Add scheme if missing from original URL
	originalWithScheme := originalURL
	if !strings.Contains(originalURL, "://") {
		originalWithScheme = "https://" + originalURL
	}

	parsedOriginal, err := url.Parse(originalWithScheme)
	if err != nil {
		s.logger.Warn("Failed to parse original URL", "url", originalURL, "error", err)
		return originalURL
	}

	// Add scheme if missing from config URL
	configWithScheme := configURL
	if !strings.Contains(configURL, "://") {
		configWithScheme = "https://" + configURL
	}

	parsedConfig, err := url.Parse(configWithScheme)
	if err != nil {
		s.logger.Warn("Failed to parse config URL", "url", configURL, "error", err)
		return originalURL
	}

	// Replace scheme and host while preserving path, query, and fragment
	parsedOriginal.Scheme = parsedConfig.Scheme
	parsedOriginal.Host = parsedConfig.Host

	// on dev use modified, else originalwithscheme
	modifiedURL := parsedOriginal.String()

	//original url is flip.id/... need to add https://
	s.logger.Info("Modified payment URL host",
		"original_url", originalURL,
		"modified_url", modifiedURL,
		"original_with_scheme", originalWithScheme)

	env := strings.ToLower(strings.TrimSpace(os.Getenv("ENVIRONMENT")))

	s.logger.Info("env", env)

	if strings.ToLower(strings.TrimSpace(env)) == "local" {
		return modifiedURL
	}

	return originalWithScheme
}

// ProcessPaymentCallback handles payment status updates from gateway
func (s *paymentService) ProcessPaymentCallback(ctx context.Context, req *PaymentCallbackRequest) error {
	// Validate callback token
	if !s.validateCallbackToken(req.Token) {
		s.logger.Warn("Invalid payment callback token")
		return fmt.Errorf("invalid callback token")
	}

	// Validate payment amount against database record
	if err := s.validatePaymentAmount(ctx, req); err != nil {
		s.logger.Error("Payment amount validation failed", "error", err, "reference_id", req.ReferenceID, "payload", req)
		return fmt.Errorf("payment amount validation failed: %w", err)
	}

	// Marshal Flip callback data to JSON for storage
	flipCallbackJSON, err := json.Marshal(req.FlipData)
	if err != nil {
		s.logger.Error("Failed to marshal Flip callback data", "error", err)
		flipCallbackJSON = []byte("{}") // Use empty JSON object if marshaling fails
	}

	// Determine payment status based on Flip callback status
	// if payment success it's processing to send the content, after email sent we can set to completed
	var paymentStatus string
	if req.Status == FlipStatusSuccessful {
		paymentStatus = string(db.PaymentStatusProcessing)
	} else {
		paymentStatus = string(db.PaymentStatusFailed)
	}

	// Update payment order status and details
	updateParams := UpdatePaymentOrderParams{
		PaymentStatus:  paymentStatus,
		PaymentDetails: flipCallbackJSON, // Store complete Flip callback as JSONB
	}

	err = s.repo.UpdatePaymentOrderWithDetails(ctx, req.ReferenceID, updateParams)
	if err != nil {
		s.logger.Error("Failed to update payment order", "error", err, "reference_id", req.ReferenceID)
		return fmt.Errorf("failed to update payment order: %w", err)
	}

	// Handle different payment statuses
	switch req.Status {
	case FlipStatusSuccessful:
		s.handleSuccessfulPayment(ctx, req.ReferenceID)
	case FlipStatusFailed, FlipStatusCancelled:
		s.handleFailedPayment(ctx, req.ReferenceID)
	default:
		s.logger.Info("Payment status update", "reference_id", req.ReferenceID, "status", req.Status)
	}

	return nil
}

// validateCallbackToken validates the callback token from payment gateway
func (s *paymentService) validateCallbackToken(token string) bool {
	// Validate empty token
	if token == "" {
		s.logger.Warn("Empty callback token provided")
		return false
	}

	// Validate configuration
	if s.config.FlipToken == "" {
		s.logger.Error("Flip callback token not configured")
		return false
	}

	// Simple string comparison for token validation
	isValid := token == s.config.FlipToken
	if !isValid {
		s.logger.Warn("Invalid callback token provided", "provided_token", token, "expected_token", s.config.FlipToken)
	}

	return isValid
}

func parseFundraisingMeta(raw json.RawMessage) (*FundraisingPaymentMetadata, error) {
	var m FundraisingPaymentMetadata

	if len(raw) == 0 {
		return nil, fmt.Errorf("missing metadata")
	}
	if err := json.Unmarshal(raw, &m); err != nil {
		return nil, fmt.Errorf("invalid metadata: %w", err)
	}
	if m.CampaignID == "" {
		return nil, fmt.Errorf("missing metadata.campaignID")
	}
	return &m, nil
}

func parseCalendarMeta(raw json.RawMessage) (*CalendarPaymentMetadata, error) {
	var m CalendarPaymentMetadata

	if len(raw) == 0 {
		return nil, fmt.Errorf("missing metadata")
	}
	if err := json.Unmarshal(raw, &m); err != nil {
		return nil, fmt.Errorf("invalid metadata: %w", err)
	}

	s := strings.TrimSpace(m.Date)
	if s == "" {
		return nil, fmt.Errorf("missing metadata.date")
	}

	// 1) RFC3339 (works for: 2025-07-02T09:00:00+00:00, 2025-12-29T02:00:00Z)
	if t, err := time.Parse(time.RFC3339Nano, s); err == nil {
		m.Time = t
		return &m, nil
	}

	// 2) No timezone (your failing case: 2025-12-29T02:00:00)
	// Decide what you want to assume here (UTC is usually safest for servers)
	if t, err := time.ParseInLocation("2006-01-02T15:04:05", s, time.UTC); err == nil {
		m.Time = t
		return &m, nil
	}

	// 3) Date only
	if t, err := time.ParseInLocation("2006-01-02", s, time.UTC); err == nil {
		m.Time = t
		return &m, nil
	}

	return nil, fmt.Errorf("invalid metadata.date (expected RFC3339 like 2025-07-02T09:00:00+00:00): %q", s)
}

func parseQnaMeta(raw json.RawMessage) (*QnaPaymentMetadata, error) {
	var m QnaPaymentMetadata

	if len(raw) == 0 {
		return nil, fmt.Errorf("missing metadata")
	}
	if err := json.Unmarshal(raw, &m); err != nil {
		return nil, fmt.Errorf("invalid metadata: %w", err)
	}
	if m.Question == "" {
		return nil, fmt.Errorf("missing metadata.question")
	}
	return &m, nil
}

func parseTipsMeta(raw json.RawMessage) (*TipsPaymentMetadata, error) {
	var m TipsPaymentMetadata

	if len(raw) == 0 {
		return nil, fmt.Errorf("missing metadata")
	}
	if err := json.Unmarshal(raw, &m); err != nil {
		return nil, fmt.Errorf("invalid metadata: %w", err)
	}
	return &m, nil
}

// handleSuccessfulPayment processes successful payment callbacks
func (s *paymentService) handleSuccessfulPayment(ctx context.Context, referenceID string) {
	s.logger.Info("Payment completed successfully", "reference_id", referenceID)

	// Get payment order details for email notification
	paymentOrder, err := s.repo.GetPaymentOrderByID(ctx, referenceID)
	if err != nil {
		s.logger.Error("Failed to get payment order for success email", "error", err, "reference_id", referenceID)
		return
	}

	s.logger.Info("Payment amount", "paymentOrderAmount", paymentOrder.Amount)
	paymentOrderAmount, err := numericToInt64(paymentOrder.Amount)
	if err != nil {
		s.logger.Error("Failed to convert amount to int64", "error", err, "reference_id", referenceID)
		return
	}

	// create balance history order
	_, err = s.repo.CreateBalanceHistory(ctx, db.CreateBalanceHistoryParams{
		UserID:          paymentOrder.CreatorID,
		Amount:          paymentOrderAmount,
		Type:            BalanceHistoryTypeCredit,
		TransactionType: BalanceHistoryTransactionTypeOrder,
		ReferenceID:     referenceID,
	})
	if err != nil {
		s.logger.Error("Failed to create balance history order", "error", err, "reference_id", referenceID)
		return
	}

	serviceFee := (ServiceFeePercentage * paymentOrderAmount / ServiceFeeDivisor) + ServiceFeeConstant

	//create balance history service fee
	_, err = s.repo.CreateBalanceHistory(ctx, db.CreateBalanceHistoryParams{
		UserID:          paymentOrder.CreatorID,
		Amount:          -serviceFee,
		Type:            BalanceHistoryTypeDebit,
		TransactionType: BalanceHistoryTransactionTypeServiceFee,
		ReferenceID:     referenceID,
	})
	if err != nil {
		s.logger.Error("Failed to create balance history service fee", "error", err, "reference_id", referenceID)
		return
	}
	//get user balance
	currentBalance, err := s.repo.GetUserBalance(ctx, paymentOrder.CreatorID)
	if err != nil {
		s.logger.Error("Failed to get user balance", "error", err, "reference_id", referenceID)
		return
	}

	//update user balance
	_, err = s.repo.UpsertUserBalance(ctx, db.UpsertUserBalanceParams{
		UserID:         paymentOrder.CreatorID,
		Amount:         currentBalance.Amount + paymentOrderAmount - serviceFee,
		IsWithdrawable: true,
	})
	if err != nil {
		s.logger.Error("Failed to update user balance", "error", err, "reference_id", referenceID)
		return
	}

	// ✅ Fulfill by product type
	switch paymentOrder.ProductType {
	case string(db.ProductTypeFundraising):
		if s.fundraising == nil {
			s.logger.Error("Fundraising service not wired", "reference_id", referenceID)
			return
		}

		s.logger.Info("order metadata", "metadata", paymentOrder.Metadata)

		meta, err := parseFundraisingMeta(paymentOrder.Metadata)
		if err != nil {
			s.logger.Error("Invalid fundraising metadata", "error", err, "reference_id", referenceID)
			return
		}

		amount := s.numericToInt(paymentOrder.Amount)

		_, err = s.fundraising.CreateFundraisingContribution(
			ctx,
			meta.CampaignID,
			amount,
			paymentOrder.UserEmail,
			meta.IsAnonymous,
			meta.Message,
			&referenceID,
		)
		if err != nil {
			s.logger.Error("Failed to create fundraising contribution", "error", err, "reference_id", referenceID)
			return
		}

	case string(db.ProductTypeTips):
		if s.tips == nil {
			s.logger.Error("Tips service not wired", "reference_id", referenceID)
			return
		}

		s.logger.Info("order metadata", "metadata", paymentOrder.Metadata)

		meta, err := parseTipsMeta(paymentOrder.Metadata)
		if err != nil {
			s.logger.Error("Invalid tips metadata", "error", err, "reference_id", referenceID)
			return
		}

		amount := s.numericToInt(paymentOrder.Amount)

		err = s.tips.CreateTip(
			ctx,
			paymentOrder.UserEmail,
			amount,
			s.uuidToString(paymentOrder.ProductID),
			meta.Message,
			meta.IsAnonymous,
			&referenceID,
		)
		if err != nil {
			s.logger.Error("Failed to create tips", "error", err, "reference_id", referenceID)
			return
		}
	case string(db.ProductTypeQa):
		if s.qna == nil {
			s.logger.Error("Qna service not wired", "reference_id", referenceID)
			return
		}

		s.logger.Info("order metadata", "metadata", paymentOrder.Metadata)

		meta, err := parseQnaMeta(paymentOrder.Metadata)
		if err != nil {
			s.logger.Error("Invalid qna metadata", "error", err, "reference_id", referenceID)
			return
		}

		_, err = s.qna.CreateQuestion(
			ctx,
			paymentOrder.UserEmail,
			s.uuidToString(paymentOrder.ProductID),
			meta.Question,
			false,
			&referenceID,
		)
		if err != nil {
			s.logger.Error("Failed to create qna questions", "error", err, "reference_id", referenceID)
			return
		}

	case string(db.ProductTypeCalendar):
		if s.calendar == nil {
			s.logger.Error("Calendar service not wired", "reference_id", referenceID)
			return
		}

		s.logger.Info("order metadata", "metadata", paymentOrder.Metadata)

		meta, err := parseCalendarMeta(paymentOrder.Metadata)
		if err != nil {
			s.logger.Error("Invalid calendar metadata", "error", err, "reference_id", referenceID)
			return
		}

		err = s.calendar.Book(
			ctx,
			paymentOrder.UserEmail,
			s.uuidToString(paymentOrder.ProductID),
			meta.Time,
			&referenceID,
		)
		if err != nil {
			s.logger.Error("Failed to create calendar bookings", "error", err, "reference_id", referenceID)
			return
		}
	default:
		// no-op
	}

	// Send success email notification
	if err := s.sendPaymentSuccessEmail(ctx, paymentOrder); err != nil {
		s.logger.Error("Failed to send payment success email", "error", err, "reference_id", referenceID)
	}
}

// handleFailedPayment processes failed payment callbacks
func (s *paymentService) handleFailedPayment(ctx context.Context, referenceID string) {
	s.logger.Warn("Payment failed", "reference_id", referenceID)

	// Get payment order details for email notification
	paymentOrder, err := s.repo.GetPaymentOrderByID(ctx, referenceID)
	if err != nil {
		s.logger.Error("Failed to get payment order for failure email", "error", err, "reference_id", referenceID)
		return
	}

	// Send failure email notification
	if err := s.sendPaymentFailureEmail(ctx, paymentOrder); err != nil {
		s.logger.Error("Failed to send payment failure email", "error", err, "reference_id", referenceID)
	}
}

// sendPaymentSuccessEmail sends success notification email to user
func (s *paymentService) sendPaymentSuccessEmail(ctx context.Context, paymentOrder *db.PaymentsOrder) error {
	if s.mailer == nil {
		s.logger.Warn("Mailer not configured, skipping success email")
		return nil
	}

	if s.config.SendgridPaymentSuccessTemplateID == "" {
		s.logger.Warn("Payment success template ID not configured, skipping email")
		return nil
	}

	// Get product and store details for email
	product, err := s.store.GetProduct(ctx, s.uuidToString(paymentOrder.ProductID))
	productName := product.Name
	price := "Rp " + s.numericToString(paymentOrder.Amount)
	downloadURL := ""
	creatorName := paymentOrder.CreatorID             // Use creator ID from payment data as fallback
	thankyouMessage := "Thank you for your purchase!" // fallback if no thank you message set on store

	if err == nil && product != nil {
		productName = product.Name

		// Check if product has downloadable content (for content type products)
		if paymentOrder.ProductType == "content" {
			downloadURL = s.config.ViewerBaseURL + "/?order_id=" + s.uuidToString(paymentOrder.ID)
		}

		// Get store details for creator name and thank you message
		store, storeErr := s.store.GetStoreByID(ctx, s.uuidToString(product.StoreID))
		if storeErr == nil && store != nil {
			creatorName = store.Name
			if store.ThankyouMessage.Valid && store.ThankyouMessage.String != "" {
				thankyouMessage = store.ThankyouMessage.String
			}
		}
	}

	// Prepare template data
	templateData := mailer.TemplateData{
		// New template variables for SendGrid HTML
		"orderID":         s.uuidToString(paymentOrder.ID),
		"productName":     productName,
		"thankyouMessage": thankyouMessage,
		"creatorName":     creatorName,
		"price":           price,
		"downloadURL":     downloadURL,
	}

	s.logger.Info("Payment success email template data", "template_data", templateData)

	// Send email
	err = s.mailer.Send(ctx, paymentOrder.UserEmail, s.config.SendgridPaymentSuccessTemplateID, templateData)
	if err != nil {
		return fmt.Errorf("failed to send success email: %w", err)
	}

	s.logger.Info("Payment success email sent", "user_email", paymentOrder.UserEmail)
	// implement change payment status to completed if email already sent
	err = s.repo.UpdatePaymentOrderStatus(ctx, s.uuidToString(paymentOrder.ID), string(db.PaymentStatusCompleted))
	if err != nil {
		s.logger.Error("Failed to update payment order status", "error", err)
		return fmt.Errorf("failed to update payment order status: %w", err)
	}
	return nil
}

// sendPaymentFailureEmail sends failure notification email to user
func (s *paymentService) sendPaymentFailureEmail(ctx context.Context, paymentOrder *db.PaymentsOrder) error {
	if s.mailer == nil {
		s.logger.Warn("Mailer not configured, skipping failure email")
		return nil
	}

	if s.config.SendgridPaymentFailureTemplateID == "" {
		s.logger.Warn("Payment failure template ID not configured, skipping email")
		return nil
	}

	// Get product details for email
	product, err := s.store.GetProduct(ctx, s.uuidToString(paymentOrder.ProductID))
	productName := "Digital Content"
	creatorName := "Content Creator"
	if err == nil && product != nil {
		productName = product.Name
		store, storeErr := s.store.GetStoreByID(ctx, s.uuidToString(product.StoreID))
		if storeErr == nil && store != nil {
			creatorName = store.Name
		}
	}

	templateData := mailer.TemplateData{
		"creatorName": creatorName,
		"orderID":     s.uuidToString(paymentOrder.ID),
		"price":       s.numericToString(paymentOrder.Amount),
		"productName": productName,
	}

	// Send email
	err = s.mailer.Send(ctx, paymentOrder.UserEmail, s.config.SendgridPaymentFailureTemplateID, templateData)
	if err != nil {
		return fmt.Errorf("failed to send failure email: %w", err)
	}

	s.logger.Info("Payment failure email sent", "user_email", paymentOrder.UserEmail)
	return nil
}

// numericToString converts pgtype.Numeric to string
func (s *paymentService) numericToString(n pgtype.Numeric) string {
	if !n.Valid {
		return "0"
	}

	// pgtype.Numeric stores values as: value = Int * 10^Exp
	// We need to apply the exponent scaling to get the correct value
	value := n.Int.Int64()

	// Apply the exponent scaling
	if n.Exp < 0 {
		// Negative exponent means divide by 10^(-Exp)
		for i := int32(0); i < -n.Exp; i++ {
			value /= 10
		}
	} else if n.Exp > 0 {
		// Positive exponent means multiply by 10^Exp
		for i := int32(0); i < n.Exp; i++ {
			value *= 10
		}
	}

	return fmt.Sprintf("%d", value)
}

// numericToInt converts pgtype.Numeric to int
// This properly handles the decimal scaling in pgtype.Numeric
func (s *paymentService) numericToInt(n pgtype.Numeric) int {
	if !n.Valid {
		return 0
	}

	// pgtype.Numeric stores values as: value = Int * 10^Exp
	// For example: 10.00 is stored as Int=1000, Exp=-2
	// So the actual value is 1000 * 10^(-2) = 10
	value := n.Int.Int64()

	// Apply the exponent scaling
	if n.Exp < 0 {
		// Negative exponent means divide by 10^(-Exp)
		for i := int32(0); i < -n.Exp; i++ {
			value /= 10
		}
	} else if n.Exp > 0 {
		// Positive exponent means multiply by 10^Exp
		for i := int32(0); i < n.Exp; i++ {
			value *= 10
		}
	}

	s.logger.Debug("Converted numeric to int",
		"raw_int", n.Int.Int64(),
		"exp", n.Exp,
		"final_value", value)

	return int(value)
}

// timestampToString converts pgtype.Timestamptz to formatted string
func (s *paymentService) timestampToString(t pgtype.Timestamptz) string {
	if !t.Valid {
		return time.Now().Format("January 2, 2006")
	}
	return t.Time.Format("January 2, 2006")
}

// validatePaymentAmount validates that the amount in callback matches the expected amount in database
func (s *paymentService) validatePaymentAmount(ctx context.Context, req *PaymentCallbackRequest) error {
	// Get the payment order from database
	paymentOrder, err := s.repo.GetPaymentOrderByID(ctx, req.ReferenceID)
	if err != nil {
		return fmt.Errorf("failed to get payment order: %w", err)
	}

	// Extract amount from Flip callback data
	callbackAmount := req.FlipData.Amount

	// Get expected amount from database (convert from pgtype.Numeric)
	expectedAmount := s.numericToInt(paymentOrder.Amount)

	// Compare amounts
	if callbackAmount != expectedAmount {
		s.logger.Warn("Payment amount mismatch",
			"reference_id", req.ReferenceID,
			"expected_amount", expectedAmount,
			"callback_amount", callbackAmount,
			"status", req.Status)
		return fmt.Errorf("amount mismatch: expected %d, got %d", expectedAmount, callbackAmount)
	}

	s.logger.Info("Payment amount validation successful",
		"reference_id", req.ReferenceID,
		"amount", expectedAmount,
		"status", req.Status)

	return nil
}

// trimDescription trims the description to 255 characters including ellipsis if needed
func (s *paymentService) trimDescription(description string) string {
	if len(description) <= 255 {
		return description
	}

	// Trim to 252 characters and add ellipsis to make total 255
	return description[:252] + "..."
}
