require('dotenv').config();
module.exports = {
  MONGO_URI: process.env.MONGO_URI,
  PORT: process.env.PORT || 5000,
  JWT_SECRET: process.env.JWT_SECRET || 'devsecret',
  CLIENT_ORIGIN: process.env.CLIENT_ORIGIN || '*'
};
