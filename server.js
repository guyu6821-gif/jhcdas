const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

const PORT = process.env.PORT || 3000;

// In-memory storage for messages (persists during server runtime)
let messages = [];

// Admin credentials
const ADMIN_USER = 'FATİMƏ1618';
const ADMIN_PASS = 'majorursa0618';

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Route: Main page (splash + login flow)
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Route: Admin panel page
app.get('/admin', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'admin.html'));
});

// API: Submit a message (name + secret message)
app.post('/api/message', (req, res) => {
  const { name, message } = req.body;
  if (!name || !message) {
    return res.status(400).json({ error: 'Ad və mesaj tələb olunur' });
  }

  const newMsg = {
    id: uuidv4(),
    name: name.trim(),
    message: message.trim(),
    timestamp: new Date().toISOString(),
    date: new Date().toLocaleString('az-AZ', {
      timeZone: 'Asia/Baku',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    })
  };

  messages.push(newMsg);

  // Emit to all admin panel clients
  io.emit('new_message', newMsg);

  console.log(`[YENİ MESAJ] Ad: ${newMsg.name} | Mesaj: ${newMsg.message} | Vaxt: ${newMsg.date}`);

  res.json({ success: true, message: 'Mesaj göndərildi' });
});

// API: Admin login
app.post('/api/admin/login', (req, res) => {
  const { username, password } = req.body;
  if (username === ADMIN_USER && password === ADMIN_PASS) {
    return res.json({ success: true });
  }
  return res.status(401).json({ error: 'Yanlış istifadəçi adı və ya şifrə' });
});

// API: Get all messages (admin only - basic auth check via body)
app.post('/api/admin/messages', (req, res) => {
  const { username, password } = req.body;
  if (username === ADMIN_USER && password === ADMIN_PASS) {
    return res.json({ success: true, messages: messages });
  }
  return res.status(401).json({ error: 'İcazəsiz giriş' });
});

// API: Clear all messages (admin only)
app.post('/api/admin/clear', (req, res) => {
  const { username, password } = req.body;
  if (username === ADMIN_USER && password === ADMIN_PASS) {
    messages = [];
    io.emit('messages_cleared');
    return res.json({ success: true });
  }
  return res.status(401).json({ error: 'İcazəsiz giriş' });
});

// Socket.IO
io.on('connection', (socket) => {
  console.log(`[SOCKET] Qoşuldu: ${socket.id}`);

  // Admin subscribes to receive messages
  socket.on('admin_subscribe', (data) => {
    const { username, password } = data;
    if (username === ADMIN_USER && password === ADMIN_PASS) {
      socket.join('admin_room');
      socket.emit('auth_success', { messages });
      console.log(`[ADMIN] Admin qoşuldu: ${socket.id}`);
    } else {
      socket.emit('auth_error', { error: 'İcazəsiz giriş' });
    }
  });

  socket.on('disconnect', () => {
    console.log(`[SOCKET] Ayrıldı: ${socket.id}`);
  });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`[SERVER] Server işə düşdü: http://0.0.0.0:${PORT}`);
  console.log(`[SERVER] Admin panel: http://0.0.0.0:${PORT}/admin`);
});
