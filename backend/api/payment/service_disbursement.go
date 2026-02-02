package payment

import (
	"context"
	"encoding/json"
	"fmt"
	"os"
	"strings"

	"github.com/RootCreatorID/monorepo/backend/db"
)

// StartDisbursement is called by the handler after OTP success (withdrawal already set to PROCESSED)
func (s *paymentService) StartDisbursement(ctx context.Context, req *StartDisbursementRequest) (*StartDisbursementResponse, error) {
	// 1) Load withdrawal
	w, err := s.repo.GetWithdrawal(ctx, req.WithdrawalID)
	if err != nil {
		return nil, fmt.Errorf("load withdrawal: %w", err)
	}
	if string(w.Status) != WithdrawalStatusProcessed && string(w.Status) != WithdrawalStatusPending {
		// typically we expect PROCESSED here (after OTP verify); allow PENDING if you trigger immediately
		s.logger.Warn("StartDisbursement called on unexpected status", "status", w.Status)
	}

	// 2) Load bank account
	ba, err := s.repo.GetBankAccount(ctx, s.uuidToString(w.BankAccountID))
	if err != nil {
		return nil, fmt.Errorf("load bank account: %w", err)
	}

	// 3) Build Flip request
	amount := s.numericToInt(w.Amount)
	flipReq := &FlipDisbursementRequest{
		AccountNumber:    ba.AccountNumber,
		BankCode:         ba.BankCode,
		Amount:           amount,
		Remark:           req.Remark,
		RecipientCity:    req.RecipientCity,
		BeneficiaryEmail: req.BeneficiaryEmail,
		IdempotencyKey:   req.WithdrawalID, // ✅ use withdrawal id for idempotency
	}

	// 4) Call Flip
	out, err := s.repo.CreateFlipDisbursement(ctx, flipReq)
	if err != nil {
		return nil, err
	}

	s.logger.Info("Flip disbursement created",
		"withdrawal_id", req.WithdrawalID,
		"flip_id", out.ID,
		"status", out.Status,
		"bank_code", out.BankCode,
		"account_number", out.AccountNumber)

	// NOTE: Do not change DB here; we wait for Flip callback to mark DONE/CANCELLED.
	return &StartDisbursementResponse{FlipID: out.ID, Status: out.Status}, nil
}

// ProcessDisbursementCallback handles disbursement status updates from Flip gateway
func (s *paymentService) ProcessDisbursementCallback(ctx context.Context, req *DisbursementCallbackRequest) error {
	// Validate token
	givenToken := req.Token
	expected := strings.TrimSpace(os.Getenv("FLIP_TEST_TOKEN"))
	if expected == "" {
		expected = strings.TrimSpace(os.Getenv("FLIP_TOKEN"))
	}
	if givenToken != expected {
		s.logger.Warn("Invalid payment callback token")
		return fmt.Errorf("invalid callback token")
	}

	// IdempotencyKey is our withdrawal ID (we sent it that way)
	withdrawalID := strings.TrimSpace(req.IdempotencyKey)
	if withdrawalID == "" {
		return fmt.Errorf("missing idempotency_key/withdrawal_id in callback")
	}

	// Marshal Flip callback data to JSON for storage
	flipCallbackJSON, err := json.Marshal(req.FlipData)
	if err != nil {
		s.logger.Error("Failed to marshal Flip disbursement callback data", "error", err)
		flipCallbackJSON = []byte("{}") // Use empty JSON object if marshaling fails
	}

	bank := ""
	if req.FlipData.SenderBank != nil {
		bank = *req.FlipData.SenderBank
	}

	// Log the callback processing
	s.logger.Info("Processing disbursement callback",
		"withdrawal_id", withdrawalID,
		"reason", req.FlipData.Reason,
		"flip_id", req.FlipData.ID,
		"idempotency_key", req.IdempotencyKey,
		"status", req.Status,
		"amount", req.FlipData.Amount,
		"account_number", req.FlipData.AccountNumber,
		"bank_code", req.FlipData.BankCode,
		"reason", req.FlipData.Reason,
		"sender_bank", bank,
	)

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
		s.logger.Info("Disbursement still pending", "withdrawal_id", withdrawalID, "status", req.Status)
	}

	// 🔹 Store disbursement callback data in database
	if err := s.repo.UpdateWithdrawalRawCallback(ctx, withdrawalID, flipCallbackJSON); err != nil {
		s.logger.Error("Failed to update withdrawal raw callback",
			"withdrawal_id", withdrawalID,
			"error", err)
		return err // let HTTP layer return 5xx so Flip can retry
	}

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
	// IdempotencyKey is our withdrawal ID (we sent it that way)
	withdrawalID := strings.TrimSpace(req.IdempotencyKey)
	if withdrawalID == "" {
		return
	}
	if err := s.repo.UpdateWithdrawalStatus(ctx, withdrawalID, WithdrawalStatusDone, nil); err != nil {
		return
	}
	s.logger.Info("Withdrawal marked DONE", "withdrawal_id", withdrawalID)

	// TODO: Trigger any post-disbursement workflows

	withdrawal, err := s.repo.GetWithdrawal(ctx, withdrawalID)
	if err != nil {
		return
	}

	userID := withdrawal.UserID.String

	// create balance history order
	_, err = s.repo.CreateBalanceHistory(ctx, db.CreateBalanceHistoryParams{
		UserID:          userID,
		Amount:          req.FlipData.Amount,
		Type:            BalanceHistoryTypeDebit,
		TransactionType: BalanceHistoryTransactionTypeWithdrawal,
		ReferenceID:     withdrawalID,
	})
	if err != nil {
		s.logger.Error("Failed to create balance history order", "error", err, "reference_id", withdrawalID)
		return
	}

	//get user balance
	currentBalance, err := s.repo.GetUserBalance(ctx, userID)
	if err != nil {
		s.logger.Error("Failed to get user balance", "error", err, "reference_id", withdrawalID)
		return
	}

	_, err = s.repo.UpsertUserBalance(ctx, db.UpsertUserBalanceParams{
		UserID:         userID,
		Amount:         currentBalance.Amount - req.FlipData.Amount,
		IsWithdrawable: true,
	})
	if err != nil {
		s.logger.Error("Failed to update user balance", "error", err, "reference_id", withdrawalID)
		return
	}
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
	withdrawalID := strings.TrimSpace(req.IdempotencyKey)
	if withdrawalID == "" {
		return
	}
	if err := s.repo.UpdateWithdrawalStatus(ctx, withdrawalID, WithdrawalStatusCancelled, &req.FlipData.Reason); err != nil {
		return
	}

	s.logger.Warn("Withdrawal marked CANCELLED", "withdrawal_id", withdrawalID, "reason", req.FlipData.Reason)

	// TODO: Handle refund/retry logic if needed
}
