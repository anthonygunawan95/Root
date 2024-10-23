CREATE TABLE analytics.store_metrics (
    "ID" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    storeID UUID NOT NULL REFERENCES store.stores("ID"),
    date DATE NOT NULL,
    views INTEGER DEFAULT 0,
    orders INTEGER DEFAULT 0,
    revenue DECIMAL(10,2) DEFAULT 0,
    metrics JSONB DEFAULT '{}',
    UNIQUE(storeID, date)
);
