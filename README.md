# 🍎 iBox E-commerce Website

Website e-commerce full-stack seperti iBox dengan desain modern dan fitur lengkap untuk menjual produk Apple.

## ✨ Fitur Utama

### 💻 Website Utama (Customer)
- **Landing Page** dengan hero section dan produk unggulan
- **Katalog Produk** dengan filter kategori dan pencarian
- **Detail Produk** dengan gambar, spesifikasi, dan keranjang
- **Desain Responsif** untuk desktop, tablet, dan mobile
- **UI/UX Modern** dengan Tailwind CSS

### 🛠️ Dashboard Admin
- **Dashboard Overview** dengan statistik dan analytics
- **Manajemen Produk** (CRUD lengkap)
- **Upload Gambar** dengan preview dan validasi
- **Autentikasi JWT** untuk keamanan
- **Interface Intuitif** dengan sidebar navigation

### 🔧 Backend API
- **RESTful API** dengan Express.js
- **Database MongoDB** dengan Mongoose ODM
- **Autentikasi JWT** + bcrypt untuk password hashing
- **Upload File** dengan Multer
- **Validasi Data** dengan Joi
- **Error Handling** yang comprehensive

## 🎨 Design System

### Warna Utama
- **Background**: `#FFFFFF` (putih bersih)
- **Teks Utama**: `#111827` (abu tua)
- **Border**: `#E5E7EB` (abu muda)
- **Primary CTA**: `#2563EB` (blue-600)
- **Hover**: `#1D4ED8` (blue-700)

### Typography
- **Font**: Inter, SF Pro Display, Poppins
- **Komponen**: Reusable components dengan Tailwind CSS

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 atau lebih baru)
- MongoDB (lokal atau cloud)
- Git

### 1. Clone Repository
```bash
git clone <repository-url>
cd ibox-ecommerce
```

### 2. Install Dependencies
```bash
# Install root dependencies
npm install

# Install semua dependencies (frontend & backend)
npm run install:all
```

### 3. Setup Environment Variables

#### Backend (.env)
```bash
cd backend
cp .env.example .env
```

Edit file `.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ibox-ecommerce
JWT_SECRET=your-super-secret-jwt-key-here
NODE_ENV=development
UPLOAD_PATH=uploads/
```

#### Frontend (.env)
```bash
cd frontend
```

File `.env` sudah ada:
```env
VITE_API_URL=http://localhost:5000/api
```

### 4. Setup Database

Pastikan MongoDB berjalan, kemudian:

```bash
# Buat admin user pertama (opsional)
# Bisa juga register melalui /admin/register
```

### 5. Run Development Server

```bash
# Jalankan frontend dan backend bersamaan
npm run dev

# Atau jalankan terpisah:
npm run dev:backend  # Backend di port 5000
npm run dev:frontend # Frontend di port 5173
```

### 6. Access Application

- **Website Utama**: http://localhost:5173
- **Admin Dashboard**: http://localhost:5173/admin/login
- **API Endpoint**: http://localhost:5000/api

## 🔐 Admin Login

### Demo Credentials
Untuk testing, buat admin user dengan register di `/admin/register`:

```
Email: admin@ibox.com
Password: admin123
Username: admin
```

## 📁 Struktur Proyek

```
ibox-ecommerce/
├── backend/                 # Node.js API Server
│   ├── models/             # MongoDB Models
│   │   ├── Product.js      # Product model
│   │   └── User.js         # User model
│   ├── routes/             # API Routes
│   │   ├── auth.js         # Authentication routes
│   │   └── products.js     # Product CRUD routes
│   ├── middleware/         # Custom middleware
│   │   ├── auth.js         # JWT authentication
│   │   └── upload.js       # File upload (Multer)
│   ├── uploads/            # Uploaded images
│   ├── server.js           # Main server file
│   ├── .env                # Environment variables
│   └── package.json        # Backend dependencies
├── frontend/               # React Frontend
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   │   ├── common/     # Shared components
│   │   │   ├── product/    # Product components
│   │   │   └── admin/      # Admin components
│   │   ├── pages/          # Page components
│   │   │   ├── admin/      # Admin pages
│   │   │   ├── HomePage.jsx
│   │   │   └── ProductDetailPage.jsx
│   │   ├── contexts/       # React contexts
│   │   ├── services/       # API services
│   │   ├── utils/          # Utility functions
│   │   └── App.jsx         # Main App component
│   ├── public/             # Static assets
│   ├── .env                # Frontend environment
│   └── package.json        # Frontend dependencies
├── package.json            # Root package.json
└── README.md              # This file
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register admin user
- `POST /api/auth/login` - Login admin
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - Logout

### Products (Public)
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product

### Products (Admin Only)
- `POST /api/products` - Create product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

### Query Parameters untuk GET /api/products:
- `category` - Filter by category
- `featured` - Filter featured products
- `search` - Search by name/description
- `page` - Pagination page
- `limit` - Items per page

## 🛠️ Development

### Available Scripts

```bash
# Root level
npm run dev              # Run both frontend & backend
npm run dev:frontend     # Run frontend only
npm run dev:backend      # Run backend only
npm run install:all      # Install all dependencies
npm run build           # Build frontend for production

