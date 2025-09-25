const express = require('express');
const cors = require('cors');
const { sequelize } = require('./models');
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const leadRoutes = require('./routes/leadRoutes');
const activityRoutes = require('./routes/activityRoutes');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/leads', leadRoutes);
app.use('/api/leads', activityRoutes); // activities nested under /api/leads/:id/activities

// quick health
app.get('/api/health', (req, res) => res.json({ ok: true }));

// ensure DB connection on startup
(async () => {
  try {
    await sequelize.authenticate();
    console.log('DB connected');
  } catch (err) {
    console.error('DB connect error', err);
  }
})();




const connectWithRetry = async () => {
  let retries = 5;
  while (retries) {
    try {
      await sequelize.authenticate();
      console.log('DB connected');
      break;
    } catch (err) {
      console.log('DB connection failed, retrying...', err.message);
      retries -= 1;
      await new Promise(res => setTimeout(res, 5000)); // wait 5s
    }
  }
};

connectWithRetry();




module.exports = app;




