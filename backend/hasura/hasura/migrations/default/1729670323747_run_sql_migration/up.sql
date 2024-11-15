CREATE TABLE content.calendar_slots (
    "ID" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    productID UUID NOT NULL REFERENCES store.stores("ID"),
    startTime TIMESTAMP WITH TIME ZONE NOT NULL,
    endTime TIMESTAMP WITH TIME ZONE NOT NULL,
    isBooked BOOLEAN DEFAULT false,
    zoomMeetingID VARCHAR(255),
    zoomMeetingUrl TEXT
);

CREATE TABLE content.course_details (
    "ID" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    productID UUID NOT NULL REFERENCES store.stores("ID"),
    title VARCHAR(255) NOT NULL,
    description TEXT,
    durationMinutes INTEGER,
    level VARCHAR(50)
);

CREATE TABLE content.course_sections (
    "ID" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    courseID UUID NOT NULL REFERENCES content.course_details("ID"),
    title VARCHAR(255) NOT NULL,
    contentUrl TEXT,
    orderIndex INTEGER NOT NULL
);
