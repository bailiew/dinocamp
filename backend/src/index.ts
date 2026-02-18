import express from 'express';
import cors from 'cors';
import pool from './db/connection.js';

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server is running' });
});

// Test database connection endpoint
app.get('/api/test-db', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW()');
    res.json({ 
      status: 'success', 
      message: 'Database connection successful',
      timestamp: result.rows[0].now 
    });
  } catch (error) {
    console.error('Database connection error:', error);
    res.status(500).json({ 
      status: 'error', 
      message: 'Database connection failed',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// Get all users endpoint
app.get('/api/users', async (req, res) => {
  try {
    const result = await pool.query('SELECT id, name, email, username FROM users ORDER BY id');
    res.json({ status: 'success', data: result.rows });
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ 
      status: 'error', 
      message: 'Failed to fetch users',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// Update username endpoint
app.patch('/api/users/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    const username = typeof req.body?.username === 'string' ? req.body.username.trim() : '';

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        status: 'error',
        message: 'Invalid user id',
      });
    }

    if (!username) {
      return res.status(400).json({
        status: 'error',
        message: 'Username is required',
      });
    }

    const result = await pool.query(
      `
      UPDATE users
      SET username = $1, updated_at = CURRENT_TIMESTAMP
      WHERE id = $2
      RETURNING id, name, email, username
      `,
      [username, id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({
        status: 'error',
        message: 'User not found',
      });
    }

    return res.json({ status: 'success', data: result.rows[0] });
  } catch (error) {
    if (
      typeof error === 'object' &&
      error !== null &&
      'code' in error &&
      error.code === '23505'
    ) {
      return res.status(409).json({
        status: 'error',
        message: 'Username already exists',
      });
    }

    console.error('Error updating username:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to update username',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
