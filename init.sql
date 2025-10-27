-- init.sql: run once at container startup to create example table
CREATE TABLE IF NOT EXISTS users (
  id serial PRIMARY KEY,
  name varchar(100) NOT NULL
);

INSERT INTO users (name) VALUES ('Alice') ON CONFLICT DO NOTHING;
INSERT INTO users (name) VALUES ('Bob') ON CONFLICT DO NOTHING;
