## Root API

Run `api`

```
./run.sh
```

### Generate GraphQL Code

```
go run github.com/99designs/gqlgen generate
```

or install `gqlgen` globally and do

```
gql generate
```

**Note:**: Use go version `1.23.7` to generate the graphql code. Later version will not work, need to fix this later. Use GVM to install different version of Go.

### Deployment

```
make auth && make deploy_production
```

### Staging instances (COMING SOON!)

```
make deploy_staging
```
