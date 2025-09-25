module.exports = (sequelize, DataTypes) => {
  return sequelize.define('Activity', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    lead_id: DataTypes.INTEGER,
    user_id: DataTypes.INTEGER,
    type: { type: DataTypes.ENUM('note','call','email'), defaultValue: 'note' },
    content: DataTypes.TEXT,
    createdAt: { type: DataTypes.DATE, field: 'created_at' }
  }, {
    tableName: 'activities',
    timestamps: false
  });
};
