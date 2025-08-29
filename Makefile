PROJECT_ID = root-creator-project

auth:
	gcloud auth login
	gcloud auth application-default login
	gcloud config set project $(PROJECT_ID)

deploy-api:
	cd backend/api && make deploy-production

deploy-api-windows:
	cd backend/api && make deploy-production-windows

deploy-dashboard:
	cd frontend/store-manager && pnpm build && npx wrangler pages publish ./build --branch main

deploy-store:
	cd frontend/store && pnpm build && npx wrangler pages publish ./build --branch main

deploy-viewer:
	cd frontend/viewer && pnpm build && npx wrangler pages publish ./build --branch main

deploy-hasura-prod:
	./backend/hasura/deploy.sh

update-hasura-prod:
	./backend/hasura/update.sh