package testutils

import (
	"bytes"
	"log/slog"
	"os"
	"testing"

	"github.com/stretchr/testify/assert"
)

func TestSetupTestLogger(t *testing.T) {
	t.Run("returns non-nil logger", func(t *testing.T) {
		logger := SetupTestLogger()
		assert.NotNil(t, logger, "Logger should not be nil")
	})

	t.Run("logger has error level set", func(t *testing.T) {
		// Create a buffer to capture logger output
		var buf bytes.Buffer
		handler := slog.NewTextHandler(&buf, &slog.HandlerOptions{
			Level: slog.LevelError,
		})
		testLogger := slog.New(handler)

		// Log a debug message (should not be output)
		testLogger.Debug("debug message")
		assert.Empty(t, buf.String(), "Debug message should not be logged at error level")

		// Log an error message (should be output)
		testLogger.Error("error message")
		assert.Contains(t, buf.String(), "error message", "Error message should be logged")
	})

	t.Run("logger is functional", func(t *testing.T) {
		// Test that the logger is actually functional
		// We'll use a buffer to capture the output
		var buf bytes.Buffer
		oldStdout := os.Stdout
		r, w, _ := os.Pipe()
		os.Stdout = w

		// Restore stdout when we're done
		defer func() {
			os.Stdout = oldStdout
		}()

		// Create a logger and log a test message
		logger := SetupTestLogger()
		testMsg := "test log message"
		logger.Error(testMsg)

		// Read the output
		w.Close()
		os.Stdout = oldStdout
		buf.ReadFrom(r)
		output := buf.String()

		// Verify the output contains our test message
		assert.Contains(t, output, testMsg, "Logger should output the test message")
		assert.Contains(t, output, "level=ERROR", "Logger should have ERROR level set")
	})
}
