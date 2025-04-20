# Run Hasura locally

```
docker compose down && docker compose up -d
```

After Docker containers are up,

```
hasura console --admin-secret='hasura-admin-secret' --project ./hasura
```

## Apply migration

```
hasura migrate apply --endpoint='https://hasura-883458651666.asia-southeast2.run.app/' --project ./hasura
```

## Apply metadata

```
hasura metadata apply --endpoint='https://hasura-883458651666.asia-southeast2.run.app/' --project ./hasura
```
