import express from 'express';
import cors from 'cors';
import { createProxyMiddleware } from 'http-proxy-middleware';

const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

const proxy = (target: string, service: string) =>
  createProxyMiddleware({
    target,
    changeOrigin: true,
    pathRewrite: (path) => `/api/${service}${path}`,
  });

app.use('/auth', proxy('http://localhost:4100', 'auth'));
app.use('/trading', proxy('http://localhost:4200', 'trading'));
app.use('/expense', proxy('http://localhost:4300', 'expense'));
app.use('/ai', proxy('http://localhost:4400', 'ai'));
app.use('/notification', proxy('http://localhost:4500', 'notification'));
app.use('/analytics', proxy('http://localhost:4600', 'analytics'));

app.get('/', (req, res) => {
  res.json({ message: 'FinMate API Gateway is online' });
});

app.listen(port, () => {
  console.log(`API Gateway running on http://localhost:${port}`);
});
