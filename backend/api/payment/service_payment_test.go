package payment

import (
	"log/slog"
	"os"
	"testing"
)

func TestReplaceURLHost(t *testing.T) {
	// Create a test service with minimal dependencies
	logger := slog.New(slog.NewTextHandler(os.Stdout, &slog.HandlerOptions{Level: slog.LevelError}))
	service := &paymentService{
		logger: logger,
		config: &PaymentConfig{},
	}

	tests := []struct {
		name        string
		originalURL string
		configURL   string
		expected    string
	}{
		{
			name:        "Replace HTTPS host with HTTPS",
			originalURL: "https://flip.id/pwf/$rootstg/#makananantikenyang-1741",
			configURL:   "https://fm-dev-box.flip.id",
			expected:    "https://fm-dev-box.flip.id/pwf/$rootstg/#makananantikenyang-1741",
		},
		{
			name:        "Handle URL without scheme",
			originalURL: "flip.id/pwf/$rootstg/#makananantikenyang-1741",
			configURL:   "fm-dev-box.flip.id",
			expected:    "https://fm-dev-box.flip.id/pwf/$rootstg/#makananantikenyang-1741",
		},
		{
			name:        "Handle mixed schemes",
			originalURL: "flip.id/payment/abc123",
			configURL:   "https://custom-domain.com",
			expected:    "https://custom-domain.com/payment/abc123",
		},
		{
			name:        "Preserve query parameters without scheme",
			originalURL: "flip.id/payment?token=abc&ref=123",
			configURL:   "new-host.com",
			expected:    "https://new-host.com/payment?token=abc&ref=123",
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result := service.replaceURLHost(tt.originalURL, tt.configURL)
			if result != tt.expected {
				t.Errorf("replaceURLHost() = %v, expected %v", result, tt.expected)
			}
		})
	}
}
