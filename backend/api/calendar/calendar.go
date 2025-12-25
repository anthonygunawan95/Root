package calendar

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"log/slog"
	"sort"
	"strconv"
	"strings"
	"time"

	root_google "github.com/RootCreatorID/monorepo/backend/api/google"
	"github.com/RootCreatorID/monorepo/backend/api/mailer"
	"github.com/RootCreatorID/monorepo/backend/db"
	"github.com/RootCreatorID/monorepo/backend/db/dbtype"
	"github.com/jackc/pgx/v5/pgtype"
)

var ErrCalendarIsNotAvailable = errors.New("calendar is not available")

type BookingStatus string

const (
	SendgridCalendarBookingRejectedTemplateID = "d-ef57f25e13ad4cdd9ad2eb1240085e9b"
)

const (
	BookingStatusPending   BookingStatus = "pending"
	BookingStatusConfirmed BookingStatus = "confirmed"
	BookingStatusCanceled  BookingStatus = "canceled"
)

type Calendar struct {
	db                     DB
	google                 *root_google.Client
	sendgrid               *mailer.Sendgrid
	emailTemplateID        string
	creatorEmailTemplateID string
	logger                 *slog.Logger
}

type DB interface {
	db.TxCreator[DB]

	GetProduct(ctx context.Context, id dbtype.UUID) (db.StoreProduct, error)
	GetStoreByID(ctx context.Context, id dbtype.UUID) (db.StoreStore, error)
	GetCalendarAvailability(ctx context.Context, productID dbtype.UUID) (db.CalendarAvailability, error)
	GetCalendarBookings(ctx context.Context, productID dbtype.UUID) ([]db.CalendarBooking, error)
	CreateCalendarBooking(ctx context.Context, params db.CreateCalendarBookingParams) (db.CalendarBooking, error)
	UpdateCalendarBookingStatus(ctx context.Context, params db.UpdateCalendarBookingStatusParams) error
	GetOAuthUser(ctx context.Context, id string) (db.OauthUser, error)
	GetCalendarBookingsByDate(ctx context.Context, params db.GetCalendarBookingsByDateParams) ([]db.CalendarBooking, error)
	GetPendingCalendarBookingsBefore(ctx context.Context, date pgtype.Timestamptz) ([]db.CalendarBooking, error)
	GetCalendarBookingByID(ctx context.Context, bookingId dbtype.UUID) (db.CalendarBooking, error)
}

// Get available time slots for particular day
func (c *Calendar) GetAvailableTimeSlots(ctx context.Context, productID string, date time.Time) ([]string, error) {
	logger := c.logger.With("product_id", productID, "date", date)
	defer logger.Info("get available time slots")

	// 1. Fetch calendar config
	availability, err := c.db.GetCalendarAvailability(ctx, dbtype.New(productID).UUID())
	if err != nil {
		*logger = *logger.With("error", err)
		return nil, err
	}

	startDate := availability.StartDate.Time
	endDate := availability.EndDate.Time
	timezone := availability.Timezone.String
	availabilityJSON := availability.AvailabilityJson
	slotDuration := time.Duration(availability.SlotDuration) * time.Minute
	if slotDuration == 0 {
		slotDuration = 30 * time.Minute
	}

	// 2. Validate date range
	if date.Before(startDate) || date.After(endDate) {
		return []string{}, nil
	}

	// 3. Parse JSON availability
	var availabilityMap map[string][]struct {
		From string `json:"from"`
		To   string `json:"to"`
	}
	if err := json.Unmarshal([]byte(availabilityJSON), &availabilityMap); err != nil {
		*logger = *logger.With("error", err)
		return nil, err
	}

	// 4. Timezone handling
	loc, err := time.LoadLocation(timezone)
	if err != nil {
		*logger = *logger.With("error", err)
		return nil, err
	}
	localDate := date.In(loc)
	weekday := localDate.Weekday().String()[:2]
	if weekday == "Su" {
		weekday = "SU"
	} else {
		weekday = strings.ToUpper(weekday)
	}

	timeRanges, ok := availabilityMap[weekday]
	if !ok || len(timeRanges) == 0 {
		return []string{}, nil
	}

	// 5. Fetch bookings for that day
	bookings, err := c.db.GetCalendarBookingsByDate(ctx, db.GetCalendarBookingsByDateParams{
		ProductID: dbtype.New(productID).UUID(),
		Column2:   pgtype.Date{Time: date, Valid: true},
	})
	if err != nil {
		*logger = *logger.With("error", err)
		return nil, err
	}

	// 6. Convert bookings to local time
	bookedRanges := []struct {
		Start time.Time
		End   time.Time
	}{}
	for _, b := range bookings {
		bookedRanges = append(bookedRanges, struct {
			Start time.Time
			End   time.Time
		}{
			Start: b.Start.Time.In(loc),
			End:   b.End.Time.In(loc),
		})
	}

	// 7. Generate available 30-minute slots
	var availableSlots []string
	for _, tr := range timeRanges {
		fromParsed, err1 := time.ParseInLocation("15:04", tr.From, loc)
		toParsed, err2 := time.ParseInLocation("15:04", tr.To, loc)
		if err1 != nil || err2 != nil || !toParsed.After(fromParsed) {
			continue
		}

		start := time.Date(localDate.Year(), localDate.Month(), localDate.Day(), fromParsed.Hour(), fromParsed.Minute(), 0, 0, loc)
		end := time.Date(localDate.Year(), localDate.Month(), localDate.Day(), toParsed.Hour(), toParsed.Minute(), 0, 0, loc)

		for slotStart := start; slotStart.Add(slotDuration).Equal(end) || slotStart.Add(slotDuration).Before(end); slotStart = slotStart.Add(30 * time.Minute) {
			slotEnd := slotStart.Add(slotDuration)

			conflict := false
			for _, br := range bookedRanges {
				if slotEnd.After(br.Start) && slotStart.Before(br.End) {
					conflict = true
					break
				}
			}

			if !conflict {
				availableSlots = append(availableSlots, slotStart.Format("15:04"))
			}
		}
	}

	return availableSlots, nil
}

