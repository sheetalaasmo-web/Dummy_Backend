const mongoose = require('mongoose');
const env = require('../config/env');
const logger = require('../utils/logger');

const connectDB = async () => {
  try {
    await mongoose.connect(env.mongoURI);
    logger.info('MongoDB Connected successfully.');
  } catch (error) {
    logger.error('MongoDB connection error:', error);
    process.exit(1);
  }
};

module.exports = connectDB;