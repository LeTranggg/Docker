# Node.js + PostgreSQL with Docker

This workspace contains a minimal example showing how to run a Node.js app and PostgreSQL with Docker Compose.

Files added/updated:
- `docker-compose.yml` - Compose definition for `app` (Node) and `db` (Postgres).
- `Dockerfile` - Builds the Node app image.
- `package.json` / `index.js` - Minimal Express app that connects to Postgres.
- `init.sql` - Database initialization script.
- `.env.example` - Example environment variables.

Quick start (PowerShell):

1. Copy `.env.example` to `.env` and update credentials if needed.

```powershell
cp .env.example .env
```

2. Build and start the stack (in this folder):

```powershell
docker compose up --build
```

3. Verify:
- Open http://localhost:3000/ — returns JSON with a timestamp.
- Open http://localhost:3000/users — returns seeded users from `init.sql`.

Stop and remove containers:

```powershell
docker compose down
```

Notes:
- The Postgres data is persisted using a named volume `db-data`.
- For development, `docker-compose.yml` mounts the project dir into the container so edits are picked up (install dev tools like `nodemon` if desired).
