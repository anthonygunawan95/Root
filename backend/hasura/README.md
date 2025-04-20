# Run Hasura locally

```
docker compose down && docker compose up -d
```

After Docker containers are up,

```
hasura console --admin-secret='hasura-admin-secret' --project ./hasura
```
