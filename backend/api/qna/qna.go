package qna

import (
	"context"
	"log/slog"
	"strings"
	"time"

	"github.com/RootCreatorID/monorepo/backend/api/mailer"
	"github.com/RootCreatorID/monorepo/backend/db"
	"github.com/RootCreatorID/monorepo/backend/db/dbtype"
	"github.com/jackc/pgx/v5/pgtype"
)

const (
	SendgridNewQuestionTemplateID            = "d-bcb3a448658c4d82ab83017bfdfc57a5"
	SendgridNewAnswerTemplateID              = "d-29bc591f3f90447a933b86455fdf42db"
	SendgridUserNewQuestionTemplateID        = "d-6005e84caaa54eb19f2a33f048f2612c"
	SendgridUserQuestionRejectedTemplateID   = "d-481f070b0ac04aea851649e5df622b56"
	SendgridUserQuestionExpiredTemplateID    = "d-66a30816dec34d95b015e5eae49d2b84"
	SendgridCreatorQuestionExpiredTemplateID = "d-c7710762d0b2479588de04603c5c7973"
	QuestionLink                             = "https://dashboard.rootnow.online/questions"
)

type QnA struct {
	db       DB
	sendgrid *mailer.Sendgrid
	logger   *slog.Logger
}

type QuestionStatus string

const (
	QuestionStatusPending  QuestionStatus = "PENDING"
	QuestionStatusAnswered QuestionStatus = "ANSWERED"
	QuestionStatusExpired  QuestionStatus = "EXPIRED"
	QuestionStatusRejected QuestionStatus = "REJECTED"
)

type DB interface {
	db.TxCreator[DB]

	GetQuestions(ctx context.Context, creatorID string) ([]db.GetQuestionsRow, error)
	GetQuestion(ctx context.Context, params db.GetQuestionParams) (db.QnaQuestion, error)
	GetQuestionsByStatus(ctx context.Context, status string) ([]db.QnaQuestion, error)
	CreateQuestion(ctx context.Context, params db.CreateQuestionParams) (db.QnaQuestion, error)
	RejectQuestion(ctx context.Context, params db.RejectQuestionParams) (db.QnaQuestion, error)
	UpdateQuestionStatus(ctx context.Context, params db.UpdateQuestionStatusParams) (db.QnaQuestion, error)
	UpdateQuestionPublicity(ctx context.Context, params db.UpdateQuestionPublicityParams) error
	CreateAnswer(ctx context.Context, params db.CreateAnswerParams) (db.QnaAnswer, error)
	GetProduct(ctx context.Context, id dbtype.UUID) (db.StoreProduct, error)
	GetStoreByID(ctx context.Context, id dbtype.UUID) (db.StoreStore, error)
	GetOAuthUser(ctx context.Context, id string) (db.OauthUser, error)
}

// Get creator questions
func (q *QnA) GetCreatorQuestions(ctx context.Context, creatorID string) ([]db.GetQuestionsRow, error) {
	logger := q.logger.With("creator_id", creatorID)

	defer logger.Info("get creator questions")

	return q.db.GetQuestions(ctx, creatorID)
}