// Book calendar
func (c *Calendar) Book(ctx context.Context, userEmail string, productID string, date time.Time, paymentOrderID *string) error {
	logger := c.logger.With("userEmail", userEmail, "product_id", productID, "date", date, "paymentOrderID", paymentOrderID)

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
	available, err := c.CheckAvailability(ctx, productID, date)
	if err != nil {
		*logger = *logger.With("error", err)
		return err
	}
	if !available {
		return ErrCalendarIsNotAvailable
	}

	// Create Google Meet meeting
	start := date
	end := start.Add(duration)
	meetLink, err := c.google.CreateMeeting(ctx, userEmail, start, end)
	if err != nil {
		*logger = *logger.With("error", err)
		return err
	}

	var poUUID pgtype.UUID
	if paymentOrderID != nil && strings.TrimSpace(*paymentOrderID) != "" {
		poUUID = dbtype.New(strings.TrimSpace(*paymentOrderID)).UUID()
	} else {
		poUUID = pgtype.UUID{Valid: false}
	}

	// Store in DB
	b, err := c.db.CreateCalendarBooking(ctx, db.CreateCalendarBookingParams{
		ProductID:      dbtype.New(productID).UUID(),
		UserID:         dbtype.New(creatorID).Text(),
		Start:          dbtype.New(start).Timestamptz(),
		End:            dbtype.New(end).Timestamptz(),
		Status:         string(BookingStatusPending),
		GoogleMeetURL:  dbtype.New(meetLink).Text(),
		UserEmail:      userEmail,
		PaymentOrderID: poUUID,
	})
	if err != nil {
		*logger = *logger.With("error", err)
		return err
	}

	// Send email notification to creator about the GMeet link so their email is not exposed
	creatorTemplateData := mailer.TemplateData{
		"orderID":       fmt.Sprintf("%d", b.Index),
		"productName":   product.Name,
		"date":          start.Format("Monday, 2 Jan 2006 at 15:04"),
		"userEmail":     userEmail,
		"googleMeetURL": meetLink,
	}
	err = c.sendgrid.Send(ctx, creator.Email, c.creatorEmailTemplateID, creatorTemplateData)
	if err != nil {
		*logger = *logger.With("error", err)
		return err
	}

	// Send order confirmation email to user
	price, err := product.Price.Int64Value()
	if err != nil {
		*logger = *logger.With("error", err)
		return err
	}
	templateData := mailer.TemplateData{
		"orderID":     fmt.Sprintf("%d", b.Index),
		"productName": product.Name,
		"price":       formatIDR((int(price.Int64))),
	}
	err = c.sendgrid.Send(ctx, userEmail, c.emailTemplateID, templateData)
	if err != nil {
		*logger = *logger.With("error", err)
		return err
	}

	return nil
}

