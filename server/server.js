const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');
const jwt = require('jsonwebtoken');

const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const messageRoutes = require('./routes/messages');
const Message = require('./models/Message');
const User = require('./models/User');
const { MONGO_URI, PORT, JWT_SECRET, CLIENT_ORIGIN } = require('./config');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: CLIENT_ORIGIN === '*' ? '*' : [CLIENT_ORIGIN], methods: ['GET','POST'] }
});

app.use(cors({ origin: CLIENT_ORIGIN === '*' ? '*' : [CLIENT_ORIGIN], credentials: true }));
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/messages', messageRoutes);

mongoose.connect(MONGO_URI).then(() => console.log('MongoDB connected')).catch(e => console.error(e));

// Map to store userId -> socketId
const onlineUsers = new Map();

io.use((socket, next) => {
  const token = socket.handshake.auth?.token;
  if (!token) return next(new Error('No token'));
  try {
    const user = jwt.verify(token, JWT_SECRET);
    socket.user = user;
    next();
  } catch (e) {
    next(new Error('Invalid token'));
  }
});

io.on('connection', (socket) => {
  const userId = socket.user.id;
  onlineUsers.set(userId, socket.id);
  console.log('Connected', socket.user.username, 'socket:', socket.id);

  // Notify others user is online (optional)
  socket.broadcast.emit('user_online', { userId });

  socket.on('send_message', async ({ toUserId, text }) => {
    try {
      if (!toUserId || !text) return;
      // save message
      const msg = await Message.create({ from: userId, to: toUserId, text });
      // prepare payload (populate minimal)
      const payload = {
        _id: msg._id,
        from: msg.from,
        to: msg.to,
        text: msg.text,
        createdAt: msg.createdAt
      };
      // emit to receiver if online
      const toSocket = onlineUsers.get(String(toUserId));
      if (toSocket) {
        io.to(toSocket).emit('receive_message', payload);
      }
      // emit back to sender as confirmation
      socket.emit('receive_message', payload);
    } catch (e) {
      console.error('send_message error', e);
    }
  });

  socket.on('disconnect', () => {
    onlineUsers.delete(userId);
    socket.broadcast.emit('user_offline', { userId });
    console.log('Disconnected', socket.user.username);
  });
});

server.listen(PORT, () => console.log('Server listening on', PORT));
