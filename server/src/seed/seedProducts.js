import dotenv from 'dotenv';
import { connectDB } from '../config/database.js';
import { Product } from '../models/Product.js';
import { User } from '../models/User.js';

dotenv.config();

const seedProducts = async () => {
  try {
    await connectDB();

    // Clear existing data
    await Product.deleteMany();
    await User.deleteMany();

    // Create admin user
    const admin = new User({
      name: 'Admin User',
      email: 'admin@example.com',
      password: 'admin123',
      role: 'admin'
    });
    await admin.save();

    // Create regular user
    const user = new User({
      name: 'John Doe',
      email: 'user@example.com',
      password: 'password123',
      role: 'user'
    });
    await user.save();

    // Create sample products
    const products = [
      {
        name: 'Premium Wireless Headphones',
        description: 'High-quality wireless headphones with noise cancellation and 30-hour battery life. Perfect for music lovers and professionals.',
        price: 149.99,
        category: 'Electronics',
        stock: 45,
        rating: 4.8,
        reviews: 128,
        image: 'https://via.placeholder.com/400x400?text=Wireless+Headphones',
        sku: 'ELEC-001'
      },
      {
        name: '4K Webcam',
        description: '4K resolution webcam with auto-focus, built-in microphone, and USB connectivity. Ideal for streaming and video conferencing.',
        price: 89.99,
        category: 'Electronics',
        stock: 32,
        rating: 4.6,
        reviews: 85,
        image: 'https://via.placeholder.com/400x400?text=4K+Webcam',
        sku: 'ELEC-002'
      },
      {
        name: 'Mechanical Keyboard',
        description: 'RGB mechanical keyboard with customizable switches, programmable keys, and aluminum frame for durability.',
        price: 129.99,
        category: 'Electronics',
        stock: 28,
        rating: 4.7,
        reviews: 95,
        image: 'https://via.placeholder.com/400x400?text=Mechanical+Keyboard',
        sku: 'ELEC-003'
      },
      {
        name: 'USB-C Dock Station',
        description: 'Multi-port USB-C dock with HDMI, Ethernet, USB-A, and SD card reader. Universal compatibility with all devices.',
        price: 79.99,
        category: 'Electronics',
        stock: 50,
        rating: 4.5,
        reviews: 62,
        image: 'https://via.placeholder.com/400x400?text=USB+Dock',
        sku: 'ELEC-004'
      },
      {
        name: 'Portable Power Bank 20000mAh',
        description: 'Fast charging power bank with 20000mAh capacity, dual USB ports, and LED display. Charges up to 5 devices.',
        price: 39.99,
        category: 'Accessories',
        stock: 75,
        rating: 4.4,
        reviews: 150,
        image: 'https://via.placeholder.com/400x400?text=Power+Bank',
        sku: 'ACC-001'
      },
      {
        name: 'Premium Phone Case',
        description: 'Durable phone case with shock absorption, scratch resistance, and slim design. Compatible with major phone models.',
        price: 24.99,
        category: 'Accessories',
        stock: 120,
        rating: 4.3,
        reviews: 200,
        image: 'https://via.placeholder.com/400x400?text=Phone+Case',
        sku: 'ACC-002'
      },
      {
        name: 'Wireless Mouse',
        description: 'Ergonomic wireless mouse with precision tracking, adjustable DPI, and 18-month battery life.',
        price: 34.99,
        category: 'Electronics',
        stock: 60,
        rating: 4.6,
        reviews: 110,
        image: 'https://via.placeholder.com/400x400?text=Wireless+Mouse',
        sku: 'ELEC-005'
      },
      {
        name: 'USB-C Cable Pack (3-pack)',
        description: 'Set of 3 high-quality USB-C cables with fast charging support and 10-year durability guarantee.',
        price: 19.99,
        category: 'Accessories',
        stock: 200,
        rating: 4.5,
        reviews: 180,
        image: 'https://via.placeholder.com/400x400?text=USB+Cables',
        sku: 'ACC-003'
      },
      {
        name: 'Monitor Stand with Storage',
        description: 'Adjustable monitor stand with built-in storage drawer and cable management. Supports monitors up to 32 inches.',
        price: 59.99,
        category: 'Office',
        stock: 35,
        rating: 4.7,
        reviews: 75,
        image: 'https://via.placeholder.com/400x400?text=Monitor+Stand',
        sku: 'OFF-001'
      },
      {
        name: 'Laptop Cooling Pad',
        description: 'Active cooling pad with dual fans, USB power, and adjustable angles. Reduces laptop temperature by up to 20°C.',
        price: 44.99,
        category: 'Accessories',
        stock: 40,
        rating: 4.4,
        reviews: 90,
        image: 'https://via.placeholder.com/400x400?text=Cooling+Pad',
        sku: 'ACC-004'
      },
      {
        name: 'Desk Lamp with USB',
        description: 'LED desk lamp with adjustable brightness, built-in USB charging port, and touch control. Perfect for study and work.',
        price: 49.99,
        category: 'Office',
        stock: 55,
        rating: 4.6,
        reviews: 125,
        image: 'https://via.placeholder.com/400x400?text=Desk+Lamp',
        sku: 'OFF-002'
      },
      {
        name: 'Blue Light Glasses',
        description: 'Comfortable blue light blocking glasses with anti-glare coating. Reduces eye strain during long screen time.',
        price: 29.99,
        category: 'Accessories',
        stock: 85,
        rating: 4.3,
        reviews: 95,
        image: 'https://via.placeholder.com/400x400?text=Blue+Light+Glasses',
        sku: 'ACC-005'
      },
      {
        name: 'Portable SSD 1TB',
        description: '1TB portable SSD with up to 550MB/s read speed, durable design, and USB-C connection for fast file transfers.',
        price: 129.99,
        category: 'Electronics',
        stock: 25,
        rating: 4.8,
        reviews: 110,
        image: 'https://via.placeholder.com/400x400?text=Portable+SSD',
        sku: 'ELEC-006'
      }
    ];

    await Product.insertMany(products);

    console.log('✅ Database seeded successfully!');
    console.log(`   - Created 1 admin user: admin@example.com / admin123`);
    console.log(`   - Created 1 regular user: user@example.com / password123`);
    console.log(`   - Added ${products.length} sample products`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedProducts();
