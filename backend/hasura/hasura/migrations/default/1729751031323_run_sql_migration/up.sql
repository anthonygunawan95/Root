CREATE TABLE profile.user_profiles (
    "ID" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    userID UUID NOT NULL REFERENCES oauth.users("ID") ON DELETE CASCADE,
    bio TEXT,
    location VARCHAR(255),
    website VARCHAR(255),
    avatarUrl VARCHAR(255),
    bannerUrl VARCHAR(255),
    phoneNumber VARCHAR(20),
    dateOfBirth DATE,
    gender VARCHAR(50),
    createdAt TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(userID)
);
