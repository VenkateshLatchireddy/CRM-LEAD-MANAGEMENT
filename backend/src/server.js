require('dotenv').config();
const app = require('./app');
const { sequelize } = require('./config/db');

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  let connected = false;

  // Retry until DB is ready
  while (!connected) {
    try {
      await sequelize.authenticate();
      console.log('DB connected successfully');
      connected = true;
    } catch (err) {
      console.log('DB connection failed, retrying in 3 seconds...');
      await new Promise(r => setTimeout(r, 3000));
    }
  }

  app.listen(PORT, () => {
    console.log(`Backend listening on ${PORT}`);
  });
};

startServer();
