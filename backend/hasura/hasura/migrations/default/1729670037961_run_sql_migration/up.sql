CREATE TYPE store.product_type AS ENUM ('calendar', 'course', 'chat', 'qa', 'content');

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
