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

CREATE TABLE store.products (
    "ID" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    storeID UUID NOT NULL REFERENCES store.stores("ID"),
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    type store.product_type NOT NULL,
    metadata JSONB DEFAULT '{}',
    isActive BOOLEAN DEFAULT true,
    createdAt TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
