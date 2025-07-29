package scheduler

import (
	"context"
	"log"

	"github.com/RootCreatorID/monorepo/backend/api/calendar"
	"github.com/RootCreatorID/monorepo/backend/api/fundraising"
	"github.com/RootCreatorID/monorepo/backend/api/qna"
	"github.com/robfig/cron/v3"
)

type Jobs struct {
	Cron        *cron.Cron
	QnA         *qna.QnA
	Fundraising *fundraising.Fundraising
	Calendar    *calendar.Calendar
	// Add other services if needed (e.g. analytics, email, etc.)
}

func New(ctx context.Context, qnaSvc *qna.QnA, fundraisingSvc *fundraising.Fundraising, calendarSvc *calendar.Calendar) *Jobs {
	c := cron.New()

	j := &Jobs{
		Cron:        c,
		QnA:         qnaSvc,
		Fundraising: fundraisingSvc,
		Calendar:    calendarSvc,
	}

	j.registerJobs(ctx)
	c.Start()

	return j
}

func (j *Jobs) registerJobs(ctx context.Context) {
	j.addJob("@hourly", "QnA expiration job", func() error {
		return j.QnA.ExpireOldQuestions(ctx)
	})

	j.addJob("@hourly", "Fundraising status update job", func() error {
		return j.Fundraising.UpdateCampaignStatuses(ctx)
	})

	j.addJob("*/15 * * * *", "Calendar stale booking cancelation job", func() error {
		return j.Calendar.CancelStalePendingBookings(ctx)
	})
}

// addJob registers a cron job with logging and error handling
func (j *Jobs) addJob(schedule string, label string, job func() error) {
	_, err := j.Cron.AddFunc(schedule, func() {
		log.Printf("[cron] Running %s", label)
		if err := job(); err != nil {
			log.Printf("[cron] Error in %s: %v", label, err)
		}
	})

	if err != nil {
		log.Fatalf("failed to add cron job (%s): %v", label, err)
	}
}
