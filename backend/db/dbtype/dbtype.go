// the pgtype package requires a lot of boilerplate, this package aims to ease that. some operations can panic when used improperly.
package dbtype

import (
	"fmt"
	"strconv"

	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgtype"
)

var ErrNoRows = pgx.ErrNoRows

type UUID = pgtype.UUID
type Text = pgtype.Text
type Numeric = pgtype.Numeric
type Timestamptz = pgtype.Timestamptz

type Type struct {
	value any
}

func (t *Type) Timestamptz() Timestamptz {
	v := t.value

	switch t := v.(type) {
	case Timestamptz:
		v = t.Time
	}

	n := new(Timestamptz)

	err := n.Scan(v)
	if err != nil {
		panic(err)
	}

	return *n
}

func (t *Type) Numeric() Numeric {
	v := t.value

	// scan only supports strings, we need to convert any `int`s to `string`s.
	switch t := v.(type) {
	case int:
		v = strconv.Itoa(t)
	case float64:
		v = strconv.FormatFloat(t, 'f', -1, 64)
	}

	n := new(Numeric)

	err := n.Scan(v)
	if err != nil {
		panic(err)
	}

	return *n
}

func (t *Type) Text() Text {
	n := new(Text)

	err := n.Scan(t.value)
	if err != nil {
		panic(err)
	}

	return *n
}

func (t *Type) UUID() UUID {
	uuid := new(UUID)
	err := uuid.Scan(t.value)
	if err != nil {
		panic(err)
	}

	return UUID(*uuid)
}

func (t *Type) String() string {
	switch val := t.value.(type) {
	case Numeric:
		return fmt.Sprintf("%.2f", t.Float64())

	case Text:
		return val.String

	case UUID:
		// get the database/sql value.
		str, err := val.Value()
		if err != nil {
			return ""
		}

		// convert to a string.
		return str.(string)

	default:
		return fmt.Sprintf("%v", val)
	}
}

func (t *Type) Float64() float64 {
	switch val := t.value.(type) {
	case Numeric:
		v, err := val.Float64Value()
		if err != nil {
			return 0.0
		}

		return v.Float64

	default:
		panic("pgtype is not numeric")
	}
}

func (t *Type) Int() int {
	switch val := t.value.(type) {
	case Numeric:
		v, err := val.Int64Value()
		if err != nil {
			return 0
		}

		return int(v.Int64)

	default:
		panic("pgtype is not numeric")
	}
}

func New(val any) *Type {
	return &Type{
		value: val,
	}
}
