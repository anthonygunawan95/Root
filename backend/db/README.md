# DB queries

Query files are separated depending on the DB schema names to keep things cleaner.

## Add/update queries

After adding or updating queries in `queries/*.sql` run

```
sh update_schema.sh && sqlc generate
```
