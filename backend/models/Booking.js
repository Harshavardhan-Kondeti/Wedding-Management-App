const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const User = require('./User');
const Vendor = require('./Vendor');
const Package = require('./Package');

const Booking = sequelize.define('Booking', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  event_date: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  status: {
    type: DataTypes.STRING,
    defaultValue: 'pending', // 'pending', 'confirmed', 'rejected', 'completed', 'cancelled'
  },
  total_price: {
    type: DataTypes.DECIMAL(10, 2),
  },
  deposit_paid: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
}, {
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: false,
});

Booking.belongsTo(User, { as: 'Couple', foreignKey: 'couple_id' });
Booking.belongsTo(Vendor, { foreignKey: 'vendor_id' });
Booking.belongsTo(Package, { foreignKey: 'package_id' });

User.hasMany(Booking, { foreignKey: 'couple_id' });
Vendor.hasMany(Booking, { foreignKey: 'vendor_id' });

module.exports = Booking;
