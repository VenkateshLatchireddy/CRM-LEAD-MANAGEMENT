const { Sequelize } = require('sequelize');
const dbConfig = require('../config/db');  // config object

const env = process.env.NODE_ENV || 'development';
const config = dbConfig[env];

const sequelize = new Sequelize(
  config.database,
  config.username,
  config.password,
  config
);

const { DataTypes } = require('sequelize');

const User = require('./User')(sequelize, DataTypes);
const Lead = require('./Lead')(sequelize, DataTypes);
const Activity = require('./Activity')(sequelize, DataTypes);

// Associations
User.hasMany(Lead, { foreignKey: 'owner_id' });
Lead.belongsTo(User, { foreignKey: 'owner_id' });

Lead.hasMany(Activity, { foreignKey: 'lead_id' });
Activity.belongsTo(Lead, { foreignKey: 'lead_id' });
Activity.belongsTo(User, { foreignKey: 'user_id' });

module.exports = { sequelize, User, Lead, Activity };
