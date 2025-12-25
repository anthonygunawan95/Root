-- fundraising
-- name: CreateFundraisingCampaign :one
INSERT INTO fundraising.campaigns (
    "title",
    "productID",
    "creatorID",
    "amount",
    "deadline",
    "status"
)
VALUES ($1, $2, $3, $4, $5, $6)
RETURNING *;

-- name: UpdateFundraisingCampaign :one
UPDATE fundraising.campaigns
SET "title" = $3, "amount" = $4, "deadline" = $5, "status" = $6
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
    "message",
    "paymentOrderID"
)
VALUES ($1, $2, $3, $4, $5, $6)
RETURNING *;

-- name: GetFundraisingContributions :many
SELECT * FROM fundraising.contributions
WHERE "campaignID" = $1;