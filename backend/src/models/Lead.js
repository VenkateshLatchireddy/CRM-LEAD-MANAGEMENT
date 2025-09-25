module.exports = (sequelize, DataTypes) => {
  return sequelize.define('Lead', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: DataTypes.STRING,
    company: DataTypes.STRING,
    email: DataTypes.STRING,
    phone: DataTypes.STRING,
    status: { type: DataTypes.ENUM('new','contacted','in-progress','won','lost'), defaultValue: 'new' },
    owner_id: DataTypes.INTEGER,
    createdAt: { type: DataTypes.DATE, field: 'created_at' }
  }, {
    tableName: 'leads',
    timestamps: false
  });
};
