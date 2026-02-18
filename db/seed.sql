-- Seed users table with 4 sample rows
INSERT INTO users (email, name, username) VALUES
    ('alice@example.com', 'Alice Johnson', 'alicej'),
    ('bob@example.com', 'Bob Smith', 'bobsmith'),
    ('charlie@example.com', 'Charlie Brown', 'charlieb'),
    ('diana@example.com', 'Diana Prince', 'dianap')
ON CONFLICT (email) DO UPDATE
SET
    name = EXCLUDED.name,
    username = EXCLUDED.username,
    updated_at = CURRENT_TIMESTAMP;