// Create question
func (q *QnA) CreateQuestion(ctx context.Context, userEmail string, productID string, questionText string, isPublic bool, paymentOrderID *string) (*db.QnaQuestion, error) {
	logger := q.logger.With("user_email", userEmail, "product_id", productID, "question_text", questionText, "is_public", isPublic)

	defer logger.Info("create question")

	// get product
	product, err := q.db.GetProduct(ctx, dbtype.New(productID).UUID())
	if err != nil {
		*logger = *logger.With("error", err)
		return nil, err
	}

	// get creator id from store
	store, err := q.db.GetStoreByID(ctx, product.StoreID)
	if err != nil {
		*logger = *logger.With("error", err)
		return nil, err
	}

	var poUUID pgtype.UUID
	if paymentOrderID != nil && strings.TrimSpace(*paymentOrderID) != "" {
		poUUID = dbtype.New(strings.TrimSpace(*paymentOrderID)).UUID()
	} else {
		poUUID = pgtype.UUID{Valid: false}
	}

	// enter question entry into db
	question, err := q.db.CreateQuestion(ctx, db.CreateQuestionParams{
		CreatorID:      store.CreatorID,
		UserEmail:      userEmail,
		Status:         string(QuestionStatusPending),
		ProductID:      dbtype.New(productID).UUID(),
		QuestionText:   questionText,
		IsPublic:       isPublic,
		PaymentOrderID: poUUID,
	})
	if err != nil {
		*logger = *logger.With("error", err)
		return nil, err
	}

	// get creator name
	creator, err := q.db.GetOAuthUser(ctx, store.CreatorID)
	if err != nil {
		*logger = *logger.With("error", err)
		return nil, err
	}

	// send notification email to creator
	err = q.sendgrid.Send(ctx, creator.Email, SendgridNewQuestionTemplateID, mailer.TemplateData{
		"question":  questionText,
		"product":   product.Name,
		"creator":   creator.FullName,
		"userEmail": userEmail,
		"link":      QuestionLink,
	})
	if err != nil {
		*logger = *logger.With("error", err)
		return nil, err
	}

	// send notification email to user
	err = q.sendgrid.Send(ctx, userEmail, SendgridUserNewQuestionTemplateID, mailer.TemplateData{
		"question":        questionText,
		"creator":         creator.FullName,
		"userEmail":       userEmail,
		"thankyouMessage": store.ThankyouMessage.String,
	})
	if err != nil {
		*logger = *logger.With("error", err)
		return nil, err
	}

	return &question, nil
}

// Reject question
func (q *QnA) RejectQuestion(ctx context.Context, questionID string, creatorID string, reasonRejected string) (*db.QnaQuestion, error) {
	logger := q.logger.With("questionID", questionID, "creatorID", creatorID, "reasonRejected", reasonRejected)

	defer logger.Info("reject question")

	// update question status to rejected
	question, err := q.db.RejectQuestion(ctx, db.RejectQuestionParams{
		ID:             dbtype.New(questionID).UUID(),
		Status:         string(QuestionStatusRejected),
		ReasonRejected: dbtype.New(reasonRejected).Text(),
		CreatorID:      creatorID,
	})
	if err != nil {
		*logger = *logger.With("error", err)
		return nil, err
	}

	// get creator name
	creator, err := q.db.GetOAuthUser(ctx, creatorID)
	if err != nil {
		*logger = *logger.With("error", err)
		return nil, err
	}

	// send notification email to user
	err = q.sendgrid.Send(ctx, question.UserEmail, SendgridUserQuestionRejectedTemplateID, mailer.TemplateData{
		"question":       question.QuestionText,
		"creator":        creator.FullName,
		"userEmail":      question.UserEmail,
		"reasonRejected": reasonRejected,
	})
	if err != nil {
		*logger = *logger.With("error", err)
		return nil, err
	}

	return &question, nil
}

// Update question public status
func (q *QnA) UpdateQuestionPublicity(ctx context.Context, questionID string, creatorID string, isPublic bool) (bool, error) {
	logger := q.logger.With("questionID", questionID, "isPublic", isPublic, "creatorID", creatorID)

	defer logger.Info("update question publicity")

	// update question publicity
	err := q.db.UpdateQuestionPublicity(ctx, db.UpdateQuestionPublicityParams{
		ID:        dbtype.New(questionID).UUID(),
		IsPublic:  isPublic,
		CreatorID: creatorID,
	})
	if err != nil {
		*logger = *logger.With("error", err)
		return false, err
	}

	return true, nil
}

