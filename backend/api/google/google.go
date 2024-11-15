package root_google

import (
	"context"
	"encoding/json"
	"fmt"
	"log"
	"log/slog"
	"net/http"
	"os"
	"time"

	"github.com/darrenmuliawan/setia-monorepo/backend/db"
	"github.com/google/uuid"
	"golang.org/x/oauth2"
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

	// t := time.Now().Format(time.RFC3339)
	// events, err := c.CalendarService.Events.List("primary").ShowDeleted(false).
	// 	SingleEvents(true).TimeMin(t).MaxResults(10).OrderBy("startTime").Do()
	// if err != nil {
	// 	log.Fatalf("Unable to retrieve next ten of the user's events: %v", err)
	// }
	// fmt.Println("Upcoming events:")
	// if len(events.Items) == 0 {
	// 	fmt.Println("No upcoming events found.")
	// } else {
	// 	for _, item := range events.Items {
	// 		date := item.Start.DateTime
	// 		if date == "" {
	// 			date = item.Start.Date
	// 		}
	// 		fmt.Printf("%v (%v)\n", item.Summary, date)
	// 	}
	// }

	return nil
}

// Retrieve a token, saves the token, then returns the generated client.
func getClient(config *oauth2.Config) *http.Client {
	// The file token.json stores the user's access and refresh tokens, and is
	// created automatically when the authorization flow completes for the first
	// time.
	tokFile := "token.json"
	tok, err := tokenFromFile(tokFile)
	if err != nil {
		tok = getTokenFromWeb(config)
		saveToken(tokFile, tok)
	}
	return config.Client(context.Background(), tok)
}

// Request a token from the web, then returns the retrieved token.
func getTokenFromWeb(config *oauth2.Config) *oauth2.Token {
	authURL := config.AuthCodeURL("state-token", oauth2.AccessTypeOffline)
	fmt.Printf("Go to the following link in your browser then type the "+
		"authorization code: \n%v\n", authURL)

	var authCode string
	if _, err := fmt.Scan(&authCode); err != nil {
		log.Fatalf("Unable to read authorization code: %v", err)
	}

	tok, err := config.Exchange(context.TODO(), authCode)
	if err != nil {
		log.Fatalf("Unable to retrieve token from web: %v", err)
	}
	return tok
}

// Retrieves a token from a local file.
func tokenFromFile(file string) (*oauth2.Token, error) {
	f, err := os.Open(file)
	if err != nil {
		return nil, err
	}
	defer f.Close()
	tok := &oauth2.Token{}
	err = json.NewDecoder(f).Decode(tok)
	return tok, err
}

// Saves a token to a file path.
func saveToken(path string, token *oauth2.Token) {
	fmt.Printf("Saving credential file to: %s\n", path)
	f, err := os.OpenFile(path, os.O_RDWR|os.O_CREATE|os.O_TRUNC, 0600)
	if err != nil {
		log.Fatalf("Unable to cache oauth token: %v", err)
	}
	defer f.Close()
	json.NewEncoder(f).Encode(token)
}

func New(db DB, projectID string, credKey string, logger *slog.Logger) *Client {
	return &Client{
		db:        db,
		projectID: projectID,
		credKey:   credKey,
		logger:    logger,
	}
}
