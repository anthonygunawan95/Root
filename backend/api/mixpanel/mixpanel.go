package mixpanel

import (
	"context"
	"encoding/json"
	"fmt"
	"io"
	"log"
	"net/http"
	"net/url"
	"strings"
)

type Mixpanel struct {
	projectID string
	secret    string
	username  string
}

type MixpanelEvent struct {
	Event      string                  `json:"event"`
	Properties MixpanelEventProperties `json:"properties"`
}

type MixpanelEventProperties struct {
	Time                   float64     `json:"time"`
	DistinctID             string      `json:"distinct_id"`
	Browser                string      `json:"$browser"`
	BrowserVersion         interface{} `json:"$browser_version"`
	City                   string      `json:"$city"`
	CurrentURL             string      `json:"$current_url"`
	Device                 string      `json:"$device"`
	DeviceID               string      `json:"$device_id"`
	InitialReferrer        string      `json:"$initial_referrer"`
	InitialReferringDomain string      `json:"$initial_referring_domain"`
	InsertID               string      `json:"$insert_id"`
	LibVersion             string      `json:"$lib_version"`
	MPAPIEndpoint          string      `json:"$mp_api_endpoint"`
	MPAPITimestampMS       float64     `json:"$mp_api_timestamp_ms"`
	OS                     string      `json:"$os"`
	Region                 string      `json:"$region"`
	ScreenHeight           int         `json:"$screen_height"`
	ScreenWidth            int         `json:"$screen_width"`
	CreatorSlug            string      `json:"creator_slug"`
	MPCountryCode          string      `json:"mp_country_code"`
	MPLib                  string      `json:"mp_lib"`
	MPProcessingTimeMS     float64     `json:"mp_processing_time_ms"`
	MPSentByLibVersion     string      `json:"mp_sent_by_lib_version"`
}

type MixpanelExportDataProperties struct {
	Time                   int64  `json:"time"`
	DistinctID             string `json:"distinct_id"`
	Browser                string `json:"$browser"`
	BrowserVersion         any    `json:"$browser_version"`
	City                   string `json:"$city"`
	CurrentURL             string `json:"$current_url"`
	Device                 string `json:"$device"`
	DeviceID               string `json:"$device_id"`
	InitialReferrer        string `json:"$initial_referrer"`
	InitialReferringDomain string `json:"$initial_referring_domain"`
	InsertID               string `json:"$insert_id"`
	LibVersion             string `json:"$lib_version"`
	MPAPIEndpoint          string `json:"$mp_api_endpoint"`
	MPAPITimestampMS       int64  `json:"$mp_api_timestamp_ms"`
	OS                     string `json:"$os"`
	Region                 string `json:"$region"`
	ScreenHeight           int    `json:"$screen_height"`
	ScreenWidth            int    `json:"$screen_width"`
	CreatorSlug            string `json:"creator_slug"`
	MPCountryCode          string `json:"mp_country_code"`
	MPLib                  string `json:"mp_lib"`
	MPProcessingTimeMS     int64  `json:"mp_processing_time_ms"`
	MPSentByLibVersion     string `json:"mp_sent_by_lib_version"`
}

func (m *Mixpanel) Auth(ctx context.Context) error {
	url := "https://mixpanel.com/api/app/me"

	req, err := http.NewRequestWithContext(ctx, "GET", url, nil)
	if err != nil {
		return fmt.Errorf("failed to create request: %w", err)
	}

	req.SetBasicAuth(m.username, m.secret)
	req.Header.Add("accept", "application/json")

	res, err := http.DefaultClient.Do(req)
	if err != nil {
		return fmt.Errorf("failed to make request: %w", err)
	}
	defer res.Body.Close()

	if res.StatusCode != http.StatusOK {
		return fmt.Errorf("unexpected status code: %d", res.StatusCode)
	}

	return nil
}

func (m *Mixpanel) GetPageViews(ctx context.Context, creatorID string, from string, to string) (int, error) {
	event := "Page View"
	name := ""

	url := fmt.Sprintf("https://mixpanel.com/api/query/events/properties?type=general&unit=minute&event=%s&project_id=%s&name=%s&from_date=%s&to_date=%s",
		url.QueryEscape(event), m.projectID, url.QueryEscape(name), from, to)
	fmt.Println(url)

	req, err := http.NewRequestWithContext(ctx, "GET", url, nil)
	if err != nil {
		return 0, err
	}

	req.SetBasicAuth(m.username, m.secret)
	req.Header.Add("accept", "application/json")

	res, err := http.DefaultClient.Do(req)
	if err != nil {
		return 0, err
	}

	defer res.Body.Close()
	body, err := io.ReadAll(res.Body)
	if err != nil {
		return 0, err
	}

	fmt.Println(string(body))

	return 0, nil
}

func (m *Mixpanel) ExportData(ctx context.Context, from string, to string, event string) ([]MixpanelEvent, error) {
	// Create a JSON array string for the event parameter
	eventArray := fmt.Sprintf(`["%s"]`, event)

	url := fmt.Sprintf("https://data.mixpanel.com/api/2.0/export?from_date=%s&to_date=%s&project_id=%s&event=%s&time_in_ms=true",
		from, to, m.projectID, url.QueryEscape(eventArray))
	fmt.Println(url)

	req, err := http.NewRequestWithContext(ctx, "GET", url, nil)
	if err != nil {
		return nil, err
	}

	req.SetBasicAuth(m.username, m.secret)
	req.Header.Add("accept", "text/plain")

	res, err := http.DefaultClient.Do(req)
	if err != nil {
		return nil, err
	}

	defer res.Body.Close()
	body, err := io.ReadAll(res.Body)
	if err != nil {
		return nil, err
	}

	// Split the response by newlines since each line is a separate JSON object
	lines := strings.Split(string(body), "\n")
	log.Println("data", lines)
	var events []MixpanelEvent

	for _, line := range lines {
		if line == "" {
			continue
		}
		var event MixpanelEvent
		if err := json.Unmarshal([]byte(line), &event); err != nil {
			return nil, fmt.Errorf("failed to parse event: %w", err)
		}
		events = append(events, event)
	}

	return events, nil
}

func New(projectID string, secret string, username string) *Mixpanel {
	return &Mixpanel{
		projectID: projectID,
		secret:    secret,
		username:  username,
	}
}
