package auth

import (
	"errors"
	"fmt"
	"net"
	"net/http"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

type Middleware struct {
	Secret string
}

type User struct {
	ID   string
	Role string
}

func ParseAuthorization(r *http.Request) (string, error) {
	// ensure the authorization header exists.
	hd := r.Header.Get("authorization")

	if hd == "" {
		return "", errors.New("request authorization header not found")
	}

	// ensure the token is a bearer token and it has a value.
	v, found := strings.CutPrefix(hd, "Bearer ")

	if !found {
		return "", errors.New("Bearer token not found in authorization header")
	}

	if v == "" {
		return "", errors.New("Bearer token cannot be empty")
	}

	return v, nil
}

func (m *Middleware) userID(r *http.Request) (string, string, error) {
	h, err := ParseAuthorization(r)
	if err != nil {
		return "", "", err
	}

	token, err := jwt.Parse(h, func(token *jwt.Token) (any, error) {
		if _, ok := token.Method.(*jwt.SigningMethodHMAC); !ok {
			return "", fmt.Errorf("unexpected signing method: %s", token.Header["alg"])
		}

		return []byte(m.Secret), nil
	})
	if err != nil {
		return "", "", err
	}

	// ensure the token is valid.
	if !token.Valid {
		return "", "", errors.New("token is invalid")
	}

	// cast the claims to a `map`.
	cmp, ok := token.Claims.(jwt.MapClaims)
	if !ok {
		return "", "", errors.New("token has no claims")
	}

	// ensure the hasura claims are founds.
	hcms, ok := cmp["https://hasura.io/jwt/claims"]
	if !ok {
		return "", "", errors.New("token has no hasura claims")
	}

	// cast the hasura claims to a `map`.
	hmp, ok := hcms.(map[string]any)
	if !ok {
		return "", "", errors.New("hasura claims are invalid")
	}

	// ensure we have a hasura user ID.
	u, ok := hmp["x-hasura-user-id"]
	if !ok {
		return "", "", errors.New("token has no hasura user ID")
	}

	// cast the hasura user ID to a `string`.
	us, ok := u.(string)
	if !ok {
		return "", "", errors.New("hasura user ID is invalid")
	}

	// ensure we have the hasura role.
	rl, ok := hmp["x-hasura-default-role"]
	if !ok {
		return "", "", errors.New("token has no hasura role")
	}

	// cast the hasura role to a `string`.
	rls, ok := rl.(string)
	if !ok {
		return "", "", errors.New("hasura role is invalid")
	}

	return us, rls, nil
}

func (m *Middleware) mockUserID(r *http.Request) (string, string, error) {
	return "b916d9c8-f489-474b-87cf-f7962fe8200c", "creator", nil
}

func (m *Middleware) Handler(next http.Handler) http.HandlerFunc {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		// get the IP address
		ip := getIP(r)

		// include IP address in the context
		ctx := ContextWithIP(r.Context(), ip)

		// parse user
		// ID, role, err := m.userID(r)
		ID, role, err := m.mockUserID(r)
		if err == nil {
			u := &User{
				ID:   ID,
				Role: role,
			}

			// Create a context based on the request's ctx with an user
			// attached.
			ctx = ContextWithUser(ctx, u)
		}

		// Update the request context with the User when present.
		r = r.WithContext(ctx)

		next.ServeHTTP(w, r)
	})
}

func getIP(r *http.Request) string {
	// Check for X-Forwarded-For and X-Real-IP headers
	for _, h := range []string{"X-Forwarded-For", "X-Real-IP"} {
		addresses := strings.Split(r.Header.Get(h), ",")
		for _, addr := range addresses {
			ip := strings.TrimSpace(addr)
			if ip != "" {
				return ip
			}
		}
	}

	// If no headers are present, use RemoteAddr
	ip, _, err := net.SplitHostPort(r.RemoteAddr)
	if err != nil {
		return r.RemoteAddr // return as-is if SplitHostPort fails
	}
	return ip
}
