package main

import (
	"context"
	"flag"
	"log"
	"log/slog"
	"os"
	"strconv"
	"time"

	"github.com/RootCreatorID/monorepo/backend/api/analytics"
	"github.com/RootCreatorID/monorepo/backend/api/mixpanel"
	"github.com/RootCreatorID/monorepo/backend/db"
	"github.com/jackc/pgx/v5/pgxpool"
)

var (
	// hasura.
	HasuraURL   string
	JWTSecret   string
	PostgresURL string

	// port.
	Port int

	// mixpanel
	MixpanelProjectID string
	MixpanelSecret    string
	MixpanelUsername  string
)

func init() {
	// hasura.
	flag.StringVar(&PostgresURL, "postgres-url", "postgres://postgres:postgres@localhost:5433/postgres", "the database we store our users in.")

	// mixpanel
	flag.StringVar(&MixpanelProjectID, "mixpanel-project-id", "your-mixpanel-project-id", "Mixpanel project ID")
	flag.StringVar(&MixpanelSecret, "mixpanel-secret", "your-mixpanel-secret", "Mixpanel secret")
	flag.StringVar(&MixpanelUsername, "mixpanel-username", "your-mixpanel-username", "Mixpanel username")

	// port.
	flag.IntVar(&Port, "port", 9999, "")

	flag.Parse()

	log.SetFlags(0)
	log.SetPrefix("api: ")

	port := os.Getenv("PORT")

	if port != "" {
		var err error

		Port, err = strconv.Atoi(port)
		if err != nil {
			log.Fatal(err)
		}
	}
}

