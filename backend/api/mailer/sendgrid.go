package mailer

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/http"
)

const (
	DefaultSendgridURL   = "https://api.sendgrid.com"
	DefaultSenderAddress = "darren@rootnow.online"
	DefaultSenderName    = "Root Creator"
)

var ErrNoSendgrid = errors.New("sendgrid is nil")

type Sendgrid struct {
	URL    string
	secret string
}

type SendgridContact struct {
	Email string `json:"email"`
	Name  string `json:"name,omitempty"`
}

type SendgridPersonalization struct {
	To                  []SendgridContact `json:"to"`
	DynamicTemplateData map[string]string `json:"dynamic_template_data"`
}

type SendgridPayload struct {
	From             SendgridContact           `json:"from"`
	To               []SendgridContact         `json:"to"`
	Personalizations []SendgridPersonalization `json:"personalizations"`
	TemplateID       string                    `json:"template_id"`
}

type TemplateData map[string]string

func NewSendgrid(secret string) *Sendgrid {
	return &Sendgrid{
		URL:    DefaultSendgridURL,
		secret: secret,
	}
}

func (s *Sendgrid) Send(ctx context.Context, to string, templateID string, data TemplateData) error {
	if templateID == "" {
		return errors.New("template ID is empty")
	}

	if s == nil {
		return ErrNoSendgrid
	}

	payload := SendgridPayload{
		From: SendgridContact{
			Email: DefaultSenderAddress,
			Name:  DefaultSenderName,
		},
		To: []SendgridContact{
			{
				Email: to,
				Name:  to,
			},
		},
		Personalizations: []SendgridPersonalization{
			{
				To: []SendgridContact{
					{
						Email: to,
					},
				},
				DynamicTemplateData: data,
			},
		},
		TemplateID: templateID,
	}

	var body bytes.Buffer
	if err := json.NewEncoder(&body).Encode(payload); err != nil {
		return err
	}

	req, err := http.NewRequestWithContext(ctx, "POST", s.URL+"/v3/mail/send", &body)
	if err != nil {
		return err
	}

	req.Header.Add("Authorization", "Bearer "+s.secret)
	req.Header.Add("Content-Type", "application/json")

	res, err := http.DefaultClient.Do(req)
	if err != nil {
		return err
	}

	defer res.Body.Close()

	if res.StatusCode != http.StatusAccepted {
		c, err := io.ReadAll(res.Body)
		if err != nil {
			c = []byte("and failed to read the body")
		}

		return fmt.Errorf("failed to send mail, expected status 202 but got status %s with the message %s", s, c)
	}

	return nil
}
