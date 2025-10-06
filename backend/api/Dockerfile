FROM golang:1.23-alpine

# set the work directory to `/api`.
WORKDIR /api

# copy the source.
COPY . .

RUN mv db_temp ../db

# download the dependencies.
RUN go mod download

# build api.
RUN go build -o api

# run api.
ENTRYPOINT /api/api --postgres-url=$POSTGRES_URL --jwt-secret=$JWT_SECRET --hasura-url=$HASURA_URL --port=8080 --log-mode=json --google-project-id=$GOOGLE_PROJECT_ID --google-cred-key=$GOOGLE_CRED_KEY --sendgrid-secret=$SENDGRID_SECRET --sendgrid-order-status-template-id=$SENDGRID_ORDER_STATUS_TEMPLATE_ID --sendgrid-creator-calendar-invite-template-id=$SENDGRID_CREATOR_CALENDAR_INVITE_TEMPLATE_ID --clerk-issuer=$CLERK_ISSUER --sendgrid-withdrawal-otp-template-id=$SENDGRID_WITHDRAWAL_OTP_TEMPLATE_ID