# Backend
cd backend
npm start               # Production server
npm run dev            # Development server with nodemon

# Frontend
cd frontend
npm run dev            # Development server
npm run build          # Build for production
npm run preview        # Preview production build
```

### Tech Stack

**Frontend:**
- React 18 + Vite
- Tailwind CSS
- React Router DOM
- Axios untuk HTTP requests
- React Hot Toast untuk notifications
- Lucide React untuk icons

**Backend:**
- Node.js + Express.js
- MongoDB + Mongoose
- JWT untuk authentication
- Multer untuk file upload
- Joi untuk validasi
- Helmet untuk security
- CORS support

## 🎯 Fitur yang Diimplementasi

### ✅ Frontend Customer
- [x] Landing page dengan hero section
- [x] Grid produk dengan filter dan search
- [x] Detail produk dengan gambar dan info lengkap
- [x] Responsive design (mobile/tablet/desktop)
- [x] Navigation dengan kategori
- [x] Footer dengan links dan social media
- [x] Loading states dan error handling

### ✅ Admin Dashboard
- [x] Login/logout dengan JWT
- [x] Dashboard overview dengan statistik
- [x] Daftar produk dengan tabel interaktif
- [x] Tambah produk dengan form validation
- [x] Upload gambar dengan preview
- [x] Edit dan hapus produk
- [x] Filter dan search produk
- [x] Sidebar navigation

### ✅ Backend API
- [x] RESTful API dengan Express
- [x] MongoDB database dengan Mongoose
- [x] JWT authentication middleware
- [x] File upload dengan Multer
- [x] Input validation dengan Joi
- [x] Error handling middleware
- [x] CORS dan security headers
- [x] Rate limiting

## 🔒 Security Features

- JWT token authentication
- Password hashing dengan bcrypt
- Input validation dan sanitization
- File upload restrictions
- Rate limiting untuk API
- CORS configuration
- Helmet security headers

## 📱 Responsive Design

Website fully responsive dengan breakpoints:
- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## 🎨 UI Components

### Reusable Components
- `ProductCard` - Card produk dengan gambar dan info
- `Navbar` - Navigation dengan search dan menu
- `Footer` - Footer dengan links dan social media
- `AdminSidebar` - Sidebar navigation untuk admin

### Tailwind Classes
- `.btn-primary` - Primary button style
- `.btn-secondary` - Secondary button style
- `.btn-outline` - Outline button style
- `.card` - Card container dengan shadow
- `.input-field` - Input field styling

## 🚀 Production Deployment

### Build Frontend
```bash
cd frontend
npm run build
```

### Environment Variables (Production)
```env
# Backend
NODE_ENV=production
MONGODB_URI=your-production-mongodb-uri
JWT_SECRET=your-production-jwt-secret

# Frontend
VITE_API_URL=https://your-api-domain.com/api
```

### Deployment Options
- **Frontend**: Vercel, Netlify, atau static hosting
- **Backend**: Railway, Render, Heroku, atau VPS
- **Database**: MongoDB Atlas (recommended)

## 🤝 Contributing

1. Fork repository
2. Buat feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Buat Pull Request

## 📝 License

Distributed under the MIT License. See `LICENSE` for more information.

## 📞 Support

Jika ada pertanyaan atau issue:
1. Buat issue di GitHub repository
2. Atau hubungi developer

---

**Dibuat dengan ❤️ menggunakan React, Node.js, dan MongoDB**