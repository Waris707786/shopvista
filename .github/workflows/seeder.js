const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Product = require('./models/Product');
const Order = require('./models/Order');

// Load env vars
dotenv.config();

// Connect to DB
mongoose.connect(process.env.MONGODB_URI);

// Sample Users
const users = [
  {
    name: 'Admin User',
    email: 'admin@example.com',
    password: 'admin123',
    role: 'admin'
  },
  {
    name: 'John Doe',
    email: 'john@example.com',
    password: 'john123'
  },
  {
    name: 'Jane Smith',
    email: 'jane@example.com',
    password: 'jane123'
  }
];

// Sample Products
const products = [
  {
    name: 'Wireless Bluetooth Headphones',
    description: 'Premium wireless headphones with noise cancellation feature and long battery life.',
    price: 1999,
    originalPrice: 2499,
    image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    category: 'Electronics',
    brand: 'SoundWave',
    stockCount: 15,
    isOnSale: true,
    discount: 20,
    featured: true,
    rating: 4.5
  },
  {
    name: 'Men\'s Casual T-Shirt',
    description: 'Comfortable cotton t-shirt in various colors, perfect for everyday wear.',
    price: 599,
    originalPrice: 799,
    image: 'https://images.pexels.com/photos/1656684/pexels-photo-1656684.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    category: 'Clothing',
    brand: 'StyleFit',
    stockCount: 50,
    isOnSale: true,
    discount: 25,
    featured: false,
    rating: 4.2
  },
  {
    name: 'Smart LED TV 43"',
    description: 'Full HD Smart LED TV with built-in streaming apps and voice control.',
    price: 29999,
    originalPrice: 34999,
    image: 'https://images.pexels.com/photos/6976103/pexels-photo-6976103.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    category: 'Electronics',
    brand: 'ViewTech',
    stockCount: 10,
    isOnSale: true,
    discount: 15,
    featured: true,
    rating: 4.7
  },
  {
    name: 'Non-Stick Cookware Set',
    description: 'Complete kitchen cookware set with non-stick coating, including pots and pans.',
    price: 2499,
    originalPrice: 2999,
    image: 'https://images.pexels.com/photos/5824522/pexels-photo-5824522.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    category: 'Home & Kitchen',
    brand: 'HomeChef',
    stockCount: 20,
    isOnSale: false,
    discount: 0,
    featured: false,
    rating: 4.3
  },
  {
    name: 'Digital Camera with Lens Kit',
    description: 'High-resolution digital camera with multiple lenses, perfect for photography enthusiasts.',
    price: 39999,
    originalPrice: 45999,
    image: 'https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    category: 'Electronics',
    brand: 'CapturePro',
    stockCount: 8,
    isOnSale: true,
    discount: 12,
    featured: true,
    rating: 4.8
  },
  {
    name: 'Women\'s Running Shoes',
    description: 'Lightweight and comfortable running shoes with superior cushioning.',
    price: 1299,
    originalPrice: 1799,
    image: 'https://images.pexels.com/photos/2529157/pexels-photo-2529157.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    category: 'Sports',
    brand: 'StrideWell',
    stockCount: 25,
    isOnSale: true,
    discount: 30,
    featured: false,
    rating: 4.4
  },
  {
    name: 'Wooden Coffee Table',
    description: 'Elegant wooden coffee table with storage compartment, perfect for living rooms.',
    price: 4999,
    originalPrice: 5999,
    image: 'https://images.pexels.com/photos/1866149/pexels-photo-1866149.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    category: 'Home & Kitchen',
    brand: 'WoodCraft',
    stockCount: 12,
    isOnSale: false,
    discount: 0,
    featured: true,
    rating: 4.6
  },
  {
    name: 'Smartphone 128GB Storage',
    description: 'Latest model smartphone with high-performance processor and excellent camera.',
    price: 19999,
    originalPrice: 22999,
    image: 'https://images.pexels.com/photos/1042143/pexels-photo-1042143.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    category: 'Electronics',
    brand: 'TechMaster',
    stockCount: 18,
    isOnSale: true,
    discount: 10,
    featured: true,
    rating: 4.9
  }
];

// Import data
const importData = async () => {
  try {
    // Clear existing data
    await User.deleteMany();
    await Product.deleteMany();
    await Order.deleteMany();
    
    console.log('Data cleared...');
    
    // Create users with hashed passwords
    const createdUsers = await User.create(users);
    const adminUser = createdUsers[0]._id;
    
    console.log('Users imported...');
    
    // Add admin user as the creator of products
    const sampleProducts = products.map(product => {
      return { ...product, user: adminUser };
    });
    
    // Create products
    await Product.create(sampleProducts);
    
    console.log('Products imported...');
    
    console.log('Data Import Successful!');
    process.exit();
  } catch (err) {
    console.error(`Error: ${err.message}`);
    process.exit(1);
  }
};

// Delete data
const destroyData = async () => {
  try {
    // Clear existing data
    await User.deleteMany();
    await Product.deleteMany();
    await Order.deleteMany();
    
    console.log('Data Destroyed!');
    process.exit();
  } catch (err) {
    console.error(`Error: ${err.message}`);
    process.exit(1);
  }
};

// Determine which function to run based on command line arg
if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
} 