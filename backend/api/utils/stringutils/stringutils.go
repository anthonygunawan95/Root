package stringutils

import "github.com/jackc/pgx/v5/pgtype"

// TextToString converts pgtype.Text to string
func TextToString(t pgtype.Text) string {
	if !t.Valid {
		return ""
	}
	return t.String
}

// BytesToString converts []byte to string
func BytesToString(b []byte) string {
	if b == nil {
		return ""
	}
	return string(b)
}
