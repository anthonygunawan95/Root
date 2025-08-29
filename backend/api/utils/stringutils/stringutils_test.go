package stringutils

import (
	"testing"

	"github.com/jackc/pgx/v5/pgtype"
)

func TestTextToString(t *testing.T) {
	tests := []struct {
		name     string
		input    pgtype.Text
		expected string
	}{
		{
			name:     "Valid text",
			input:    pgtype.Text{String: "Hello World", Valid: true},
			expected: "Hello World",
		},
		{
			name:     "Invalid text returns empty string",
			input:    pgtype.Text{String: "Some text", Valid: false},
			expected: "",
		},
		{
			name:     "Empty valid text",
			input:    pgtype.Text{String: "", Valid: true},
			expected: "",
		},
		{
			name:     "Long text",
			input:    pgtype.Text{String: "This is a very long text that should be preserved exactly as it is without any modifications", Valid: true},
			expected: "This is a very long text that should be preserved exactly as it is without any modifications",
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result := TextToString(tt.input)
			if result != tt.expected {
				t.Errorf("TextToString() = %q, expected %q", result, tt.expected)
			}
		})
	}
}

func TestBytesToString(t *testing.T) {
	tests := []struct {
		name     string
		input    []byte
		expected string
	}{
		{
			name:     "Normal byte slice",
			input:    []byte("Hello World"),
			expected: "Hello World",
		},
		{
			name:     "Empty byte slice",
			input:    []byte{},
			expected: "",
		},
		{
			name:     "Nil byte slice returns empty string",
			input:    nil,
			expected: "",
		},
		{
			name:     "Byte slice with special characters",
			input:    []byte("Hello\nWorld\t!"),
			expected: "Hello\nWorld\t!",
		},
		{
			name:     "JSON byte slice",
			input:    []byte(`{"key": "value", "number": 123}`),
			expected: `{"key": "value", "number": 123}`,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result := BytesToString(tt.input)
			if result != tt.expected {
				t.Errorf("BytesToString() = %q, expected %q", result, tt.expected)
			}
		})
	}
}
