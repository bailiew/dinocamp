-- Create users table
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    username VARCHAR(50) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Ensure username column exists for already-created databases
ALTER TABLE users
ADD COLUMN IF NOT EXISTS username VARCHAR(50);

-- Backfill username values from email for existing rows
UPDATE users
SET username = split_part(email, '@', 1)
WHERE username IS NULL;

-- Ensure username is required after backfill
ALTER TABLE users
ALTER COLUMN username SET NOT NULL;

-- Create index on email for faster lookups
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE UNIQUE INDEX IF NOT EXISTS idx_users_username ON users(username);
