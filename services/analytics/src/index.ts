import express from 'express';
import cors from 'cors';

const app = express();
const port = process.env.PORT || 4600;

app.use(cors());
app.use(express.json());

app.get('/api/analytics/overview', (_req, res) => {
  res.json({
    users: 12842,
    trades: 3481,
    fraudAlerts: 2,
    revenue: 89240,
  });
});

app.get('/api/analytics/fraud', (_req, res) => {
  res.json({
    alerts: [
      { id: 'f1', description: 'Unusual withdrawal activity', risk: 'high' },
      { id: 'f2', description: 'New device sign-in flagged', risk: 'medium' },
    ],
  });
});

app.listen(port, () => {
  console.log(`Analytics service running on http://localhost:${port}`);
});
