import express from 'express';
import cors from 'cors';
import http from 'http';
import { Server } from 'socket.io';

const app = express();
const port = process.env.PORT || 4200;
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: process.env.FRONTEND_URL || 'http://localhost:3000' } });

/** Sample NEPSE-listed symbols (Nepal Stock Exchange) */
const nepseStocks = [
  { symbol: 'NABIL', name: 'Nabil Bank', price: 1245, change: 1.8 },
  { symbol: 'NICL', name: 'NIC Asia Bank', price: 892, change: -0.6 },
  { symbol: 'NTC', name: 'Nepal Telecom', price: 915, change: 2.1 },
  { symbol: 'NHPC', name: 'NHPC', price: 312, change: 0.9 },
  { symbol: 'GBIME', name: 'Global IME Bank', price: 278, change: -1.2 },
  { symbol: 'HIDCL', name: 'HIDCL', price: 356, change: 1.4 },
];

app.use(cors());
app.use(express.json());

app.get('/api/trading/markets', (_req, res) => {
  res.json({
    exchange: 'NEPSE',
    currency: 'NPR',
    stocks: nepseStocks,
  });
});

app.post('/api/trading/order', (req, res) => {
  const order = req.body;
  res.status(201).json({ message: 'NEPSE order received', order });
});

io.on('connection', (socket) => {
  console.log('Trading socket connected', socket.id);
  const sample = nepseStocks[0];
  socket.emit('price-update', {
    exchange: 'NEPSE',
    symbol: sample.symbol,
    price: sample.price,
    change: sample.change,
    currency: 'NPR',
  });
});

server.listen(port, () => {
  console.log(`Trading service running on http://localhost:${port}`);
});
