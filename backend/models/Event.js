const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Event = sequelize.define('Event', {
  _id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  date: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  location: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  type: {
    type: DataTypes.ENUM('Meetup', 'Tech Talk', 'Workshop', 'Reunion'),
    defaultValue: 'Meetup',
  },
  image: {
    type: DataTypes.STRING,
    defaultValue: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800',
  },
  organizedBy: {
    type: DataTypes.INTEGER, // User id
    allowNull: true,
  },
  organizerName: {
    type: DataTypes.STRING,
    allowNull: true,
  },
}, {
  tableName: 'events',
  timestamps: true,
});

module.exports = Event;
