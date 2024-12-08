-- calendar
-- name: GetCalendarAvailability :one
SELECT *
FROM calendar.availability
WHERE "productID" = $1;

-- name: CreateCalendarAvailability :one
INSERT INTO calendar.availability ("productID", "rrulePattern", "slotDuration")
VALUES ($1, $2, $3)
RETURNING *;

-- name: UpdateCalendarAvailability :one
UPDATE calendar.availability
SET "rrulePattern" = $2, "slotDuration" = $3
WHERE "productID" = $1
RETURNING *;

-- name: GetCalendarBookings :many
SELECT *
FROM calendar.bookings
WHERE "productID" = $1;

-- name: CreateCalendarBooking :one
INSERT INTO calendar.bookings ("productID", "userID", "start", "end", "status", "googleMeetURL", "userEmail")
VALUES ($1, $2, $3, $4, $5, $6, $7)
RETURNING *;

-- name: GetCalendarBookingsByDate :many
SELECT *
FROM calendar.bookings
WHERE "productID" = $1 AND $2::date >= "start"::date AND $2::date <= "end"::date;