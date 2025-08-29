package payment

import (
	"context"
	"encoding/json"
	"fmt"
)

// ProcessDisbursementCallback handles disbursement status updates from Flip gateway
func (s *paymentService) ProcessDisbursementCallback(ctx context.Context, req *DisbursementCallbackRequest) error {
	// Validate callback token
	if !s.validateCallbackToken(req.Token) {
		s.logger.Warn("Invalid disbursement callback token")
		return fmt.Errorf("invalid callback token")
	}

	// Marshal Flip callback data to JSON for storage
	flipCallbackJSON, err := json.Marshal(req.FlipData)
	if err != nil {
		s.logger.Error("Failed to marshal Flip disbursement callback data", "error", err)
		flipCallbackJSON = []byte("{}") // Use empty JSON object if marshaling fails
	}

	// Log the callback processing
	s.logger.Info("Processing disbursement callback",
		"flip_id", req.FlipData.ID,
		"idempotency_key", req.IdempotencyKey,
		"status", req.Status,
		"amount", req.FlipData.Amount,
		"account_number", req.FlipData.AccountNumber,
		"bank_code", req.FlipData.BankCode)

	// Handle different disbursement statuses
	switch req.Status {
	case "DONE":
		s.handleSuccessfulDisbursement(ctx, req)
	case "CANCELLED":
		s.handleFailedDisbursement(ctx, req)
	default:
		s.logger.Info("Disbursement status update",
			"idempotency_key", req.IdempotencyKey,
			"status", req.Status)
	}

	// TODO: Store disbursement callback data in database
	// When we have a disbursements table, we'll store flipCallbackJSON there
	// For now, we just log the successful processing
	s.logger.Info("Disbursement callback processed successfully",
		"idempotency_key", req.IdempotencyKey,
		"status", req.Status,
		"callback_data_size", len(flipCallbackJSON))

	return nil
}

// handleSuccessfulDisbursement processes successful disbursement callbacks
func (s *paymentService) handleSuccessfulDisbursement(ctx context.Context, req *DisbursementCallbackRequest) {
	s.logger.Info("Disbursement completed successfully",
		"flip_id", req.FlipData.ID,
		"idempotency_key", req.IdempotencyKey,
		"amount", req.FlipData.Amount,
		"recipient_name", req.FlipData.RecipientName,
		"account_number", req.FlipData.AccountNumber,
		"bank_code", req.FlipData.BankCode,
		"fee", req.FlipData.Fee,
		"receipt", req.FlipData.Receipt)

	// TODO: Send success notification email to creator
	// TODO: Update disbursement status in database
	// TODO: Trigger any post-disbursement workflows
}

// handleFailedDisbursement processes failed disbursement callbacks
func (s *paymentService) handleFailedDisbursement(ctx context.Context, req *DisbursementCallbackRequest) {
	s.logger.Warn("Disbursement failed",
		"flip_id", req.FlipData.ID,
		"idempotency_key", req.IdempotencyKey,
		"amount", req.FlipData.Amount,
		"reason", req.FlipData.Reason,
		"account_number", req.FlipData.AccountNumber,
		"bank_code", req.FlipData.BankCode)

	// TODO: Send failure notification email to creator
	// TODO: Update disbursement status in database
	// TODO: Handle refund/retry logic if needed
}
