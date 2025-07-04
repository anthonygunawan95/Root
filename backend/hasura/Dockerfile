FROM hasura/graphql-engine:v2.22.0.cli-migrations-v3

# Copy migrations and metadata
COPY ./hasura/migrations /hasura-migrations
COPY ./hasura/metadata /hasura-metadata

# Explicitly set the entrypoint to run the graphql-engine
ENTRYPOINT ["graphql-engine"]

# Default command arguments
CMD ["serve", "--enable-console"]