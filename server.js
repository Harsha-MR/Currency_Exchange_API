// server.js
import dotenv from 'dotenv';
import app from './src/app.js';
import { sequelize, testConnection } from './src/config/database.js';
import Quote from './src/models/Quote.js';

dotenv.config();

const PORT = process.env.PORT || 3000;

// Initialize and start server
const startServer = async () => {
  try {
    console.log('🚀 Starting Currency Exchange API...\n');
    
    // Test database connection
    console.log('🔄 Connecting to database...');
    const isConnected = await testConnection();
    
    if (!isConnected) {
      console.error('❌ Failed to connect to database');
      process.exit(1);
    }
    
    // Sync database models
    console.log('🔄 Syncing database models...');
    await sequelize.sync({ alter: true });
    console.log('✅ Database models synced\n');
    
    // Start Express server
    app.listen(PORT, () => {
      console.log('═══════════════════════════════════════');
      console.log('✅ Server is running!');
      console.log('═══════════════════════════════════════');
      console.log(`📡 URL: http://localhost:${PORT}`);
      console.log('\n📋 Available endpoints:');
      console.log(`   GET http://localhost:${PORT}/quotes`);
      console.log(`   GET http://localhost:${PORT}/average`);
      console.log(`   GET http://localhost:${PORT}/slippage`);
      console.log('\n💡 Press Ctrl+C to stop the server');
      console.log('═══════════════════════════════════════\n');
    });
    
  } catch (error) {
    console.error('❌ Failed to start server:', error.message);
    process.exit(1);
  }
};

// Start the server
startServer();
