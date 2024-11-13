package root_google

import (
	"context"
	"log"
	"log/slog"

	"github.com/darrenmuliawan/setia-monorepo/backend/db"
	"golang.org/x/oauth2/google"
	"google.golang.org/api/calendar/v3"
	"google.golang.org/api/option"
)

type Client struct {
	db              DB
	projectID       string
	credKey         string
	CalendarService CalendarService
	logger          *slog.Logger
}

type CalendarService *calendar.Service

type DB interface {
	db.TxCreator[DB]
}

// Create Google Meet meeting
func (c *Client) CreateMeeting(ctx context.Context, creatorEmail string, userEmail string) (string, error) {
	return "google.com", nil
	// event := &calendar.Event{
	// 	Summary: "Meeting",
	// 	Start: &calendar.EventDateTime{
	// 		DateTime: time.Now().Add(time.Minute * 5).Format(time.RFC3339),
	// 		TimeZone: "Asia/Jakarta",
	// 	},
	// 	End: &calendar.EventDateTime{
	// 		DateTime: time.Now().Add(time.Hour).Format(time.RFC3339),
	// 		TimeZone: "Asia/Jakarta",
	// 	},
	// 	ConferenceData: &calendar.ConferenceData{
	// 		CreateRequest: &calendar.CreateConferenceRequest{
	// 			RequestId: fmt.Sprintf("meet-%d", time.Now().UnixNano()),
	// 			ConferenceSolutionKey: &calendar.ConferenceSolutionKey{
	// 				Type: "hangoutsMeet",
	// 			},
	// 		},
	// 	},
	// }

	// // Create initial event
	// createdEvent, err := c.CalendarService.Events.Insert("primary", event).
	// 	ConferenceDataVersion(1).
	// 	Do()
	// if err != nil {
	// 	return "", fmt.Errorf("failed to create event: %v", err)
	// }

	// meetLink := c.GetMeetLink(createdEvent)
	// if meetLink == "" {
	// 	return "", fmt.Errorf("no meet link generated")
	// }

	// return meetLink, nil
}

func (c *Client) GetMeetLink(event *calendar.Event) string {
	if event.ConferenceData != nil &&
		len(event.ConferenceData.EntryPoints) > 0 {
		for _, ep := range event.ConferenceData.EntryPoints {
			if ep.EntryPointType == "video" {
				return ep.Uri
			}
		}
	}
	return ""
}

func (c *Client) Init(ctx context.Context) error {
	// Get credentials from Secret Manager
	credJSON, err := c.GetSecret(ctx, "latest")
	if err != nil {
		log.Fatalf("Failed to get secret: %v", err)
		return err
	}

	// Create credentials from JSON with all required scopes
	creds, err := google.CredentialsFromJSON(ctx, []byte(credJSON),
		calendar.CalendarEventsScope,
		calendar.CalendarScope, // Add this
		"https://www.googleapis.com/auth/calendar",
		"https://www.googleapis.com/auth/calendar.events",
		"https://www.googleapis.com/auth/calendar.events.readonly",
	)
	if err != nil {
		log.Fatalf("Failed to create credentials: %v", err)
		return err
	}

	// Create calendar service
	calendarService, err := calendar.NewService(ctx,
		option.WithCredentials(creds))
	if err != nil {
		log.Fatalf("Failed to create calendar service: %v", err)
		return err
	}
	c.CalendarService = calendarService

	// Optional: Add a check to verify permissions
	calendar, err := c.CalendarService.Calendars.Get("primary").Do()
	if err != nil {
		log.Printf("Warning - calendar access check failed: %v", err)
	} else {
		log.Printf("Calendar access verified: %s", calendar.Summary)
	}

	return nil
}

func New(db DB, projectID string, credKey string, logger *slog.Logger) *Client {
	return &Client{
		db:        db,
		projectID: projectID,
		credKey:   credKey,
		logger:    logger,
	}
}
