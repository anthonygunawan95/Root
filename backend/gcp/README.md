# `gcp`
## Getting Started
1. Download the latest version of Docker.
2. Install `gcloud`.
```sh
# install the gcloud cli.
curl https://sdk.cloud.google.com | bash
# restart the shell.
exec -l $SHELL
# initialize gcloud.
gcloud init
```
3. Login `gcloud`.
```sh
gcloud auth login
```
4. Add `gcloud` to your docker registry.
```sh
gcloud auth configure-docker us-west1-docker.pkg.dev
```
5. Run `make deploy-staging` (or `production`) in either `auth` or `api`.


## Notes
1. Everything should be run in `us-west1`.
2. The cloud SQL database is running Postgres 16 and can be accessed locally by [`cloud-sql-proxy`](https://github.com/GoogleCloudPlatform/cloud-sql-proxy).
3. Cloud Run should have always have 1 machine always running, to avoid cold starts.
