package root_google

import (
	"context"
	"fmt"
	"os"

	secretmanager "cloud.google.com/go/secretmanager/apiv1"
	secretmanagerpb "cloud.google.com/go/secretmanager/apiv1/secretmanagerpb"
	"golang.org/x/oauth2/google"
	"google.golang.org/api/option"
)

func (c *Client) GetSecret(ctx context.Context, version string) (string, error) {
	var client *secretmanager.Client
	var err error

	if os.Getenv("ENVIRONMENT") == "local" {
		// Local development: use explicit credentials
		credentials, err := google.FindDefaultCredentials(ctx, secretmanager.DefaultAuthScopes()...)
		if err != nil {
			return "", fmt.Errorf("failed to get credentials: %v", err)
		}
		client, err = secretmanager.NewClient(ctx, option.WithCredentials(credentials))
		if err != nil {
			return "", fmt.Errorf("failed to create secretmanager client: %v", err)
		}
	} else {
		// Cloud Run: use default runtime credentials
		client, err = secretmanager.NewClient(ctx)
		if err != nil {
			return "", fmt.Errorf("failed to create secretmanager client: %v", err)
		}
	}

	defer client.Close()

	name := fmt.Sprintf("projects/%s/secrets/%s/versions/%s", c.projectID, c.credKey, version)
	req := &secretmanagerpb.AccessSecretVersionRequest{
		Name: name,
	}

	result, err := client.AccessSecretVersion(ctx, req)
	if err != nil {
		return "", fmt.Errorf("failed to access secret version: %v", err)
	}

	return string(result.Payload.Data), nil
}
