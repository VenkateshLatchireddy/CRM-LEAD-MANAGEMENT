const { Server } = require('socket.io');

let ioInstance;

function initSocket(server) {
  ioInstance = new Server(server, {
    cors: { origin: '*' }
  });

  ioInstance.on('connection', (socket) => {
    console.log('Socket connected', socket.id);

    socket.on('join:lead', ({ leadId }) => {
      socket.join(`lead_${leadId}`);
    });

    socket.on('leave:lead', ({ leadId }) => {
      socket.leave(`lead_${leadId}`);
    });

    socket.on('disconnect', () => {
      // handle presence if implemented
    });
  });

  return ioInstance;
}

function getIO() {
  if (!ioInstance) throw new Error('Socket not initialized');
  return ioInstance;
}

module.exports = { initSocket, getIO };
