package auth

import (
	"context"
	"crypto/rsa"
	"fmt"
	"log"
	"net/http"
	"strings"
	"time"

	"github.com/golang-jwt/jwt/v4"
	"github.com/lestrrat-go/jwx/jwk"
)

// JWKCache caches JWK for better performance
type JWKCache struct {
	keySet   jwk.Set
	expiry   time.Time
	jwksURL  string
	duration time.Duration
}

// ClerkClaims extends jwt.RegisteredClaims with Clerk-specific fields
type ClerkClaims struct {
	jwt.RegisteredClaims
	Azp           string   `json:"azp,omitempty"`
	Email         string   `json:"email,omitempty"`
	EmailVerified bool     `json:"email_verified,omitempty"`
	FirstName     string   `json:"given_name,omitempty"`
	LastName      string   `json:"family_name,omitempty"`
	Username      string   `json:"username,omitempty"`
	AuthTime      int64    `json:"auth_time,omitempty"`
	SessionID     string   `json:"sid,omitempty"`
	Permissions   []string `json:"permissions,omitempty"`
}

func (a *Auth) NewJWKCache(jwksURL string, duration time.Duration) *JWKCache {
	return &JWKCache{
		jwksURL:  jwksURL,
		duration: duration,
	}
}

// GetKey gets the RSA public key from JWK
func (c *JWKCache) GetKey(kid string) (*rsa.PublicKey, error) {
	// Refresh the key set if needed
	if c.keySet == nil || time.Now().After(c.expiry) {
		keySet, err := jwk.Fetch(context.Background(), c.jwksURL)
		if err != nil {
			return nil, err
		}
		c.keySet = keySet
		c.expiry = time.Now().Add(c.duration)
	}

	// Get the key with the matching kid
	key, found := c.keySet.LookupKeyID(kid)
	if !found {
		return nil, fmt.Errorf("key with ID %q not found", kid)
	}

	// Get the raw key
	var rawKey interface{}
	if err := key.Raw(&rawKey); err != nil {
		return nil, err
	}

	// Convert to RSA public key
	rsaKey, ok := rawKey.(*rsa.PublicKey)
	if !ok {
		return nil, fmt.Errorf("key is not an RSA public key")
	}

	return rsaKey, nil
}

func (a *Auth) AuthMiddleware(next http.Handler, jwkCache *JWKCache) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		// Log all headers for debugging
		log.Printf("Received headers: %v", r.Header)

		// Get the token from the Authorization header
		authHeader := r.Header.Get("Authorization")
		log.Println("\n\nauthHeader", authHeader)
		if authHeader == "" {
			next.ServeHTTP(w, r)
			return
		}

		// Remove "Bearer " prefix from token
		tokenString := strings.Replace(authHeader, "Bearer ", "", 1)

		// Parse the token without verifying the signature
		parser := jwt.Parser{SkipClaimsValidation: true}
		token, err := parser.ParseWithClaims(tokenString, &ClerkClaims{}, func(token *jwt.Token) (interface{}, error) {
			// Get the key ID from the token header
			kidIntf, ok := token.Header["kid"]
			if !ok {
				return nil, fmt.Errorf("token has no 'kid' header")
			}
			kid, ok := kidIntf.(string)
			if !ok {
				return nil, fmt.Errorf("token 'kid' header is not a string")
			}

			// Get the key from the JWK cache
			return jwkCache.GetKey(kid)
		})

		if err != nil {
			http.Error(w, fmt.Sprintf("Invalid token: %v", err), http.StatusUnauthorized)
			return
		}

		// Verify signature and claims
		claims, ok := token.Claims.(*ClerkClaims)
		if !ok || !token.Valid {
			http.Error(w, "Invalid token claims", http.StatusUnauthorized)
			return
		}

		// Verify token is not expired
		if claims.ExpiresAt != nil && claims.ExpiresAt.Before(time.Now()) {
			http.Error(w, "Token expired", http.StatusUnauthorized)
			return
		}

		// Verify issuer (optional but recommended)
		// Replace YOUR_CLERK_ISSUER with your Clerk instance's issuer
		if claims.Issuer != a.JWTIssuer {
			http.Error(w, "Invalid token issuer, expected "+a.JWTIssuer+" but got "+claims.Issuer, http.StatusUnauthorized)
			return
		}

		// Add user claims to the request context
		ctx := r.Context()
		ctx = ContextWithUser(ctx, claims)
		r = r.WithContext(ctx)

		// Call the next handler
		next.ServeHTTP(w, r)
	}
}

func isIntrospectionQuery(r *http.Request) bool {
	// Simple check: Hasura typically sends introspection queries with a specific header
	return r.Header.Get("x-hasura-admin-secret") != ""
}
