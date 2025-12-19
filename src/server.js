const app = require('./app');
const connectDB = require('./database/connection');
const env = require('./config/env');
const logger = require('./utils/logger');
const seedSuperAdmin = require('./utils/seed');

const PORT = env.port || 5000;

app.listen(PORT, async () => {
  await connectDB();
  await seedSuperAdmin();
  logger.info(`🚀 Server is running on port ${PORT}`);
});