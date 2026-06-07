import express from 'express';
import cors from 'cors';
import http from 'http';
import { Server } from 'socket.io';

const app = express();
const port = process.env.PORT || 4500;
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: process.env.FRONTEND_URL || 'http://localhost:3000' } });

app.use(cors());
app.use(express.json());

app.post('/api/notification/send', (req, res) => {
  const { title, message } = req.body;
  io.emit('notification', { title, message, timestamp: new Date().toISOString() });
  res.json({ success: true });
});

io.on('connection', (socket) => {
  console.log('Notification socket connected', socket.id);
});

server.listen(port, () => {
  console.log(`Notification service running on http://localhost:${port}`);
});
