const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const User = require('./models/User');
const Product = require('./models/Product');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected for seeding...');
  } catch (error) {
    console.error('Database connection error:', error);
    process.exit(1);
  }
};

const seedData = async () => {
  try {
    // Clear existing data
    await User.deleteMany({});
    await Product.deleteMany({});
    console.log('Cleared existing data...');

    // Create admin user
    const adminUser = new User({
      username: 'admin',
      email: 'admin@ibox.com',
      password: 'admin123',
      role: 'admin'
    });
    await adminUser.save();
    console.log('Admin user created...');

    // Sample products data
    const products = [
      {
        name: 'iPhone 15 Pro Max 256GB Natural Titanium',
        price: 21999000,
        description: 'iPhone 15 Pro Max dengan chip A17 Pro yang revolusioner, sistem kamera Pro yang canggih, Action Button yang dapat disesuaikan, dan desain titanium yang kuat namun ringan.',
        category: 'iPhone',
        stock: 15,
        featured: true,
        image: '/uploads/iphone-15-pro-max.jpg'
      },
      {
        name: 'iPhone 15 128GB Pink',
        price: 15999000,
        description: 'iPhone 15 dengan Dynamic Island, sistem kamera utama 48MP, dan desain yang terbuat dari kaca berwarna yang diresapi hingga ke bagian belakang.',
        category: 'iPhone',
        stock: 25,
        featured: true,
        image: '/uploads/iphone-15-pink.jpg'
      },
      {
        name: 'iPad Pro 12.9-inch M2 Wi-Fi 128GB Space Gray',
        price: 16999000,
        description: 'iPad Pro 12.9 inci dengan chip M2 yang super cepat, layar Liquid Retina XDR yang memukau, dan kamera depan landscape ultra wide.',
        category: 'iPad',
        stock: 12,
        featured: true,
        image: '/uploads/ipad-pro-12-9.jpg'
      },
      {
        name: 'iPad Air 10.9-inch M1 Wi-Fi 64GB Blue',
        price: 9999000,
        description: 'iPad Air dengan chip M1 yang powerful, layar Liquid Retina 10.9 inci, dan kompatibel dengan Apple Pencil generasi ke-2.',
        category: 'iPad',
        stock: 20,
        featured: false,
        image: '/uploads/ipad-air-blue.jpg'
      },
      {
        name: 'MacBook Air 13-inch M2 256GB Midnight',
        price: 18999000,
        description: 'MacBook Air 13 inci dengan chip M2, desain yang lebih tipis dan ringan, layar Liquid Retina 13.6 inci, dan daya tahan baterai hingga 18 jam.',
        category: 'Mac',
        stock: 8,
        featured: true,
        image: '/uploads/macbook-air-m2.jpg'
      },
      {
        name: 'MacBook Pro 14-inch M3 Pro 512GB Space Black',
        price: 32999000,
        description: 'MacBook Pro 14 inci dengan chip M3 Pro, layar Liquid Retina XDR, dan performa yang luar biasa untuk profesional kreatif.',
        category: 'Mac',
        stock: 5,
        featured: false,
        image: '/uploads/macbook-pro-14.jpg'
      },
      {
        name: 'Apple Watch Series 9 GPS 45mm Midnight Aluminum',
        price: 5999000,
        description: 'Apple Watch Series 9 dengan chip S9, layar yang lebih terang, dan fitur kesehatan yang canggih untuk gaya hidup aktif.',
        category: 'Apple Watch',
        stock: 30,
        featured: false,
        image: '/uploads/apple-watch-series-9.jpg'
      },
      {
        name: 'Apple Watch Ultra 2 GPS + Cellular 49mm Natural Titanium',
        price: 12999000,
        description: 'Apple Watch Ultra 2 dengan casing titanium, tahan air hingga 100 meter, dan aplikasi khusus untuk petualangan ekstrem.',
        category: 'Apple Watch',
        stock: 10,
        featured: false,
        image: '/uploads/apple-watch-ultra-2.jpg'
      },
      {
        name: 'AirPods Pro (2nd generation) with MagSafe Case',
        price: 3999000,
        description: 'AirPods Pro generasi ke-2 dengan Active Noise Cancellation yang ditingkatkan, Adaptive Transparency, dan audio spasial yang dipersonalisasi.',
        category: 'AirPods',
        stock: 50,
        featured: false,
        image: '/uploads/airpods-pro-2.jpg'
      },
      {
        name: 'AirPods (3rd generation) with Lightning Case',
        price: 2999000,
        description: 'AirPods generasi ke-3 dengan audio spasial, desain yang nyaman, dan daya tahan baterai hingga 30 jam dengan charging case.',
        category: 'AirPods',
        stock: 40,
        featured: false,
        image: '/uploads/airpods-3.jpg'
      },
      {
        name: 'Magic Keyboard for iPad Pro 12.9-inch (5th gen)',
        price: 4999000,
        description: 'Magic Keyboard dengan trackpad dan backlit keys untuk iPad Pro 12.9 inci, memberikan pengalaman mengetik yang luar biasa.',
        category: 'Accessories',
        stock: 15,
        featured: false,
        image: '/uploads/magic-keyboard-ipad.jpg'
      },
      {
        name: 'Apple Pencil (2nd generation)',
        price: 1999000,
        description: 'Apple Pencil generasi ke-2 dengan magnetic attachment, wireless charging, dan respons yang sangat responsif untuk menggambar dan menulis.',
        category: 'Accessories',
        stock: 35,
        featured: false,
        image: '/uploads/apple-pencil-2.jpg'
      }
    ];

    // Insert products
    await Product.insertMany(products);
    console.log('Sample products created...');

    console.log('✅ Database seeded successfully!');
    console.log('\n🔐 Admin Login Credentials:');
    console.log('Email: admin@ibox.com');
    console.log('Password: admin123');
    console.log('\n📱 Created products:');
    console.log(`- ${products.length} products total`);
    console.log(`- ${products.filter(p => p.featured).length} featured products`);
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

const runSeed = async () => {
  await connectDB();
  await seedData();
};

runSeed();