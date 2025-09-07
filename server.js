// Import
const express = require('express');
const path = require('path');
const socket = require('socket.io');

const app = express();
let messages = [];
let users = [];

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'client')));

// Routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'client', 'index.html'));
});
app.use((req, res) => {
  res.status(404).send('404 not found...');
});

// Start server
const server = app.listen(8000, '0.0.0.0', () => {
  console.log('Server is running on Port: ', 8000);
});

// WebSocket
const io = socket(server);
io.on('connection', (socket) => {
  console.log('New client! Its id: ' + socket.id);
  console.log('I\'ve added a listener on message event \n');

  socket.on('join', (login) => {
    const newUser = {name: login, id: socket.id};
    users.push(newUser);
    console.log('Active users list: ', users);

    const welcome = {author: 'Chat Bot', content: `<b>${login}</b> has joined the conversation!`, customClass: 'bot'}
    socket.broadcast.emit('message', welcome);
  }); 
  
  socket.on('message', (message) => { 
    console.log('Oh, I\'ve got something from ' + socket.id, message);
    messages.push(message);
    socket.broadcast.emit('message', message);
  });
  
  socket.on('disconnect', () => {
    const user = users.find(u => u.id === socket.id);
    if (user) {
      users.splice(user, 1);
      const goodbye = {author: 'Chat Bot', content: `<b>${user.name}</b> has left the conversation!`, customClass: 'bot'}
      socket.broadcast.emit('message', goodbye);
      console.log(`Client disconnected: ${socket.id}`);
      console.log('Active users list: ', users);
    }
    else return;
  });
});