require('dotenv').config();
const http = require('http');
const app = require('./app');
const { initSocket } = require('./config/socket');

const server = http.createServer(app);
const io = initSocket(server); // attaches socket to server

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Backend listening on ${PORT}`);
});


const { sequelize } = require('./models');

sequelize.sync({ force: true }).then(() => {
  console.log('Database & tables created!');
});
