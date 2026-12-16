
import React, { useState, useEffect } from 'react';

const API_URL = 'http://localhost:3001/api/tasks';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('medium');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function loadTasks() {
    try {
      setLoading(true);
      setError('');

      const response = await fetch(API_URL);
      if (!response.ok) throw new Error('Failed to load tasks');

      const data = await response.json();
      setTasks(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTasks();
  }, []);

  async function createTask(e) {
    e.preventDefault();

    try {
      setError('');

      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          description,
          priority,
          status: 'pending'
        })
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Could not create task');
      }

      setTitle('');
      setDescription('');
      setPriority('medium');
      await loadTasks();
    } catch (err) {
      setError(err.message);
    }
  }

  async function completeTask(task) {
    try {
      setError('');

      const response = await fetch(`${API_URL}/${task.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...task,
          status: 'completed'
        })
      });

      if (!response.ok) throw new Error('Could not update task');

      await loadTasks();
    } catch (err) {
      setError(err.message);
    }
  }

  async function deleteTask(id) {
    try {
      setError('');

      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
      });

      if (!response.ok) throw new Error('Could not delete task');

      await loadTasks();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main style={{ maxWidth: 900, margin: '40px auto', padding: 20, fontFamily: 'Arial' }}>
      <h1>Task Management</h1>

      <form onSubmit={createTask}>
        <h2>Create Task</h2>

        <input
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="Task title"
          required
        />

        <input
          value={description}
          onChange={e => setDescription(e.target.value)}
          placeholder="Description"
        />

        <select
          value={priority}
          onChange={e => setPriority(e.target.value)}
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>

        <button type="submit">Add Task</button>
      </form>

      <h2>Task List</h2>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {loading ? (
        <p>Loading tasks...</p>
      ) : tasks.length === 0 ? (
        <p>No tasks available.</p>
      ) : (
        tasks.map(task => (
          <div key={task.id} style={{
            border: '1px solid #ccc',
            padding: 12,
            marginBottom: 10
          }}>
            <h3>{task.title}</h3>
            <p>Status: {task.status}</p>
            <p>Priority: {task.priority}</p>

            {task.status !== 'completed' && (
              <button onClick={() => completeTask(task)}>
                Mark Completed
              </button>
            )}

            <button onClick={() => deleteTask(task.id)}>
              Delete
            </button>
          </div>
        ))
      )}
    </main>
  );
}

