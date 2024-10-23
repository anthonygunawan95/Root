CREATE TABLE content.calendarslots (
    "ID" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    productID UUID NOT NULL REFERENCES store.products("ID"),
    startTime TIMESTAMP WITH TIME ZONE NOT NULL,
    endTime TIMESTAMP WITH TIME ZONE NOT NULL,
    isBooked BOOLEAN DEFAULT false,
    zoomMeetingID VARCHAR(255),
    zoomMeetingUrl TEXT
);
