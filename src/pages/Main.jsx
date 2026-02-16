import React, { useState, useEffect } from 'react';
import { Heart, Search, ShoppingCart, User, Moon, Sun, ChevronRight } from 'lucide-react';
import bg from '../assets/фон.jpg';

const ShoeStore = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    try {
      setLoading(true);
      const response = await fetch('https://69822692c9a606f5d449399c.mockapi.io/api/products');
      
      if (!response.ok) {
        throw new Error('Failed to fetch data');
      }
      
      const data = await response.json();
      
      if (data && Array.isArray(data) && data.length > 0) {
        const productsWithImages = data.map((product, index) => ({
          ...product,
          image: getShoeImage(index)
        }));
        
        setProducts(productsWithImages);
        
        const categoryImages = [
          'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=150&h=150&fit=crop',
          'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=150&h=150&fit=crop',
          'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=150&h=150&fit=crop',
          'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?w=150&h=150&fit=crop',
          'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=150&h=150&fit=crop',
          'https://images.unsplash.com/photo-1603487742131-4160ec999306?w=150&h=150&fit=crop'
        ];
        
        const uniqueCategories = [...new Set(data.map(p => p.category))];
        const generatedCategories = uniqueCategories.slice(0, 6).map((cat, idx) => ({
          name: cat ? cat.toUpperCase() : `КАТЕГОРИЯ ${idx + 1}`,
          img: categoryImages[idx] || categoryImages[0]
        }));
        setCategories(generatedCategories);
      } else {
        throw new Error('No data received');
      }
      
      setError(null);
    } catch (err) {
      setError(err.message);
      console.error('Error fetching data:', err);
      const mockData = generateMockProducts();
      setProducts(mockData);
      
      const mockCategories = [
        { name: 'КРОССОВКИ', img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=150&h=150&fit=crop' },
        { name: 'ДОСТАВКА', img: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=150&h=150&fit=crop' },
        { name: 'PRE-LOVED', img: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=150&h=150&fit=crop' },
        { name: 'CUSTOM', img: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?w=150&h=150&fit=crop' },
        { name: 'CUSTOM', img: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=150&h=150&fit=crop' },
        { name: 'КОНСЬЕРЖ', img: 'https://images.unsplash.com/photo-1603487742131-4160ec999306?w=150&h=150&fit=crop' }
      ];
      setCategories(mockCategories);
    } finally {
      setLoading(false);
    }
  };

  const getShoeImage = (index) => {
    const shoeImages = [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1605348525213-f5a4b29cf22d?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1539185441755-769473a23570?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1605408499391-6368c628ef42?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1556906781-9a412961c28c?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1603808033192-082d6919d3e1?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=500&h=500&fit=crop'
    ];
    
    return shoeImages[index % shoeImages.length];
  };

  const generateMockProducts = () => {
    const mockProducts = [];
    const brands = ['Nike', 'Adidas', 'Puma', 'Reebok', 'New Balance', 'Vans', 'Converse', 'Jordan'];
    const categories = ['Кроссовки', 'Кеды', 'Баскетбольные', 'Беговые', 'Футбольные', 'Lifestyle'];
    const models = ['Air Max', 'Ultra Boost', 'Suede Classic', 'Club C', '574', 'Old Skool', 'Chuck Taylor', 'Retro'];
    
    for (let i = 0; i < 20; i++) {
      const brand = brands[i % brands.length];
      const category = categories[i % categories.length];
      const model = models[i % models.length];
      const price = Math.floor(Math.random() * 7000) + 3000;
      const discount = i % 3 === 0 ? Math.floor(Math.random() * 30) + 10 : null;
      const isNew = i % 4 === 0;
      
      mockProducts.push({
        id: `product-${i + 1}`,
        name: `${brand} ${model}`,
        category: category,
        price: price,
        image: getShoeImage(i),
        discount: discount,
        isNew: isNew
      });
    }
    return mockProducts;
  };

  const popularProducts = products.length >= 4 ? products.slice(0, 4) : products;
  const newProducts = products.length >= 8 ? products.slice(4, 8) : products.slice(0, Math.min(4, products.length));

  const ProductCard = ({ product, showArrow = false }) => {
    if (!product) return null;
    
    return (
      <div className="group cursor-pointer relative">
        <div className={`relative ${darkMode ? 'bg-gray-800' : 'bg-gray-100'} rounded-2xl overflow-hidden mb-3 aspect-square`}>
          {product.discount && (
            <div className="absolute top-3 left-3 bg-black text-white text-xs px-3 py-1 rounded-full font-medium z-10">
              -{product.discount}%
            </div>
          )}
          {product.isNew && !product.discount && (
            <div className="absolute top-3 left-3 bg-red-500 text-white text-xs px-3 py-1 rounded-full font-medium z-10">
              NEW
            </div>
          )}
          <Heart className={`absolute top-3 right-3 w-5 h-5 ${darkMode ? 'text-gray-400 hover:text-red-400' : 'text-gray-400 hover:text-red-500'} transition z-10 cursor-pointer`} />
          {showArrow && (
            <div className="absolute bottom-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md z-10">
              <ChevronRight className="w-5 h-5 text-gray-800" />
            </div>
          )}
          <img 
            src={product.image || getShoeImage(0)} 
            alt={product.name || 'Product'}
            className="w-full h-full object-cover p-4 group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              e.target.src = getShoeImage(Math.floor(Math.random() * 20));
            }}
          />
        </div>
        <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
          Сумки Аксессуары
        </div>
        <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
          {product.category || 'Le Bambino'}
        </div>
        <div className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
          {product.price ? product.price.toLocaleString('ru-RU') : '0'} ₽
        </div>
      </div>
    );
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-white'} font-sans transition-colors duration-300`}>
      {/* Header */}
      <header className={`${darkMode ? 'bg-gray-950' : 'bg-gray-800'} text-white sticky top-0 z-50`}>
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <nav className="hidden md:flex items-center space-x-6 text-sm flex-1">
            <a href="#" className="hover:text-gray-300 transition">ОБУВЬ</a>
            <a href="#" className="hover:text-gray-300 transition">SALE</a>
            <a href="#" className="hover:text-gray-300 transition">NEW</a>
            <a href="#" className="hover:text-gray-300 transition">АКСЕССУАРЫ</a>
          </nav>
          
          <div className="text-xl md:text-2xl font-bold tracking-wider flex-1 text-center">DEALER</div>
          
          <div className="flex items-center space-x-4 md:space-x-5 flex-1 justify-end">
            <Search className="w-5 h-5 cursor-pointer hover:text-gray-300 transition" />
            <Heart className="w-5 h-5 cursor-pointer hover:text-gray-300 transition hidden md:block" />
            <ShoppingCart className="w-5 h-5 cursor-pointer hover:text-gray-300 transition" />
            <User className="w-5 h-5 cursor-pointer hover:text-gray-300 transition hidden md:block" />
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full hover:bg-gray-700 transition"
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className={`relative h-[400px] md:h-[500px] ${darkMode ? 'bg-gradient-to-r from-gray-800 to-gray-700' : 'bg-gradient-to-r from-gray-700 to-gray-600'}`}>
        <div className="container mx-auto px-4 h-full flex items-center">
          <div className="text-white max-w-xl z-10">
            <h1 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
              РАСПРОДАЖА<br />
              ТОВАРОВ ДЛЯ НЕЕ
            </h1>
            <button className="bg-white text-gray-800 px-6 md:px-8 py-2 md:py-3 rounded-full font-medium hover:bg-gray-100 transition">
              НАЙТИ СКИДКИ
            </button>
          </div>
          <div className="absolute right-0 bottom-0 h-full w-1/2 hidden md:block">
            <img 
              src={bg}
              alt="Featured product"
              className="h-full w-full object-cover object-center"
            />
          </div>
        </div>
        
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2">
          <div className="w-12 md:w-20 h-1 bg-white"></div>
          <div className="w-12 md:w-20 h-1 bg-gray-400"></div>
          <div className="w-12 md:w-20 h-1 bg-gray-400"></div>
        </div>
      </section>

      {/* Categories */}
      <section className={`${darkMode ? 'bg-gray-900' : 'bg-white'} py-8 rounded-t-3xl -mt-8 relative z-10`}>
        <div className="container mx-auto px-4">
          <div className="flex justify-start md:justify-center space-x-4 md:space-x-8 overflow-x-auto pb-2">
            {categories.map((category, idx) => (
              <div key={idx} className="text-center cursor-pointer group flex-shrink-0">
                <div className={`w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden mb-2 mx-auto ring-2 ${darkMode ? 'ring-gray-700 group-hover:ring-gray-500' : 'ring-gray-200 group-hover:ring-gray-400'} transition`}>
                  <img 
                    src={category.img} 
                    alt={category.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className={`text-xs ${darkMode ? 'text-gray-300' : 'text-gray-700'} font-medium`}>{category.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Most Popular */}
      <section className="container mx-auto px-4 py-12">
        <div className="flex justify-between items-center mb-6">
          <h2 className={`text-xl md:text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Самое популярное сейчас</h2>
          <a href="#" className={`text-sm ${darkMode ? 'text-gray-400 hover:text-gray-200' : 'text-gray-600 hover:text-gray-900'} transition flex items-center gap-1`}>
            Показать <ChevronRight className="w-4 h-4" />
          </a>
        </div>
        
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {[...Array(4)].map((_, idx) => (
              <div key={idx} className="animate-pulse">
                <div className={`${darkMode ? 'bg-gray-800' : 'bg-gray-200'} rounded-2xl aspect-square mb-3`}></div>
                <div className={`h-4 ${darkMode ? 'bg-gray-800' : 'bg-gray-200'} rounded w-1/2 mb-2`}></div>
                <div className={`h-4 ${darkMode ? 'bg-gray-800' : 'bg-gray-200'} rounded w-3/4 mb-2`}></div>
                <div className={`h-6 ${darkMode ? 'bg-gray-800' : 'bg-gray-200'} rounded w-1/3`}></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {popularProducts.map((product) => (
              <ProductCard key={product.id} product={product} showArrow={true} />
            ))}
          </div>
        )}
      </section>

      {/* New Items */}
      <section className="container mx-auto px-4 py-12">
        <div className="flex justify-between items-center mb-6">
          <h2 className={`text-xl md:text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Новинки</h2>
          <a href="#" className={`text-sm ${darkMode ? 'text-gray-400 hover:text-gray-200' : 'text-gray-600 hover:text-gray-900'} transition flex items-center gap-1`}>
            Показать <ChevronRight className="w-4 h-4" />
          </a>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {newProducts.map((product) => (
            <ProductCard key={product.id} product={product} showArrow={true} />
          ))}
        </div>
      </section>

      {/* Category Grid - Одежда, Обувь, Аксессуары */}
      <section className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Одежда */}
          <div className="relative rounded-2xl overflow-hidden h-64 md:h-80 group cursor-pointer">
            <img 
              src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&h=800&fit=crop"
              alt="Одежда"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-6">
              <h3 className="text-white text-2xl font-bold">одежда</h3>
            </div>
          </div>
          
          {/* Обувь */}
          <div className="relative rounded-2xl overflow-hidden h-64 md:h-80 group cursor-pointer">
            <img 
              src="https://images.unsplash.com/photo-1539185441755-769473a23570?w=600&h=800&fit=crop"
              alt="Обувь"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-6">
              <h3 className="text-white text-2xl font-bold">обувь</h3>
            </div>
          </div>
          
          {/* Аксессуары */}
          <div className="relative rounded-2xl overflow-hidden h-64 md:h-80 group cursor-pointer">
            <img 
              src="https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&h=800&fit=crop"
              alt="Аксессуары"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-6">
              <h3 className="text-white text-2xl font-bold">аксессуары</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Сумки и Для спорта */}
      <section className="container mx-auto px-4 py-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Сумки */}
          <div className="relative rounded-2xl overflow-hidden h-64 group cursor-pointer">
            <img 
              src="https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800&h=600&fit=crop"
              alt="Сумки"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-6">
              <h3 className="text-white text-2xl font-bold">сумки</h3>
            </div>
          </div>
          
          {/* Для спорта */}
          <div className="relative rounded-2xl overflow-hidden h-64 group cursor-pointer">
            <img 
              src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&h=600&fit=crop"
              alt="Для спорта"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-6">
              <h3 className="text-white text-2xl font-bold">для спорта</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Гарантия лучшей цены */}
      <section className="container mx-auto px-4 py-12">
        <div className={`${darkMode ? 'bg-gray-800' : 'bg-gray-900'} text-white rounded-3xl overflow-hidden relative h-64 md:h-80`}>
          <img 
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&h=600&fit=crop"
            alt="Гарантия цены"
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 flex items-center px-8 md:px-12">
            <div className="max-w-2xl">
              <p className="text-sm mb-2 uppercase tracking-wider">ГАРАНТИРОВАНИЕ</p>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Гарантия лучшей<br/>цены</h2>
            </div>
          </div>
        </div>
      </section>

      {/* Подбираем пару по бюджету */}
      <section className="container mx-auto px-4 py-12">
        <div className="flex justify-between items-center mb-6">
          <h2 className={`text-xl md:text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Подбираем пару по бюджету</h2>
          <div className="flex gap-2">
            <button className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center">
              <ChevronRight className="w-4 h-4 rotate-180" />
            </button>
            <button className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {products.slice(8, 12).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Особенные категории */}
      <section className="container mx-auto px-4 py-12">
        <h2 className={`text-xl md:text-2xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Особенные категории</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Dealer Custom */}
          <div className="relative rounded-2xl overflow-hidden h-80 group cursor-pointer">
            <img 
              src="https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=800&h=800&fit=crop"
              alt="Dealer Custom"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-6">
              <p className="text-white/80 text-sm mb-2">На заказывание</p>
              <h3 className="text-white text-3xl font-bold mb-2">dealer custom</h3>
            </div>
          </div>
          
          {/* Pre-loved Dealer */}
          <div className="relative rounded-2xl overflow-hidden h-80 group cursor-pointer">
            <img 
              src="https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&h=800&fit=crop"
              alt="Pre-loved Dealer"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-6">
              <p className="text-white/80 text-sm mb-2">Винтаж</p>
              <h3 className="text-white text-3xl font-bold mb-2">pre-loved dealer</h3>
            </div>
          </div>
        </div>
      </section>

      {/* В наличии */}
      <section className="container mx-auto px-4 py-12">
        <div className="flex justify-between items-center mb-6">
          <h2 className={`text-xl md:text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>В наличии</h2>
          <a href="#" className={`text-sm ${darkMode ? 'text-gray-400 hover:text-gray-200' : 'text-gray-600 hover:text-gray-900'} transition flex items-center gap-1`}>
            Показать <ChevronRight className="w-4 h-4" />
          </a>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {products.slice(12, 16).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Продай свою пару вместе с нами */}
      <section className="container mx-auto px-4 py-12">
        <div className={`${darkMode ? 'bg-gray-800' : 'bg-gray-100'} rounded-3xl p-8 md:p-12`}>
          <div className="max-w-3xl">
            <h2 className={`text-2xl md:text-4xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Продай свою пару<br/>вместе с нами
            </h2>
            <p className={`text-sm md:text-base ${darkMode ? 'text-gray-400' : 'text-gray-600'} mb-6`}>
              Отправьте нам фотографии, и вы получите быструю оценку и лучшую цену за вашу обувь.
            </p>
            <div className="flex gap-4">
              <button className="bg-gray-900 text-white px-6 py-3 rounded-full font-medium hover:bg-gray-800 transition">
                Узнать больше
              </button>
              <button className={`${darkMode ? 'bg-gray-700 text-white' : 'bg-white text-gray-900'} px-6 py-3 rounded-full font-medium border ${darkMode ? 'border-gray-600' : 'border-gray-300'} hover:bg-gray-50 transition`}>
                Продать
              </button>
            </div>
          </div>
          <div className="mt-8 grid grid-cols-2 md:grid-cols-5 gap-4">
            {products.slice(0, 5).map((product, idx) => (
              <div key={idx} className="aspect-square rounded-xl overflow-hidden">
                <img 
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Скидка 7% */}
      <section className="container mx-auto px-4 py-12">
        <div className="relative rounded-3xl overflow-hidden h-64 md:h-80 bg-gray-900">
          <img 
            src="https://images.unsplash.com/photo-1556906781-9a412961c28c?w=1200&h=800&fit=crop"
            alt="Discount banner"
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-white">
              <h2 className="text-5xl md:text-6xl font-bold mb-4">Скидка 7%</h2>
              <p className="text-lg md:text-xl mb-6">На первую покупку</p>
              <div className="flex gap-4 justify-center">
                <input 
                  type="email" 
                  placeholder="Электронная почта"
                  className="px-6 py-3 rounded-full bg-white/90 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white"
                />
                <button className="bg-white text-gray-800 px-8 py-3 rounded-full font-medium hover:bg-gray-100 transition">
                  Отправить
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`${darkMode ? 'bg-gray-950 border-gray-800' : 'bg-gray-50 border-gray-200'} border-t mt-20`}>
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12 mb-12">
            <div>
              <h3 className={`text-2xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>DEALER</h3>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'} leading-relaxed mb-6`}>
                Ваш поставщик в мир лимитированного ассортимента с доставкой по всему миру
              </p>
            </div>

            <div>
              <h4 className={`font-semibold text-sm mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Каталог</h4>
              <ul className={`space-y-3 text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                <li><a href="#" className={`${darkMode ? 'hover:text-gray-200' : 'hover:text-gray-900'} transition`}>Одежда</a></li>
                <li><a href="#" className={`${darkMode ? 'hover:text-gray-200' : 'hover:text-gray-900'} transition`}>Обувь</a></li>
                <li><a href="#" className={`${darkMode ? 'hover:text-gray-200' : 'hover:text-gray-900'} transition`}>Аксессуары</a></li>
                <li><a href="#" className={`${darkMode ? 'hover:text-gray-200' : 'hover:text-gray-900'} transition`}>Сумки</a></li>
              </ul>
            </div>

            <div>
              <h4 className={`font-semibold text-sm mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Меню</h4>
              <ul className={`space-y-3 text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                <li><a href="#" className={`${darkMode ? 'hover:text-gray-200' : 'hover:text-gray-900'} transition`}>О нас</a></li>
                <li><a href="#" className={`${darkMode ? 'hover:text-gray-200' : 'hover:text-gray-900'} transition`}>Консьерж</a></li>
                <li><a href="#" className={`${darkMode ? 'hover:text-gray-200' : 'hover:text-gray-900'} transition`}>Клиентский сервис</a></li>
              </ul>
            </div>

            <div>
              <h4 className={`font-semibold text-sm mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Поддержка</h4>
              <ul className={`space-y-3 text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                <li><a href="#" className={`${darkMode ? 'hover:text-gray-200' : 'hover:text-gray-900'} transition`}>Доставка</a></li>
                <li><a href="#" className={`${darkMode ? 'hover:text-gray-200' : 'hover:text-gray-900'} transition`}>Оплата</a></li>
                <li><a href="#" className={`${darkMode ? 'hover:text-gray-200' : 'hover:text-gray-900'} transition`}>Частые вопросы</a></li>
              </ul>
            </div>
          </div>

          <div className={`pt-8 border-t ${darkMode ? 'border-gray-800 text-gray-400' : 'border-gray-200 text-gray-600'} flex flex-col md:flex-row flex-wrap items-center justify-between text-sm gap-4`}>
            <div className="flex items-center space-x-6">
              <a href="#" className={`${darkMode ? 'hover:text-gray-200' : 'hover:text-gray-900'} transition`}>Политика конфиденциальности</a>
            </div>
            <div className="flex items-center space-x-6">
              <a href="mailto:help@dealerclub.com" className={`${darkMode ? 'hover:text-gray-200' : 'hover:text-gray-900'} transition`}>help@dealerclub.com</a>
              <a href="tel:+79295550004" className={`${darkMode ? 'hover:text-gray-200' : 'hover:text-gray-900'} transition`}>+7 (929) 555-00-04</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ShoeStore;