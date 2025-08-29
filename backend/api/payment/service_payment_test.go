package payment

import (
	"strings"
	"testing"

	"github.com/RootCreatorID/monorepo/backend/api/utils/testutils"
)

func TestReplaceURLHost(t *testing.T) {
	// Create a test service with minimal dependencies
	service := &paymentService{
		logger: testutils.SetupTestLogger(),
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

func TestTrimDescription(t *testing.T) {
	// Create a test service with minimal dependencies
	service := &paymentService{
		logger: testutils.SetupTestLogger(),
		config: &PaymentConfig{},
	}

	tests := []struct {
		name        string
		description string
		expected    string
	}{
		{
			name:        "Short description unchanged",
			description: "Short product description",
			expected:    "Short product description",
		},
		{
			name:        "Exactly 255 characters unchanged",
			description: "A" + strings.Repeat("B", 254), // 255 characters total
			expected:    "A" + strings.Repeat("B", 254),
		},
		{
			name:        "256 characters gets trimmed",
			description: "A" + strings.Repeat("B", 255),         // 256 characters total
			expected:    "A" + strings.Repeat("B", 251) + "...", // 252 + 3 = 255 characters
		},
		{
			name:        "Long description gets trimmed with ellipsis",
			description: "This is a very long product description that exceeds the 255 character limit and should be trimmed to exactly 255 characters including the ellipsis at the end. This text is intentionally made very long to test the trimming functionality properly and ensure it works as expected.",
			expected:    "This is a very long product description that exceeds the 255 character limit and should be trimmed to exactly 255 characters including the ellipsis at the end. This text is intentionally made very long to test the trimming functionality properly and en...",
		},
		{
			name:        "Empty description unchanged",
			description: "",
			expected:    "",
		},
		{
			name:        "Single character unchanged",
			description: "A",
			expected:    "A",
		},
		{
			name:        "300 characters gets trimmed",
			description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
			expected:    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolo...",
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result := service.trimDescription(tt.description)

			// Verify the result matches expected
			if result != tt.expected {
				t.Errorf("trimDescription() = %q, expected %q", result, tt.expected)
			}

			// Verify the result is never longer than 255 characters
			if len(result) > 255 {
				t.Errorf("trimDescription() result length %d exceeds 255 characters", len(result))
			}

			// Verify that if input was <= 255, output equals input
			if len(tt.description) <= 255 && result != tt.description {
				t.Errorf("trimDescription() should not modify descriptions <= 255 chars, got %q, expected %q", result, tt.description)
			}

			// Verify that if input was > 255, output ends with "..." and is exactly 255 chars
			if len(tt.description) > 255 {
				if !strings.HasSuffix(result, "...") {
					t.Errorf("trimDescription() should end with '...' for long descriptions, got %q", result)
				}
				if len(result) != 255 {
					t.Errorf("trimDescription() should return exactly 255 characters for long descriptions, got %d", len(result))
				}
			}
		})
	}
}
