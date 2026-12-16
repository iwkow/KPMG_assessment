import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { tasksRouter } from './tasks.js';
const app = express();
app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());
app.get('/health', (_req,res) => res.json({ ok: true }));
app.use('/api/tasks', tasksRouter);
// TODO (Senior): Mount authentication and user-task routes here.


app.use((req, res) => res.status(404).json({ error: 'Route not found' }));

app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ error: 'Invalid JSON' });
  }

  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

const port = Number(process.env.PORT || 3001);

if (process.env.NODE_ENV !== 'test') {
  app.listen(port, () => console.log(`Backend listening on ${port}`));
}

export default app;