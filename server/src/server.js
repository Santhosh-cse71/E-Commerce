import dotenv from 'dotenv';
import app from './app.js';
import { connectDB } from './config/database.js';

dotenv.config();

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();
    
    app.listen(PORT, () => {
      console.log(`✅ Server running on http://localhost:${PORT}`);
      console.log(`📝 API Documentation:`);
      console.log(`   Auth: POST /api/auth/register, POST /api/auth/login`);
      console.log(`   Products: GET /api/products, GET /api/products/:id`);
      console.log(`   Orders: GET /api/orders/my-orders, POST /api/orders`);
      console.log(`   Admin: GET /api/admin/stats`);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
