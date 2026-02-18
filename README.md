# Dino Camp Roster

A full-stack web app for Dino Camp participants and staff.

Participants can view the camp roster and edit their usernames, and those edits are saved to PostgreSQL so they persist after refresh/reload.

## What this project does

- Displays enrolled Dino Camp participants in a simple roster UI
- Lets users edit usernames directly from the frontend
- Persists username updates through the backend API into Postgres
- Loads live participant data from the database (no hardcoded frontend data)
- Provides a clear split between frontend, backend, and database scripts

## Project Structure

```
.
├── frontend/     # React + TypeScript frontend application
├── backend/      # Express + TypeScript backend server
└── db/          # Database schema and seed files
```

## Setup

### Database Setup

1. Create a PostgreSQL database named `dinocamp`:
   ```bash
   createdb dinocamp
   ```

2. Run the schema to create tables:
   ```bash
   psql -d dinocamp -f db/schema.sql
   ```

3. (Optional) Seed the database with sample data:
   ```bash
   psql -d dinocamp -f db/seed.sql
   ```

The `users` table includes:
- `id`
- `name`
- `email`
- `username`
- timestamps (`created_at`, `updated_at`)

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Copy `.env.example` to `.env` in the root directory and update with your database credentials:
   ```bash
   cp ../.env.example ../.env
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

The backend server will run on `http://localhost:3001` by default.

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   # or if using Bun:
   bun install
   ```

3. Start the development server:
   ```bash
   npm run dev
   # or if using Bun:
   bun run dev
   ```

The frontend will run on `http://localhost:8080` by default.

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
# Recommended connection string
DATABASE_URL=postgresql://postgres:your_password_here@localhost:5432/dinocamp

# Optional alternative (individual vars)
# DB_HOST=localhost
# DB_PORT=5432
# DB_NAME=dinocamp
# DB_USER=postgres
# DB_PASSWORD=your_password_here

PORT=3001
```

See `.env.example` for reference.

## API Endpoints

- `GET /health` - Health check endpoint
- `GET /api/test-db` - Test database connection
- `GET /api/users` - Get all campers/users
- `PATCH /api/users/:id` - Update a user's username

## Typical flow

1. Backend reads users from Postgres (`/api/users`)
2. Frontend renders each camper card from API data
3. User edits a username in the UI
4. Frontend sends `PATCH /api/users/:id`
5. Backend updates Postgres, so changes remain after reload
