# Root Creator Monorepo

## Current system for Root Creator.

![Root Creator Architecture Diagram](./files/diagram.png)

## Frontend

Frontend makes GraphQL queries to Hasura and Hasura will either process the queries or routes the request to API

### Store

`frontend/store` is the user-facing store.

### Creator Dashboard

`frontend/store-manager` is the creator-facing dashboard to manage products.

## Backend

### API

`backend/api` is the API backend in Go. Deployed in `https://api-1-883458651666.asia-southeast2.run.app/`.

### Hasura

`backend/hasura` is hosted in `https://hasura-883458651666.asia-southeast2.run.app/console`
