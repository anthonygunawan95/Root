-- fundraising
-- name: CreateFundraisingCampaign :one
INSERT INTO fundraising.campaigns (
    "title",
    "description",
    "productID",
    "creatorID",
    "amount",
    "deadline",
    "imageURL"
)
VALUES ($1, $2, $3, $4, $5, $6, $7)
RETURNING *;

-- name: UpdateFundraisingCampaign :one
UPDATE fundraising.campaigns
SET "title" = $2, "description" = $3, "amount" = $4, "deadline" = $5, "imageURL" = $6
WHERE "ID" = $1 AND "creatorID" = $7
RETURNING *;

-- name: GetFundraisingCampaign :one
SELECT * FROM fundraising.campaigns
WHERE "ID" = $1 AND "creatorID" = $2;

-- name: GetFundraisingCampaigns :many
SELECT * FROM fundraising.campaigns
WHERE "creatorID" = $1;

-- name: CreateFundraisingContribution :one
INSERT INTO fundraising.contributions (
    "campaignID",
    "amount",
    "userEmail",
    "isAnonymous",
    "message"
)
VALUES ($1, $2, $3, $4, $5)
RETURNING *;

-- name: GetFundraisingContributions :many
SELECT * FROM fundraising.contributions
WHERE "campaignID" = $1;