func formatIDR(price int) string {
	// Convert to string first
	priceStr := strconv.Itoa(price)

	// Add dots for every 3 digits from the right
	var result string
	for i := len(priceStr) - 1; i >= 0; i-- {
		if (len(priceStr)-i-1)%3 == 0 && i != len(priceStr)-1 {
			result = "." + result
		}
		result = string(priceStr[i]) + result
	}

	return fmt.Sprintf("Rp %s", result)
}

// Check availability
func (c *Calendar) CheckAvailability(ctx context.Context, productID string, date time.Time) (bool, error) {
	logger := c.logger.With("productID", productID, "date", date)

	defer logger.Info("check availability")

	// find booking with the same timeslot
	b, err := c.db.GetCalendarBookingsByDate(ctx, db.GetCalendarBookingsByDateParams{
		ProductID: dbtype.New(productID).UUID(),
		Column2:   pgtype.Date{Time: date, Valid: true},
	})
	if err != nil {
		*logger = *logger.With("error", err)
		return false, err
	}

	// get hour and minute
	hour := date.Hour()
	minute := date.Minute()
	for _, booking := range b {
		// get start time
		start := booking.Start.Time.UTC()

		// compare hour and minute
		if start.Hour() == hour && start.Minute() == minute {
			return false, nil
		}
	}

	return true, nil
}

// Update calendar booking status
func (c *Calendar) UpdateCalendarBookingStatus(
	ctx context.Context,
	id string,
	creatorID string,
	status string,
	reasonRejected *string,
) error {
	logger := c.logger.With("id", id, "status", status, "creatorID", creatorID)
	defer logger.Info("update calendar booking status")

	// Step 1: Update booking status in DB
	params := db.UpdateCalendarBookingStatusParams{
		ID:     dbtype.New(id).UUID(),
		Status: string(status),
		UserID: dbtype.New(creatorID).Text(),
	}
	if reasonRejected != nil {
		params.ReasonRejected = dbtype.New(*reasonRejected).Text()
	}

	err := c.db.UpdateCalendarBookingStatus(ctx, params)
	if err != nil {
		logger.Error("failed to update booking status", slog.Any("error", err))
		return err
	}

	// Step 2: Send email to user if canceled or rejected
	if status == string(BookingStatusCanceled) {
		// Get booking info
		booking, err := c.db.GetCalendarBookingByID(ctx, dbtype.New(id).UUID())
		if err != nil {
			logger.Error("failed to fetch booking by ID", slog.Any("error", err))
			return nil // skip email on fetch failure
		}

		// Get product info
		product, err := c.db.GetProduct(ctx, booking.ProductID)
		if err != nil {
			logger.Error("failed to fetch product", slog.Any("error", err))
			return nil
		}

		// Get store info
		store, err := c.db.GetStoreByID(ctx, product.StoreID)
		if err != nil {
			logger.Error("failed to fetch store", slog.Any("error", err))
			return nil
		}

		// Get creator info
		creator, err := c.db.GetOAuthUser(ctx, store.CreatorID)
		if err != nil {
			logger.Error("failed to fetch creator info", slog.Any("error", err))
			return nil
		}

		// Prepare email template data
		templateData := mailer.TemplateData{
			"creatorName":    creator.FullName,
			"reasonRejected": reasonRejectedOrFallback(reasonRejected),
			"storeURL":       fmt.Sprintf("https://rootnow.online/store/%s", store.Slug),
		}

		// Send cancellation email to user
		err = c.sendgrid.Send(ctx, booking.UserEmail, SendgridCalendarBookingRejectedTemplateID, templateData)
		if err != nil {
			logger.Error("failed to send cancellation email", slog.Any("error", err))
			return nil
		}
	}

	return nil
}

func reasonRejectedOrFallback(reason *string) string {
	if reason != nil && strings.TrimSpace(*reason) != "" {
		return *reason
	}
	return "unforeseen circumstances"
}

