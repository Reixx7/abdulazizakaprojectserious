import React, { useState, useEffect } from 'react';
import { Heart, Search, ShoppingCart, User, Moon, Sun, ChevronRight } from 'lucide-react';
import bg from '../assets/фон.jpg';
import mgrid1 from '../assets/maingrid1.png';
import mgrid2 from '../assets/maingrid2.png';
import mgrid3 from '../assets/maingrid3.png';
import mgrid4 from '../assets/maingrid4.png';
import mgrid5 from '../assets/maingrid5.png';
import { Link } from 'react-router-dom';
const ShoeStore = () => {
  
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
const yeezyProducts = [
    { name: 'Nike Shox TL White', subtitle: 'Unisex Shoes', price: '29 990₽', image: 'https://static.nike.com/a/images/t_web_pdp_535_v2/f_auto,u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/ycmgssxdcamldzlwngig/NIKE+SHOX+TL.png' },
    {name: 'Nike Dunk Low Particle Rose', subtitle:'Women\'s Shoes '  , price: '18 090₽', image: 'https://static.nike.com/a/images/t_web_pdp_535_v2/f_auto,u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/c6fa4f1a-1f0b-4491-9f9d-efcfb73007fe/W+NIKE+DUNK+LOW.png',} ,
    { name: 'Nike Air Max 90 White', subtitle: 'Men\'s Shoes', price: '19 990₽', image: ' https://static.nike.com/a/images/t_web_pdp_535_v2/f_auto,u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/571c4115-9413-47b7-9bd0-c5d7b82d91a0/AIR+MAX+90.png' },
    { name: 'Nike P-6000 Shadow Pink', subtitle: 'Women\'s Shoes', price: '25 990₽', image:  'https://static.nike.com/a/images/t_web_pdp_535_v2/f_auto,u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/6a81c4ea-ff11-48f2-b438-f28242b21299/W+NIKE+P-6000.png ' }, 
  ];
     const productsofNew = [
      { id: 1, name: 'adidas Yeezy Boost 350 V2 MX Dark Salt', price: '21 090₽', image: 'https://www.kershkicks.co.uk/cdn/shop/files/b22507fe-4188-48fc-8b30-403333464f62_jpg.webp?v=1744832471&width=533', isNew: true },
      { id: 2, name: 'Adidas YEEZY 500 Beige', price: '21 090₽', image: 'https://meet-market.ru/_ipx/_/https://cdn.meet-market.ru/s3/products/DB2908/01_DB2908-859e3f17-dcd7-4e2c-b1ce-9c1c8a661bbd.webp', isNew: true },
      { id: 3, name: 'Adidas Yeezy Boost 600 Boots Dark Salt', price: '21 090₽', image: 'https://s0.rbk.ru/v6_top_pics/media/img/1/93/756069218031931.jpg', isNew: true },
     { id: 4, name: 'Adidas&Nike Boost 700 Red', price: '21 090₽', image: 'https://s0.rbk.ru/v6_top_pics/media/img/9/39/756069215861399.jpg', isNew: true },
   
    ]; 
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
      <header className={`  h-[600px] text-white relative top-0  z-50`}>
        <div className=" absolute  container z-55 mx-auto  px-8 py-3 flex items-center gap-30">
          <nav className="hidden md:flex items-center ml-90 space-x-6 text-sm ">
             <Link to="/"><a className="hover:text-gray-300 transition">ГЛАВНАЯ</a></Link>
           <Link to="/productsmain"><a className="hover:text-gray-300 transition">ОБУВЬ</a></Link>
           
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
        {/* Hero Section */}
      <section className={` h-[600px] md:h-[500px] ${darkMode ? 'bg-linear-to-r from-gray-800 to-gray-700' : 'bg-linear-to-r from-gray-700 to-gray-600'}`}>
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
          <div className=" absolute right-0 bottom-0 h-full w-full hidden md:block">
            <img 
              src={bg}
              alt="Featured product"
              className="  h-full w-full object-cover object-center"
            />
          </div>
        </div>
        
       
      </section>
      </header>

      

      {/* Categories */}
      

      {/* Most Popular */}
      <section className="container h-170 mx-auto px-4 py-12">
        <div className="flex justify-between items-center mb-6">
          <h2 className={`text-xl md:text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Самое популярное сейчас</h2>
          <a href="#" className={`text-sm ${darkMode ? 'text-gray-400 hover:text-gray-200' : 'text-gray-600 hover:text-gray-900'} transition flex items-center gap-1`}>
            Показать <ChevronRight className="w-4 h-4" />
          </a>
        </div>
        <div className="flex">
       {yeezyProducts.map((product, index) => (
                  <div key={index} className="text-center  w-90 h-40">
                    <div className={`rounded-xl  w-85 h-105 p-4 mb-3 transition-colors duration-300 ${darkMode ? 'bg-gray-800' : 'bg-gray-100'}`}>
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full"
                      />
                    </div>
                    <p className={`text-sm mb-1 transition-colors duration-300 ${darkMode ? 'text-gray-300' : 'text-black'}`}>
                      Кроссовки {product.name}
                    </p>
                    <p className={`text-xs mb-2 transition-colors duration-300 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      {product.subtitle}
                    </p>
                    <p className={`font-bold transition-colors duration-300 ${darkMode ? 'text-white' : 'text-black'}`}>
                      {product.price}
                    </p>
                  </div>
                ))} </div>
      </section>

      {/* New Items */}
      <section className="container mx-auto px-4 py-12">
        <div className="flex justify-between items-center mb-6">
          <h2 className={`text-xl md:text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Новинки</h2>
          <a href="#" className={`text-sm ${darkMode ? 'text-gray-400 hover:text-gray-200' : 'text-gray-600 hover:text-gray-900'} transition flex items-center gap-1`}>
            Показать <ChevronRight className="w-4 h-4" />
          </a>
        </div>
        <div className='flex gap-15'>
         {productsofNew.map((product) => (
                            <div key={product.id} className="group w-90 h-100  cursor-pointer">
                              <div className={`relative rounded-xl overflow-hidden mb-3 transition-colors duration-300 ${darkMode ? 'bg-gray-700' : 'bg-gray-100'}`}>
                                {product.isNew && (
                                  <span className="absolute top-3 left-3 bg-black text-white text-xs px-3 py-1 rounded-full z-10">
                                    NEW
                                  </span>
                                )}
                                <button className={`absolute top-3 right-3 rounded-full p-2 opacity-0 group-hover:opacity-100 transition-all z-10 ${darkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-white hover:bg-gray-100'}`}>
                                  <Heart size={16} className={darkMode ? 'text-white' : 'text-black'} />
                                </button>
                                <img
                                  src={product.image}
                                  alt={product.name}
                                  className="w-full h-68 object-cover"
                                />
                              </div>
                              <h4 className={`text-sm text-center mb-1 transition-colors duration-300 ${darkMode ? 'text-gray-300' : 'text-black'}`}>
                                {product.name}
                              </h4>
                              <p className={`text-center font-bold transition-colors duration-300 ${darkMode ? 'text-white' : 'text-black'}`}>
                                {product.price}
                              </p>
                            </div>
                          ))} </div>
        
      </section>

      {/* Category Grid - Одежда, Обувь, Аксессуары */}
       <div
       className="container mx-auto px-4 py-12  flex gap-15 items-center justify-center"> 
      <div className='flex gap-5'>
       <div className=' relative w-[383px] h-[470px]'>
        <img src={mgrid1} alt="" className='  w-full h-full ' />
        <h1 className={`text-4xl absolute top-100 left-5 font-bold text-white`}>Одежда</h1>
    
       </div>
        <div className=' relative w-[383px] h-[470px]'>
        <img src={mgrid2} alt="" className='  w-full h-full ' />
        <h1 className={`text-4xl absolute top-100 left-5 font-bold text-white`}>Обувь</h1>
    
       </div>
       </div >
       <div className='flex flex-col gap-5'>
         <div className=' relative w-[383px] h-[142px]'>
        <img src={mgrid3} alt="" className='  w-full h-full ' />
        <h1 className={`text-4xl absolute top-20 left-5 font-bold text-white`}>Аксессуары</h1>
    
       </div>
         <div className=' relative w-[383px] h-[142px]'>
        <img src={mgrid4} alt="" className='  w-full h-full ' />
        <h1 className={`text-4xl absolute top-20 left-5 font-bold text-white`}>Сумки</h1>
    
       </div>
         <div className=' relative w-[383px] h-[142px]'>
        <img src={mgrid5} alt="" className='  w-full h-full ' />
        <h1 className={`text-4xl absolute top-20 left-5 font-bold text-white`}>Для спорта</h1>
    
       </div>
       </div>
       
       
       </div>
     
     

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
            <div className="absolute inset-0 bg-linear-to-t from-black/70 to-transparent flex flex-col justify-end p-6">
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
            <div className="absolute inset-0 bg-linear-to-t from-black/70 to-transparent flex flex-col justify-end p-6">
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