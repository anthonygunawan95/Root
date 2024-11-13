-- content
-- name: CreateCalendarSlots :exec
INSERT INTO content.calendar_slots
    ("productID", "startTime", "endTime", "isBooked", "googleMeetURL")
VALUES
    ($1, $2, $3, $4, $5);