// CancelStalePendingBookings cancels pending bookings that are less than 24 hours from now
func (c *Calendar) CancelStalePendingBookings(ctx context.Context) error {
	logger := c.logger.With("job", "cancel stale pending bookings")
	logger.Info("starting")

	now := time.Now().UTC()
	cutoff := now.Add(24 * time.Hour)

	bookings, err := c.db.GetPendingCalendarBookingsBefore(ctx, dbtype.New(cutoff).Timestamptz())
	if err != nil {
		logger.Error("failed to fetch pending bookings", slog.Any("error", err))
		return err
	}

	cancelledCount := 0
	reason := "Automatically canceled due to no confirmation within 24 hours"

	for _, b := range bookings {
		idStr, err := b.ID.Value()
		if err != nil {
			logger.Error("invalid booking ID", slog.Any("booking_id", b.ID), slog.Any("error", err))
			continue
		}
		userIDStr, err := b.UserID.Value()
		if err != nil {
			logger.Error("invalid user ID", slog.Any("user_id", b.UserID), slog.Any("error", err))
			continue
		}

		err = c.UpdateCalendarBookingStatus(
			ctx,
			fmt.Sprintf("%v", idStr),
			fmt.Sprintf("%v", userIDStr),
			string(BookingStatusCanceled),
			&reason,
		)
		if err != nil {
			logger.Error("failed to cancel booking via UpdateCalendarBookingStatus",
				slog.Any("booking_id", b.ID), slog.Any("error", err))
			continue
		}

		logger.Info("canceled stale booking", slog.Any("booking_id", b.ID))
		cancelledCount++
	}

	logger.Info("completed stale booking cleanup", slog.Int("canceled_count", cancelledCount))
	return nil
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

// Create availability moved into store.go

// Update availability moved into store.go

func New(db DB, google *root_google.Client, sendgrid *mailer.Sendgrid, emailTemplateID string, creatorEmailTemplateID string, logger *slog.Logger) *Calendar {
	return &Calendar{
		db:                     db,
		google:                 google,
		logger:                 logger,
		sendgrid:               sendgrid,
		emailTemplateID:        emailTemplateID,
		creatorEmailTemplateID: creatorEmailTemplateID,
	}
}

func UUIDToString(uuid dbtype.UUID) string {
	return fmt.Sprintf("%x-%x-%x-%x-%x", uuid.Bytes[0:4], uuid.Bytes[4:6], uuid.Bytes[6:8], uuid.Bytes[8:10], uuid.Bytes[10:16])
}

// GetTimeSlots returns all possible time slots based on the given hours and minutes
// from an RRULE pattern. Returns slots in "HH:MM" format.
func GetTimeSlots(hours []int, minutes []int) []string {
	var slots []string

	// Sort hours and minutes to ensure consistent output
	sort.Ints(hours)
	sort.Ints(minutes)

	// Generate all possible combinations
	for _, hour := range hours {
		for _, minute := range minutes {
			// Create time slot in 24-hour format
			slot := fmt.Sprintf("%02d:%02d:00", hour, minute)
			slots = append(slots, slot)
		}
	}

	return slots
}

// extractNumbers takes a string like "BYHOUR=11,12,13" and returns []int{11,12,13}
func extractNumbers(rule string, prefix string) ([]int, error) {
	// Find the prefix in the rule
	idx := strings.Index(rule, prefix)
	if idx == -1 {
		return nil, fmt.Errorf("%s not found in rule", prefix)
	}

	// Extract the substring after prefix until next semicolon or end of string
	remainder := rule[idx+len(prefix):]
	semicolonIdx := strings.Index(remainder, ";")
	if semicolonIdx != -1 {
		remainder = remainder[:semicolonIdx]
	}

	// Split by comma and convert to integers
	strNumbers := strings.Split(remainder, ",")
	numbers := make([]int, 0, len(strNumbers))

	for _, str := range strNumbers {
		num, err := strconv.Atoi(str)
		if err != nil {
			return nil, fmt.Errorf("invalid number in %s: %s", prefix, str)
		}
		numbers = append(numbers, num)
	}

	return numbers, nil
}

// ParseRRuleTimeSlots parses a full RRULE string and extracts time slots.
// This version actually parses BYHOUR and BYMINUTE from the RRULE string.
func ParseRRuleTimeSlots(rrule string) ([]string, error) {
	// Extract hours
	hours, err := extractNumbers(rrule, "BYHOUR=")
	if err != nil {
		return nil, fmt.Errorf("error parsing BYHOUR: %w", err)
	}

	// Extract minutes
	minutes, err := extractNumbers(rrule, "BYMINUTE=")
	if err != nil {
		return nil, fmt.Errorf("error parsing BYMINUTE: %w", err)
	}

	// Validate hours
	for _, hour := range hours {
		if hour < 0 || hour > 23 {
			return nil, fmt.Errorf("invalid hour value: %d", hour)
		}
	}

	// Validate minutes
	for _, minute := range minutes {
		if minute < 0 || minute > 59 {
			return nil, fmt.Errorf("invalid minute value: %d", minute)
		}
	}

	return GetTimeSlots(hours, minutes), nil
}
