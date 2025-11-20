const sequelize = require('../config/database');

// Import models (order matters for relationships)
const User = require('./User');
const Vendor = require('./Vendor');
const Package = require('./Package');
const Booking = require('./Booking');

// Ensure relationships are established after all models are loaded
// Relationships are defined in individual model files
// This export ensures all models are available

module.exports = {
  sequelize,
  User,
  Vendor,
  Package,
  Booking,
};
