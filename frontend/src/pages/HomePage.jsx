import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { productsAPI } from '../services/api';
import ProductCard from '../components/product/ProductCard';
import { ChevronRight, Star, Shield, Truck, HeadphonesIcon } from 'lucide-react';
import toast from 'react-hot-toast';

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams] = useSearchParams();

  const category = searchParams.get('category');
  const search = searchParams.get('search');

  useEffect(() => {
    fetchProducts();
  }, [category, search]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const params = {};
      if (category) params.category = category;
      if (search) params.search = search;

      const [productsResponse, featuredResponse] = await Promise.all([
        productsAPI.getAll(params),
        productsAPI.getAll({ featured: true, limit: 4 })
      ]);

      setProducts(productsResponse.data.data);
      if (!category && !search) {
        setFeaturedProducts(featuredResponse.data.data);
      }
    } catch (error) {
      toast.error('Gagal memuat produk');
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const features = [
    {
      icon: Shield,
      title: 'Garansi Resmi',
      description: 'Semua produk bergaransi resmi Apple Indonesia'
    },
    {
      icon: Truck,
      title: 'Pengiriman Cepat',
      description: 'Gratis ongkir untuk pembelian di atas Rp 1.000.000'
    },
    {
      icon: HeadphonesIcon,
      title: 'Layanan 24/7',
      description: 'Customer service siap membantu kapan saja'
    },
    {
      icon: Star,
      title: 'Kualitas Terjamin',
      description: 'Hanya menjual produk Apple original dan berkualitas'
    }
  ];

  const categories = [
    { name: 'iPhone', image: 'https://via.placeholder.com/300x200?text=iPhone', href: '/?category=iPhone' },
    { name: 'iPad', image: 'https://via.placeholder.com/300x200?text=iPad', href: '/?category=iPad' },
    { name: 'Mac', image: 'https://via.placeholder.com/300x200?text=Mac', href: '/?category=Mac' },
    { name: 'Apple Watch', image: 'https://via.placeholder.com/300x200?text=Apple+Watch', href: '/?category=Apple Watch' },
    { name: 'AirPods', image: 'https://via.placeholder.com/300x200?text=AirPods', href: '/?category=AirPods' },
    { name: 'Accessories', image: 'https://via.placeholder.com/300x200?text=Accessories', href: '/?category=Accessories' }
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="card animate-pulse">
                <div className="aspect-square bg-gray-300 rounded-t-lg"></div>
                <div className="p-4 space-y-3">
                  <div className="h-4 bg-gray-300 rounded w-3/4"></div>
                  <div className="h-4 bg-gray-300 rounded w-1/2"></div>
                  <div className="h-6 bg-gray-300 rounded w-1/4"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section - Only show if no search/category filter */}
      {!category && !search && (
        <>
          <section className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-8">
                  <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                    Jelajahi Dunia
                    <span className="text-primary-400 block">Apple Terbaru</span>
                  </h1>
                  <p className="text-xl text-gray-300 leading-relaxed">
                    Temukan koleksi lengkap produk Apple dengan garansi resmi, 
                    harga terbaik, dan layanan terpercaya di iBox Indonesia.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link
                      to="/?featured=true"
                      className="btn-primary inline-flex items-center justify-center px-8 py-4 text-lg"
                    >
                      Lihat Produk Unggulan
                      <ChevronRight className="ml-2 w-5 h-5" />
                    </Link>
                    <Link
                      to="/?category=iPhone"
                      className="btn-outline bg-transparent border-white text-white hover:bg-white hover:text-gray-900 inline-flex items-center justify-center px-8 py-4 text-lg"
                    >
                      iPhone Terbaru
                    </Link>
                  </div>
                </div>
                <div className="relative">
                  <div className="aspect-square bg-gradient-to-br from-primary-600 to-primary-800 rounded-3xl p-8 transform rotate-3 hover:rotate-0 transition-transform duration-500">
                    <img
                      src="https://via.placeholder.com/500x500?text=iPhone+15+Pro"
                      alt="iPhone 15 Pro"
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Features Section */}
          <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Mengapa Pilih iBox?
                </h2>
                <p className="text-lg text-gray-600">
                  Kami berkomitmen memberikan pengalaman terbaik untuk setiap pelanggan
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {features.map((feature, index) => {
                  const Icon = feature.icon;
                  return (
                    <div key={index} className="text-center">
                      <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Icon className="w-8 h-8 text-primary-600" />
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-gray-600">
                        {feature.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Categories Section */}
          <section className="py-16 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Kategori Produk
                </h2>
                <p className="text-lg text-gray-600">
                  Jelajahi berbagai kategori produk Apple
                </p>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                {categories.map((cat) => (
                  <Link
                    key={cat.name}
                    to={cat.href}
                    className="group text-center"
                  >
                    <div className="aspect-square bg-white rounded-xl shadow-card hover:shadow-soft transition-shadow duration-200 p-6 mb-3">
                      <img
                        src={cat.image}
                        alt={cat.name}
                        className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-200"
                      />
                    </div>
                    <h3 className="font-semibold text-gray-900 group-hover:text-primary-600 transition-colors duration-200">
                      {cat.name}
                    </h3>
                  </Link>
                ))}
              </div>
            </div>
          </section>

          {/* Featured Products */}
          {featuredProducts.length > 0 && (
            <section className="py-16 bg-white">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between mb-12">
                  <div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">
                      Produk Unggulan
                    </h2>
                    <p className="text-lg text-gray-600">
                      Pilihan terbaik produk Apple yang paling populer
                    </p>
                  </div>
                  <Link
                    to="/?featured=true"
                    className="btn-outline hidden sm:inline-flex items-center"
                  >
                    Lihat Semua
                    <ChevronRight className="ml-2 w-4 h-4" />
                  </Link>
                </div>
                <div className="product-grid">
                  {featuredProducts.map((product) => (
                    <ProductCard key={product._id} product={product} />
                  ))}
                </div>
              </div>
            </section>
          )}
        </>
      )}

      {/* Products Section */}
      <section className={`py-16 ${!category && !search ? 'bg-gray-50' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              {category ? `Kategori: ${category}` : 
               search ? `Hasil Pencarian: "${search}"` : 'Semua Produk'}
            </h2>
            <p className="text-lg text-gray-600">
              {products.length} produk ditemukan
            </p>
          </div>

          {products.length > 0 ? (
            <div className="product-grid">
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Tidak ada produk ditemukan
              </h3>
              <p className="text-gray-600 mb-6">
                {category || search ? 'Coba ubah filter atau kata kunci pencarian' : 'Belum ada produk yang tersedia'}
              </p>
              <Link to="/" className="btn-primary">
                Lihat Semua Produk
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default HomePage;