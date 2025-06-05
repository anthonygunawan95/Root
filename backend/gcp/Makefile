PROJECT_ID=root-creator-project
REGION=asia-southeast2

TAG="${REGION}-docker.pkg.dev/${PROJECT_ID}/${NAME}/${NAME}"

# Default Dockerfile path is current directory
DOCKERFILE_PATH ?= .
# Default Dockerfile name is Dockerfile
DOCKERFILE_NAME ?= Dockerfile

_deploy:
	# create a new build, targeting 64-bit linux, using the last known build as a cache.
	docker build --tag ${TAG} --platform linux/amd64 -f ${DOCKERFILE_PATH}/${DOCKERFILE_NAME} .
	
	# push the new build.
	docker push ${TAG}

	# deploy the new build.
	gcloud run deploy ${NAME} --image=${TAG}:latest --region=${REGION}

_deploy-job:
	docker build --tag ${TAG} --platform linux/amd64 -f ${DOCKERFILE_PATH}/${DOCKERFILE_NAME} .
	docker push ${TAG}
	gcloud run services update ${NAME} --image=${TAG}:latest --region=${REGION}
	
_deploy-windows:
	@echo Building for Linux...
	set GOOS=linux& set GOARCH=amd64& go build -o main
	docker build -t ${TAG} -f ${DOCKERFILE_PATH}/${DOCKERFILE_NAME} .
	docker push ${TAG}
	gcloud run deploy ${NAME} --image=${TAG}:latest --region=${REGION}

_auth:
	gcloud auth login
	gcloud auth application-default login
	gcloud auth configure-docker ${REGION}-docker.pkg.dev
	gcloud config set project "${PROJECT_ID}"
