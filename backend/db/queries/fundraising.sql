-- fundraising
-- name: CreateFundraisingCampaign :one
INSERT INTO fundraising.campaigns (
    "title",
    "description",
    "productID",
    "creatorID",
    "amount",
    "deadline",
    "imageURL",
    "status"
)
VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
RETURNING *;

-- name: UpdateFundraisingCampaign :one
UPDATE fundraising.campaigns
SET "title" = $3, "description" = $4, "amount" = $5, "deadline" = $6, "imageURL" = $7, "status" = $8
WHERE "ID" = $1 AND "creatorID" = $2
RETURNING *;

-- name: UpdateFundraisingCampaignStatus :exec
UPDATE fundraising.campaigns
SET "status" = $2
WHERE "ID" = $1 AND "creatorID" = $3
RETURNING *;

-- name: GetFundraisingCampaign :one
SELECT * FROM fundraising.campaigns
WHERE "ID" = $1;

-- name: GetFundraisingCampaigns :many
SELECT * FROM fundraising.campaigns
WHERE "creatorID" = $1;

-- name: GetFundraisingCampaignByStatus :many
SELECT *
FROM fundraising.campaigns
WHERE "status" = $1;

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