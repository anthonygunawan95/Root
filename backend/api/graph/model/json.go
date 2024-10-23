// graph/model/json.go
package model

import (
	"encoding/json"
	"fmt"
	"io"
)

// JSON custom type
type JSON map[string]interface{}

// MarshalGQL implements the graphql.Marshaler interface
func (j JSON) MarshalGQL(w io.Writer) {
	bytes, _ := json.Marshal(j)
	_, _ = w.Write(bytes)
}

// UnmarshalGQL implements the graphql.Unmarshaler interface
func (j *JSON) UnmarshalGQL(v interface{}) error {
	switch v := v.(type) {
	case string:
		return json.Unmarshal([]byte(v), j)
	case map[string]interface{}:
		*j = JSON(v)
		return nil
	default:
		return fmt.Errorf("wrong type for JSON: %T", v)
	}
}
