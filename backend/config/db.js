const { Sequelize } = require('sequelize');
const path = require('path');

// Store the SQLite file in the backend folder — persists across restarts
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: path.join(__dirname, '../database.sqlite'),
  logging: false, // Set to console.log to see SQL queries
});

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅  SQLite Connected — database.sqlite');

    // Sync all models (create tables if they don't exist)
    // Note: alter:true is NOT supported for PRIMARY KEY changes in SQLite
    await sequelize.sync({ alter: false });
    console.log('✅  All tables synced');
  } catch (error) {
    console.error(`❌  SQLite connection error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = { sequelize, connectDB };