// Create answer
func (q *QnA) CreateAnswer(ctx context.Context, creatorID string, questionID string, answerText string) (*db.QnaAnswer, error) {
	logger := q.logger.With("creator_id", creatorID, "question_id", questionID)

	defer logger.Info("create answer")

	// create answer entry into db
	answer, err := q.db.CreateAnswer(ctx, db.CreateAnswerParams{
		QuestionID: dbtype.New(questionID).UUID(),
		AnswerText: answerText,
		CreatorID:  creatorID,
	})
	if err != nil {
		*logger = *logger.With("error", err)
		return nil, err
	}

	// update question status to answered
	question, err := q.db.UpdateQuestionStatus(ctx, db.UpdateQuestionStatusParams{
		ID:        dbtype.New(questionID).UUID(),
		Status:    string(QuestionStatusAnswered),
		CreatorID: creatorID,
	})
	if err != nil {
		*logger = *logger.With("error", err)
		return nil, err
	}

	// get creator name
	creator, err := q.db.GetOAuthUser(ctx, creatorID)
	if err != nil {
		*logger = *logger.With("error", err)
		return nil, err
	}

	// send notification email to user
	err = q.sendgrid.Send(ctx, question.UserEmail, SendgridNewAnswerTemplateID, mailer.TemplateData{
		"answer":    answerText,
		"creator":   creator.FullName,
		"userEmail": question.UserEmail,
		"question":  question.QuestionText,
	})
	if err != nil {
		*logger = *logger.With("error", err)
		return nil, err
	}

	return &answer, nil
}

func (q *QnA) ExpireOldQuestions(ctx context.Context) error {
	q.logger.Info("checking for expired questions")

	// fetch all PENDING questions
	questions, err := q.db.GetQuestionsByStatus(ctx, string(QuestionStatusPending))
	if err != nil {
		return err
	}

	// Use UTC to ensure consistent timezone comparison
	now := time.Now().UTC()
	for _, question := range questions {
		if !question.CreatedAt.Valid {
			q.logger.Warn("invalid timestamp for question", "questionID", question.ID)
			continue
		}

		// PostgreSQL timestamps are in UTC, convert comparison time to UTC as well
		createdAt := question.CreatedAt.Time.UTC()
		if now.Sub(createdAt) > 48*time.Hour {
			_, err := q.db.UpdateQuestionStatus(ctx, db.UpdateQuestionStatusParams{
				ID:        question.ID,
				Status:    string(QuestionStatusExpired),
				CreatorID: question.CreatorID,
			})
			if err != nil {
				q.logger.Error("failed to expire question", "questionID", question.ID, "error", err)
			} else {
				q.logger.Info("expired question",
					"questionID", question.ID,
					"createdAt", createdAt,
					"age", now.Sub(createdAt).Hours(),
				)

				// get creator name
				creator, err := q.db.GetOAuthUser(ctx, question.CreatorID)
				if err != nil {
					q.logger.Error("failed to get creator", "creatorID", question.CreatorID, "error", err)
				}

				// send notification email to user
				err = q.sendgrid.Send(ctx, question.UserEmail, SendgridUserQuestionExpiredTemplateID, mailer.TemplateData{
					"question":  question.QuestionText,
					"creator":   creator.FullName,
					"userEmail": question.UserEmail,
				})
				if err != nil {
					q.logger.Error("failed to send email", "error", err)
				}

				// send notification email to creator
				err = q.sendgrid.Send(ctx, creator.Email, SendgridCreatorQuestionExpiredTemplateID, mailer.TemplateData{
					"question":  question.QuestionText,
					"creator":   creator.FullName,
					"userEmail": question.UserEmail,
				})
				if err != nil {
					q.logger.Error("failed to send email", "error", err)
				}
			}
		}
	}
	return nil
}

func New(db DB, sendgrid *mailer.Sendgrid, logger *slog.Logger) *QnA {
	return &QnA{
		db:       db,
		sendgrid: sendgrid,
		logger:   logger,
	}
}
