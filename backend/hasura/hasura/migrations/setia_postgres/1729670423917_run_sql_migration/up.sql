CREATE TYPE payments.payment_status AS ENUM ('pending', 'processing', 'completed', 'failed', 'refunded');

CREATE TABLE payments.orders (
    "ID" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    userID UUID NOT NULL REFERENCES oauth.users("ID"),
    productID UUID NOT NULL REFERENCES store.products("ID"),
    calendarSlotID UUID REFERENCES content.calendar_slots("ID"),
    amount DECIMAL(10,2) NOT NULL,
    paymentProvider VARCHAR(50) NOT NULL,
    paymentStatus payments.payment_status NOT NULL DEFAULT 'pending',
    paymentDetails JSONB DEFAULT '{}',
    createdAt TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE payments.subscription_plans (
    "ID" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    userID UUID NOT NULL REFERENCES oauth.users("ID"),
    storeID UUID NOT NULL REFERENCES store.stores("ID"),
    startDate TIMESTAMP WITH TIME ZONE NOT NULL,
    endDate TIMESTAMP WITH TIME ZONE,
    status VARCHAR(50) NOT NULL,
    UNIQUE(userID, storeID)
);

CREATE TABLE payments.withdrawal_requests (
    "ID" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    creatorID UUID NOT NULL REFERENCES oauth.users("ID"),
    amount DECIMAL(10,2) NOT NULL,
    status VARCHAR(50) NOT NULL,
    bankAccount JSONB NOT NULL,
    createdAt TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
