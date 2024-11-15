CREATE SCHEMA IF NOT EXISTS store;

CREATE TABLE store.stores (
    "ID" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    creatorID UUID NOT NULL REFERENCES oauth.users("ID"),
    name VARCHAR(255) NOT NULL,
    description TEXT,
    slug VARCHAR(255) UNIQUE NOT NULL,
    settings JSONB DEFAULT '{}',
    isActive BOOLEAN DEFAULT true,
    createdAt TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
