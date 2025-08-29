package testutils

import (
	"log/slog"
	"os"
)

// SetupTestLogger creates a new logger for testing
func SetupTestLogger() *slog.Logger {
	return slog.New(slog.NewTextHandler(os.Stdout, &slog.HandlerOptions{Level: slog.LevelError}))
}
