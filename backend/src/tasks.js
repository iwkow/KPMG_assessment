import { Router } from 'express';
// TODO (Junior): Implement GET /, GET /:id, POST /, PUT /:id, DELETE /:id.
// TODO (Senior): Implement filtering/pagination and authorization; use database-backed data.
// Use parameterized queries with pool from ./db.js.


import { pool } from './db.js';

export const tasksRouter = Router();

const fields = `
  TaskID AS id,
  Title AS title,
  Description AS description,
  Status AS status,
  Priority AS priority,
  CreatedAt AS "createdAt"
`;

// GET all tasks
tasksRouter.get('/', async (req, res, next) => {
  try {
    const result = await pool.query(
      `SELECT ${fields} FROM Tasks ORDER BY TaskID`
    );
    res.status(200).json(result.rows);
  } catch (error) {
    next(error);
  }
});

// GET task by ID
tasksRouter.get('/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: 'Invalid task ID' });
    }

    const result = await pool.query(
      `SELECT ${fields} FROM Tasks WHERE TaskID = $1`,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Task not found' });
    }

    res.status(200).json(result.rows[0]);
  } catch (error) {
    next(error);
  }
});

// POST create task
tasksRouter.post('/', async (req, res, next) => {
  try {
    const { title, description, status, priority } = req.body;

    if (typeof title !== 'string' || !title.trim()) {
      return res.status(400).json({ error: 'Title is required' });
    }

    const result = await pool.query(
      `INSERT INTO Tasks (Title, Description, Status, Priority)
       VALUES ($1, $2, $3, $4)
       RETURNING ${fields}`,
      [
        title.trim(),
        description ?? null,
        status ?? 'pending',
        priority ?? 'medium'
      ]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    next(error);
  }
});

// PUT update task
tasksRouter.put('/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const { title, description, status, priority } = req.body;

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: 'Invalid task ID' });
    }

    if (typeof title !== 'string' || !title.trim()) {
      return res.status(400).json({ error: 'Title is required' });
    }

    const result = await pool.query(
      `UPDATE Tasks
       SET Title = $1, Description = $2, Status = $3, Priority = $4
       WHERE TaskID = $5
       RETURNING ${fields}`,
      [title.trim(), description ?? null, status ?? 'pending',
       priority ?? 'medium', id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Task not found' });
    }

    res.status(200).json(result.rows[0]);
  } catch (error) {
    next(error);
  }
});

// DELETE task
tasksRouter.delete('/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: 'Invalid task ID' });
    }

    const result = await pool.query(
      'DELETE FROM Tasks WHERE TaskID = $1 RETURNING TaskID',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Task not found' });
    }

    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

