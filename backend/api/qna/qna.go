package qna

import (
	"context"
	"log/slog"

	"github.com/RootCreatorID/monorepo/backend/api/mailer"
	"github.com/RootCreatorID/monorepo/backend/db"
	"github.com/RootCreatorID/monorepo/backend/db/dbtype"
)

const (
	SendgridNewQuestionTemplateID     = "d-bcb3a448658c4d82ab83017bfdfc57a5"
	SendgridNewAnswerTemplateID       = "d-29bc591f3f90447a933b86455fdf42db"
	SendgridUserNewQuestionTemplateID = "d-6005e84caaa54eb19f2a33f048f2612c"
	QuestionLink                      = "https://dashboard.rootnow.online/questions"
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
	CreateQuestion(ctx context.Context, params db.CreateQuestionParams) (db.QnaQuestion, error)
	RejectQuestion(ctx context.Context, params db.RejectQuestionParams) (db.QnaQuestion, error)
	UpdateQuestionStatus(ctx context.Context, params db.UpdateQuestionStatusParams) (db.QnaQuestion, error)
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
func (q *QnA) CreateQuestion(ctx context.Context, userEmail string, productID string, questionText string, isPublic bool) (*db.QnaQuestion, error) {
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

	// enter question entry into db
	question, err := q.db.CreateQuestion(ctx, db.CreateQuestionParams{
		CreatorID:    store.CreatorID,
		UserEmail:    userEmail,
		Status:       string(QuestionStatusPending),
		ProductID:    dbtype.New(productID).UUID(),
		QuestionText: questionText,
		IsPublic:     isPublic,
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
		"question":  questionText,
		"creator":   creator.FullName,
		"userEmail": userEmail,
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
		ID:           dbtype.New(questionID).UUID(),
		Status:       string(QuestionStatusRejected),
		ReasonRejected: dbtype.New(reasonRejected).Text(),
	})
	if err != nil {
		*logger = *logger.With("error", err)
		return nil, err
	}

	// get creator name
	// creator, err := q.db.GetOAuthUser(ctx, creatorID)
	// if err != nil {
	// 	*logger = *logger.With("error", err)
	// 	return nil, err
	// }


	// todo: create rejected question email template
	// send notification email to user
	// err = q.sendgrid.Send(ctx, question.UserEmail, SendgridUserNewQuestionTemplateID, mailer.TemplateData{
	// 	"question":  question.QuestionText,
	// 	"creator":   creator.FullName,
	// 	"userEmail": question.UserEmail,
	// })
	// if err != nil {
	// 	*logger = *logger.With("error", err)
	// 	return nil, err
	// }

	return &question, nil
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

func New(db DB, sendgrid *mailer.Sendgrid, logger *slog.Logger) *QnA {
	return &QnA{
		db:       db,
		sendgrid: sendgrid,
		logger:   logger,
	}
}
