# MySQL 8 image with the DishIT schema and test data baked in.
# Scripts in /docker-entrypoint-initdb.d run in alphabetical order,
# but ONLY the first time the container starts with an empty data directory.
FROM mysql:8.0

COPY init/ /docker-entrypoint-initdb.d/
