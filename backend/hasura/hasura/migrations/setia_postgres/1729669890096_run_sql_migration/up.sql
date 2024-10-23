CREATE TYPE oauth.userRole AS ENUM ('creator', 'user');
CREATE TYPE store.productType AS ENUM ('calendar', 'course', 'chat', 'qa', 'content');
CREATE TYPE payments.paymentStatus AS ENUM ('pending', 'processing', 'completed', 'failed', 'refunded');

CREATE TABLE store.products (
    "ID" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    storeID UUID NOT NULL REFERENCES store.stores("ID"),
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    type store.productType NOT NULL,
    metadata JSONB DEFAULT '{}',
    isActive BOOLEAN DEFAULT true,
    createdAt TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
