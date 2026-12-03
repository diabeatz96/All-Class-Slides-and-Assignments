// SOLUTION: Echo Chamber server, all TODOs done plus the typing bonus.
import express from 'express';
import { createServer } from 'node:http';
import { Server } from 'socket.io';

const app = express();
const http = createServer(app);

// The socket server needs its OWN cors config; it does not inherit Express's.
// 5174 is listed too: Vite moves there if something (like recipe-web) already has 5173.
const io = new Server(http, {
  cors: { origin: ['http://localhost:5173', 'http://localhost:5174'] },
});

app.get('/', (req, res) => res.json({ status: 'alive', service: 'echo-server' }));

io.on('connection', socket => {
  console.log('connected:', socket.id);

  // TODO 4: remember who this connection is. The server owns the name,
  // so a client can't claim a different name on every message.
  socket.on('hello', name => {
    socket.data.name = name;
  });

  // TODO 3: everyone's number just changed, so tell everyone.
  // io.of('/').sockets.size is the live list of connected sockets.
  // (io.engine.clientsCount from tutorials still counts someone who is
  // mid-disconnect, so it reads one too high after a window closes.)
  io.emit('count', io.of('/').sockets.size);

  socket.on('chat', text => {
    // TODO 1 (echo) was:  socket.emit('chat', text);
    // TODO 2 (broadcast) changes one call to io.emit.
    // TODO 4 adds the name the server stored.
    io.emit('chat', { name: socket.data.name ?? 'anon', text });
  });

  // BONUS: typing indicator. Everyone except the sender.
  socket.on('typing', () => {
    socket.broadcast.emit('typing', socket.data.name ?? 'anon');
  });

  socket.on('disconnect', () => {
    console.log('disconnected:', socket.id);
    // TODO 3: updated count to everyone still here.
    io.emit('count', io.of('/').sockets.size);
  });
});

const PORT = process.env.PORT || 3001;
http.listen(PORT, () => console.log(`echo-server on http://localhost:${PORT}`));
