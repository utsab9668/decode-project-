import express from 'express';
import cors from 'cors';

const app = express();
const port = process.env.PORT || 4300;

app.use(cors());
app.use(express.json());

let expenses = [
  { id: 'e1', category: 'Food', amount: 92.5, date: '2026-05-10', notes: 'Groceries' },
  { id: 'e2', category: 'Utilities', amount: 120.0, date: '2026-05-08', notes: 'Electricity bill' },
];

app.get('/api/expense/list', (_req, res) => res.json({ expenses }));

app.post('/api/expense/create', (req, res) => {
  const expense = { id: `e${Date.now()}`, ...req.body };
  expenses.push(expense);
  res.status(201).json({ expense });
});

app.put('/api/expense/update/:id', (req, res) => {
  expenses = expenses.map((item) => (item.id === req.params.id ? { ...item, ...req.body } : item));
  res.json({ success: true });
});

app.delete('/api/expense/delete/:id', (req, res) => {
  expenses = expenses.filter((item) => item.id !== req.params.id);
  res.json({ success: true });
});

app.listen(port, () => {
  console.log(`Expense service running on http://localhost:${port}`);
});
