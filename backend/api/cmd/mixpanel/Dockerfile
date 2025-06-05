FROM golang:1.23-alpine

# set the work directory to `/api`.
WORKDIR /api

# copy the source.
COPY . .

RUN mv db_temp ../db

# download the dependencies.
RUN go mod download

# set the work directory to `/cmd/mixpanel`.
WORKDIR /api/cmd/mixpanel

# build api.
RUN go build -o mixpanel

# Ensure the binary is executable
RUN chmod +x mixpanel

# run api.
ENTRYPOINT ./mixpanel --mixpanel-project-id=$MIXPANEL_PROJECT_ID --mixpanel-secret=$MIXPANEL_SECRET --mixpanel-username=$MIXPANEL_USERNAME --postgres-url=$POSTGRES_URL