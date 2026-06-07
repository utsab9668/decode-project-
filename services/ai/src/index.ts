import express from 'express';
import cors from 'cors';

const app = express();
const port = process.env.PORT || 4400;

app.use(cors());
app.use(express.json());

app.post('/api/ai/chat', (req, res) => {
  const { message } = req.body;
  const reply = `AI insight for: ${message}. Review portfolio allocations and update savings goals.`;
  res.json({ reply, recommendations: ['Diversify into renewable ETFs', 'Increase cash buffer by 8%'] });
});

app.get('/api/ai/insights', (_req, res) => {
  res.json({ insights: ['Reduce trading fees by switching to limit orders', 'Allocate 15% to short-term bond funds'] });
});

app.listen(port, () => {
  console.log(`AI service running on http://localhost:${port}`);
});
