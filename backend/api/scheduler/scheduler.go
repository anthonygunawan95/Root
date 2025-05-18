package scheduler

import (
	"context"
	"log"

	"github.com/RootCreatorID/monorepo/backend/api/qna"
	"github.com/robfig/cron/v3"
)

type Jobs struct {
	Cron *cron.Cron
	QnA  *qna.QnA
	// Add other services if needed (e.g. analytics, email, etc.)
}

func New(ctx context.Context, qnaSvc *qna.QnA) *Jobs {
	c := cron.New()

	j := &Jobs{
		Cron: c,
		QnA:  qnaSvc,
	}

	j.registerJobs(ctx)
	c.Start()

	return j
}

func (j *Jobs) registerJobs(ctx context.Context) {
    // QnA Expiry Job - runs hourly
    _, err := j.Cron.AddFunc("@hourly", func() {
        log.Println("[cron] Running QnA expiration job")
        if err := j.QnA.ExpireOldQuestions(ctx); err != nil {
            log.Printf("[cron] Error expiring questions: %v", err)
        }
    })

    if err != nil {
        log.Fatalf("failed to add QnA expiry cron job: %v", err)
    }

    // Add other cron jobs here
}