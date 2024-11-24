package calendar

import (
	"context"
	"fmt"
	"log"
	"log/slog"
	"time"

	root_google "github.com/darrenmuliawan/setia-monorepo/backend/api/google"
	"github.com/darrenmuliawan/setia-monorepo/backend/db"
	"github.com/darrenmuliawan/setia-monorepo/backend/db/dbtype"
)

type BookingStatus string

const (
	BookingStatusPending   BookingStatus = "pending"
	BookingStatusConfirmed BookingStatus = "confirmed"
	BookingStatusCanceled  BookingStatus = "canceled"
)

type Calendar struct {
	db     DB
	google *root_google.Client
	logger *slog.Logger
}

type DB interface {
	db.TxCreator[DB]

	GetProduct(ctx context.Context, id dbtype.UUID) (db.StoreProduct, error)
	GetStoreByID(ctx context.Context, id dbtype.UUID) (db.StoreStore, error)
	CreateCalendarSlots(ctx context.Context, params db.CreateCalendarSlotsParams) error
	GetCalendarAvailability(ctx context.Context, productID dbtype.UUID) (db.CalendarAvailability, error)
	UpdateCalendarAvailability(ctx context.Context, params db.UpdateCalendarAvailabilityParams) (db.CalendarAvailability, error)
	CreateCalendarAvailability(ctx context.Context, params db.CreateCalendarAvailabilityParams) (db.CalendarAvailability, error)
	GetCalendarBookings(ctx context.Context, productID dbtype.UUID) ([]db.CalendarBooking, error)
	CreateCalendarBooking(ctx context.Context, params db.CreateCalendarBookingParams) (db.CalendarBooking, error)
	GetOAuthUser(ctx context.Context, id dbtype.UUID) (db.OauthUser, error)
}

// Book calendar
func (c *Calendar) Book(ctx context.Context, userEmail string, productID string, date time.Time) error {
	logger := c.logger.With("userEmail", userEmail, "product_id", productID)

	defer logger.Info("book calendar")

	// get creator ID from product ID
	product, err := c.db.GetProduct(ctx, dbtype.New(productID).UUID())
	if err != nil {
		*logger = *logger.With("error", err)
		return err
	}

	// get duration
	availability, err := c.db.GetCalendarAvailability(ctx, dbtype.New(productID).UUID())
	if err != nil {
		*logger = *logger.With("error", err)
		return err
	}
	duration := time.Duration(availability.SlotDuration) * time.Minute

	// get store
	store, err := c.db.GetStoreByID(ctx, product.StoreID)
	if err != nil {
		*logger = *logger.With("error", err)
		return err
	}
	creatorID := store.CreatorID

	// get creator email
	creator, err := c.db.GetOAuthUser(ctx, creatorID)
	if err != nil {
		*logger = *logger.With("error", err)
		return err
	}

	// Check creator's availability
	available, err := c.CheckAvailability(ctx, creatorID, date)
	if err != nil {
		*logger = *logger.With("error", err)
		return err
	}
	if !available {
		return fmt.Errorf("creator is not available")
	}

	// Create Google Meet meeting
	start := date
	end := date.Add(duration)
	meetLink, err := c.google.CreateMeeting(ctx, userEmail, start, end)
	if err != nil {
		*logger = *logger.With("error", err)
		return err
	}

	// Store in DB
	_, err = c.db.CreateCalendarBooking(ctx, db.CreateCalendarBookingParams{
		ProductID:     dbtype.New(productID).UUID(),
		Start:         dbtype.New(start).Timestamptz(),
		End:           dbtype.New(end).Timestamptz(),
		Status:        string(BookingStatusConfirmed),
		GoogleMeetURL: dbtype.New(meetLink).Text(),
		UserEmail:     userEmail,
	})
	if err != nil {
		*logger = *logger.With("error", err)
		return err
	}

	// TODO: Send email notification to creator about the GMeet link so their email is not exposed
	log.Println("sending email to creator...", creator.Email)

	// TODO: Send order confirmation email to user

	return nil
}

// Check availability
func (c *Calendar) CheckAvailability(ctx context.Context, creatorID dbtype.UUID, date time.Time) (bool, error) {
	// TODO: Use Google Calendar API to check creator's availability
	return true, nil
}

// Get availability
func (c *Calendar) GetAvailability(ctx context.Context, productID string) (*db.CalendarAvailability, error) {
	logger := c.logger.With("productID", productID)

	defer logger.Info("get calendar availability")

	// get calendar availability
	availability, err := c.db.GetCalendarAvailability(ctx, dbtype.New(productID).UUID())
	if err != nil {
		*logger = *logger.With("error", err)
		return nil, err
	}

	return &availability, nil
}

// Update availability
func (c *Calendar) UpdateAvailability(ctx context.Context, productID string, rrulePattern string, slotDuration int) error {
	logger := c.logger.With("product_id", productID, "rrule_pattern", rrulePattern, "slot_duration", slotDuration)

	defer logger.Info("update calendar availability")

	// update calendar availability
	_, err := c.db.UpdateCalendarAvailability(ctx, db.UpdateCalendarAvailabilityParams{
		ProductID:    dbtype.New(productID).UUID(),
		RrulePattern: rrulePattern,
		SlotDuration: int32(slotDuration),
	})
	if err != nil {
		*logger = *logger.With("error", err)
		return err
	}

	return nil
}

func New(db DB, google *root_google.Client, logger *slog.Logger) *Calendar {
	return &Calendar{
		db:     db,
		google: google,
		logger: logger,
	}
}

func UUIDToString(uuid dbtype.UUID) string {
	return fmt.Sprintf("%x-%x-%x-%x-%x", uuid.Bytes[0:4], uuid.Bytes[4:6], uuid.Bytes[6:8], uuid.Bytes[8:10], uuid.Bytes[10:16])
}
