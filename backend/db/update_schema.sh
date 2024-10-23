#!/bin/bash

# Specify the desired image and container name
IMAGE="postgres:13"
NAME="setia_postgres"

# Find the container ID based on image and name
CONTAINER_ID=$(docker ps --filter "ancestor=$IMAGE" --filter "name=$NAME" --format "{{.ID}}" | head -n 1)

if [ -z "$CONTAINER_ID" ]; then
    echo "Container with image $IMAGE and name $NAME not found."
    exit 1
fi

echo "Found container: $CONTAINER_ID"

# Execute pg_dump to dump the schema of the database
docker exec -t $CONTAINER_ID pg_dump -U postgres -s postgres > schema.sql

echo "Schema dumped to schema.sql"