package root_google

import (
	"context"
	"fmt"
	"log"
	"log/slog"
	"time"

	"github.com/darrenmuliawan/setia-monorepo/backend/db"
	"github.com/google/uuid"
	"golang.org/x/oauth2/google"
	"google.golang.org/api/calendar/v3"
	"google.golang.org/api/option"
)

type Client struct {
	db              DB
	projectID       string
	credKey         string
	secret          string
	CalendarService CalendarService
	logger          *slog.Logger
}

type CalendarService *calendar.Service

type DB interface {
	db.TxCreator[DB]
}

func (c *Client) GetAvailableConferenceTypes(ctx context.Context) error {
	calendar, err := c.CalendarService.Calendars.Get("primary").Do()
	if err != nil {
		return fmt.Errorf("failed to get calendar: %v", err)
	}
	log.Printf("Calendar ID: %s", calendar.Id)

	// Try to list conference types
	response, err := c.CalendarService.CalendarList.List().Do()
	if err != nil {
		return fmt.Errorf("failed to list calendars: %v", err)
	}
	for _, cal := range response.Items {
		log.Printf("Calendar: %s, ConferenceProperties: %+v", cal.Summary, cal.ConferenceProperties)
	}
	return nil
}

func (c *Client) CreateMeeting(ctx context.Context, creatorEmail string, userEmail string) (string, error) {
	gcio := false
	attendees := []*calendar.EventAttendee{
		{Email: userEmail},
		{Email: creatorEmail},
	}

	event := &calendar.Event{
		Summary:     "Meeting",
		Description: "Video conference meeting",
		Attendees:   attendees,
		Start: &calendar.EventDateTime{
			DateTime: time.Now().Add(time.Minute * 5).Format(time.RFC3339),
			TimeZone: "Asia/Jakarta",
		},
		End: &calendar.EventDateTime{
			DateTime: time.Now().Add(time.Hour).Format(time.RFC3339),
			TimeZone: "Asia/Jakarta",
		},
		ConferenceData: &calendar.ConferenceData{
			CreateRequest: &calendar.CreateConferenceRequest{
				RequestId: uuid.New().String(),
				ConferenceSolutionKey: &calendar.ConferenceSolutionKey{
					Type: "hangoutsMeet",
				},
			},
		},
		GuestsCanModify:       false,
		GuestsCanInviteOthers: &gcio,
		Reminders: &calendar.EventReminders{
			UseDefault: true,
		},
	}

	createdEvent, err := c.CalendarService.Events.Insert("primary", event).
		SendUpdates("all").
		ConferenceDataVersion(1). // This is important for Meet link generation
		Do()
	if err != nil {
		return "", fmt.Errorf("failed to create event: %w", err)
	}

	// Print full event for debugging
	log.Printf("Created event: %+v", createdEvent)

	if createdEvent.ConferenceData == nil {
		return "", fmt.Errorf("no conference data generated")
	}

	meetLink := c.GetMeetLink(createdEvent)
	if meetLink == "" {
		return "", fmt.Errorf("no meet link found in conference data: %+v", createdEvent.ConferenceData)
	}

	return meetLink, nil
}

func (c *Client) GetMeetLink(event *calendar.Event) string {
	if event == nil || event.ConferenceData == nil {
		return ""
	}

	for _, ep := range event.ConferenceData.EntryPoints {
		if ep.EntryPointType == "video" {
			return ep.Uri
		}
	}
	return ""
}

func (c *Client) Init(ctx context.Context) error {
	credJSON, err := c.GetSecret(ctx, "latest")
	if err != nil {
		return fmt.Errorf("failed to get secret: %w", err)
	}
	// credJSON := c.secret
	// log.Println("Init google client")
	// log.Println("Secret: ", credJSON)

	config, err := google.JWTConfigFromJSON([]byte(credJSON),
		calendar.CalendarEventsScope,
		calendar.CalendarScope,
	)
	if err != nil {
		return fmt.Errorf("failed to create JWT config: %w", err)
	}

	// Set the subject (impersonated user email)
	config.Subject = "darren@rootnow.online"

	// Create calendar service
	calendarService, err := calendar.NewService(ctx,
		option.WithTokenSource(config.TokenSource(ctx)))
	if err != nil {
		log.Fatalf("Failed to create calendar service: %v", err)
		return err
	}
	c.CalendarService = calendarService

	return nil
}

func New(db DB, projectID string, credKey string, secret string, logger *slog.Logger) *Client {
	return &Client{
		db:        db,
		projectID: projectID,
		credKey:   credKey,
		secret:    secret,
		logger:    logger,
	}
}
