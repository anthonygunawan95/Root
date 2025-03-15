package auth

import (
	"context"
	"errors"
)

var ErrUserNotInContext = errors.New("user not present in context")

var userKey int
var ipKey int

func UserFromContext(ctx context.Context) (*ClerkClaims, error) {
	user, ok := ctx.Value(&userKey).(*ClerkClaims)
	if !ok {
		return nil, ErrUserNotInContext
	}

	return user, nil
}

func ContextWithUser(ctx context.Context, u *ClerkClaims) context.Context {
	return context.WithValue(ctx, &userKey, u)
}

func IPFromContext(ctx context.Context) (string, error) {
	ip, ok := ctx.Value(&ipKey).(string)
	if !ok {
		return "", errors.New("ip not present in context")
	}
	return ip, nil
}

func ContextWithIP(ctx context.Context, ip string) context.Context {
	return context.WithValue(ctx, &ipKey, ip)
}
