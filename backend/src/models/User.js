module.exports = (sequelize, DataTypes) => {
  return sequelize.define('User', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: DataTypes.STRING,
    email: { type: DataTypes.STRING, unique: true },
    password_hash: DataTypes.STRING,
    role: { type: DataTypes.ENUM('admin','manager','sales_rep'), defaultValue: 'sales_rep' },
    createdAt: { type: DataTypes.DATE, field: 'created_at' }
  }, {
    tableName: 'users',
    timestamps: false
  });
};