func main() {
	// log timestamp
	runTimestamp := time.Now()
	timestamp := runTimestamp.Format(time.RFC3339Nano)
	slog.Info("timestamp", "timestamp", timestamp)

	ctx := context.Background()

	// hasura
	HasuraURL = os.Getenv("HASURA_URL")
	if HasuraURL == "" {
		HasuraURL = "http://localhost:8080/v1/graphql"
	}

	PostgresURL = os.Getenv("POSTGRES_URL")
	if PostgresURL == "" {
		PostgresURL = "postgres://postgres:postgres@localhost:5433/postgres"
	}

	JWTSecret = os.Getenv("JWT_SECRET")
	if JWTSecret == "" {
		JWTSecret = "0f987876650b4a085e64594fae9219e7781b17506bec02489ad061fba8cb22db"
	}

	// mixpanel
	MixpanelProjectID = os.Getenv("MIXPANEL_PROJECT_ID")
	if MixpanelProjectID == "" {
		MixpanelProjectID = "your-mixpanel-project-id"
	}

	MixpanelSecret = os.Getenv("MIXPANEL_SECRET")
	if MixpanelSecret == "" {
		MixpanelSecret = "your-mixpanel-secret"
	}

	MixpanelUsername = os.Getenv("MIXPANEL_USERNAME")
	if MixpanelUsername == "" {
		MixpanelUsername = "your-mixpanel-username"
	}

	pool, err := pgxpool.New(ctx, PostgresURL)
	if err != nil {
		log.Fatal("FAILED TO CREATE PGX POOL: ", err)
	}

	// create a new logger.
	sh := slog.NewJSONHandler(os.Stderr, &slog.HandlerOptions{})
	sl := slog.New(sh)

	// analytics
	a := analytics.New(db.NewPGX[analytics.DB](pool), sl)

	// init mixpanel
	mp := mixpanel.New(MixpanelProjectID, MixpanelSecret, MixpanelUsername)
	err = mp.Auth(ctx)
	if err != nil {
		panic(err)
	}

	// Get the last run timestamp
	lastJob, err := a.GetLastMixpanelExportJob(ctx)
	if err != nil {
		panic(err)
	}

	// Calculate the date range for the query
	now := time.Now()
	fromDate := lastJob.Timestamp.Time.Format("2006-01-02")
	toDate := now.Format("2006-01-02")

	// If it's midnight (00:00), we want to query the previous day
	if now.Hour() == 0 && now.Minute() == 0 {
		fromDate = now.AddDate(0, 0, -1).Format("2006-01-02")
		toDate = fromDate
	}

	// export "Page View" data
	pageViewEvents, err := mp.ExportPageViewData(ctx, fromDate, toDate)
	if err != nil {
		log.Fatal("FAILED TO EXPORT MIXPANEL EVENTS: ", err)
	}

	// filter out events based on the timestamp
	filteredPageViewEvents := []mixpanel.MixpanelPageViewEvent{}
	for _, event := range pageViewEvents {
		if int64(event.Properties.Time/1000) > lastJob.Timestamp.Time.Unix() {
			filteredPageViewEvents = append(filteredPageViewEvents, event)
		}
	}

	// save "Page View" events to database
	err = a.SaveMixpanelPageViewEvents(ctx, filteredPageViewEvents)
	if err != nil {
		log.Fatal("FAILED TO SAVE MIXPANEL EVENTS: ", err)
	}

	// export "Product View" data
	productViewEvents, err := mp.ExportProductViewData(ctx, fromDate, toDate)
	if err != nil {
		log.Fatal("FAILED TO EXPORT MIXPANEL EVENTS: ", err)
	}

	// filter out events based on the timestamp
	filteredProductViewEvents := []mixpanel.MixpanelProductViewEvent{}
	for _, event := range productViewEvents {
		if int64(event.Properties.Time/1000) > lastJob.Timestamp.Time.Unix() {
			filteredProductViewEvents = append(filteredProductViewEvents, event)
		}
	}

	// save "Product View" events to database
	err = a.SaveMixpanelProductViewEvents(ctx, filteredProductViewEvents)
	if err != nil {
		log.Fatal("FAILED TO SAVE MIXPANEL EVENTS: ", err)
	}

	// export "Product Click" data
	productClickEvents, err := mp.ExportProductClickData(ctx, fromDate, toDate)
	if err != nil {
		log.Fatal("FAILED TO EXPORT MIXPANEL EVENTS: ", err)
	}

	// filter out events based on the timestamp
	filteredProductClickEvents := []mixpanel.MixpanelProductClickEvent{}
	for _, event := range productClickEvents {
		if int64(event.Properties.Time/1000) > lastJob.Timestamp.Time.Unix() {
			filteredProductClickEvents = append(filteredProductClickEvents, event)
		}
	}

	// save "Product Click" events to database
	err = a.SaveMixpanelProductClickEvents(ctx, filteredProductClickEvents)
	if err != nil {
		log.Fatal("FAILED TO SAVE MIXPANEL EVENTS: ", err)
	}

	// export "Product Purchase" data
	productPurchaseEvents, err := mp.ExportProductPurchaseData(ctx, fromDate, toDate)
	if err != nil {
		log.Fatal("FAILED TO EXPORT MIXPANEL EVENTS: ", err)
	}

	// filter out events based on the timestamp
	filteredProductPurchaseEvents := []mixpanel.MixpanelProductPurchaseEvent{}
	for _, event := range productPurchaseEvents {
		if int64(event.Properties.Time/1000) > lastJob.Timestamp.Time.Unix() {
			filteredProductPurchaseEvents = append(filteredProductPurchaseEvents, event)
		}
	}

	// save "Product Purchase" events to database
	err = a.SaveMixpanelProductPurchaseEvents(ctx, filteredProductPurchaseEvents)
	if err != nil {
		log.Fatal("FAILED TO SAVE MIXPANEL EVENTS: ", err)
	}

	// Update the last run timestamp
	lastJob, err = a.SaveMixpanelJobRun(ctx, runTimestamp)
	if err != nil {
		log.Fatal("FAILED TO UPDATE MIXPANEL EXPORT JOB: ", err)
	}

	sl.Info("SUCCESSFULLY SAVED MIXPANEL EVENTS",
		"from_date", fromDate,
		"to_date", toDate,
		"last_run", lastJob.Timestamp.Time,
		"current_run", now)
}
