import { once } from 'node:events';
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  countPendingTasks,
  getCompletedTasks
} from '../src/taskUtils.js';

test('counts pending tasks correctly', () => {
  const tasks = [
    { id: 1, status: 'completed' },
    { id: 2, status: 'pending' },
    { id: 3, status: 'pending' },
    { id: 4, status: 'completed' }
  ];

  assert.equal(countPendingTasks(tasks), 2);
});

test('returns completed tasks without modifying other task statuses', () => {
  const tasks = [
    { id: 1, status: 'completed' },
    { id: 2, status: 'pending' }
  ];

  const result = getCompletedTasks(tasks);

  assert.equal(result.length, 1);
  assert.equal(tasks[1].status, 'pending');
});
test('POST /api/tasks returns 400 when title is missing', async () => {
  process.env.NODE_ENV = 'test';
  const { default: app } = await import('../src/server.js');

  const server = app.listen(0);
  await once(server, 'listening');

  try {
    const port = server.address().port;

    const response = await fetch(`http://127.0.0.1:${port}/api/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({})
    });

    assert.equal(response.status, 400);
    assert.deepEqual(await response.json(), {
      error: 'Title is required'
    });
  } finally {
    server.close();
    await once(server, 'close');
  }
});

// 
// 
// 
// git status  AFTER
// git commit -m "Complete full-stack task management assessment"
// git push -u origin main
