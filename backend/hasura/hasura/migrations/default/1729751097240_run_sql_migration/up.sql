CREATE TABLE profile.social_links (
    "ID" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    userID UUID NOT NULL REFERENCES oauth.users("ID") ON DELETE CASCADE,
    platform VARCHAR(50) NOT NULL,  -- 'twitter', 'instagram', etc.
    username VARCHAR(255) NOT NULL,
    url VARCHAR(255),
    isVerified BOOLEAN DEFAULT false,
    createdAt TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(userID, platform)
);
