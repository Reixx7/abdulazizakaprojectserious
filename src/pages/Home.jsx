import React, { useState, useMemo, useEffect } from 'react';
import { Search, ShoppingCart, User, Heart, Menu, ChevronDown, Loader2, Moon, Sun } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  const [sneakersData, setSneakersData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [priceRange, setPriceRange] = useState([0, 60000]);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedColors, setSelectedColors] = useState([]);
  const [sortBy, setSortBy] = useState('default');
  const [darkMode, setDarkMode] = useState(false);

  // Fetch data from API
  useEffect(() => {
    const fetchSneakers = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://69822692c9a606f5d449399c.mockapi.io/api/products');
        
        if (!response.ok) {
          throw new Error('Ошибка загрузки данных');
        }
        
        const data = await response.json();
        setSneakersData(data);
        setError(null);
      } catch (err) {
        setError(err.message);
        console.error('Ошибка при загрузке данных:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchSneakers();
  }, []);

  // Get unique values for filters
  const brands = useMemo(() => {
    return [...new Set(sneakersData.map(item => item.brand))];
  }, [sneakersData]);

  const categories = useMemo(() => {
    return [...new Set(sneakersData.map(item => item.category))];
  }, [sneakersData]);
  
  // Extract unique colors from all sneakers
  const allColors = useMemo(() => {
    const colorMap = new Map();
    sneakersData.forEach(sneaker => {
      if (sneaker.color_palette && Array.isArray(sneaker.color_palette)) {
        sneaker.color_palette.forEach(color => {
          if (!colorMap.has(color)) {
            colorMap.set(color, color);
          }
        });
      }
    });
    return Array.from(colorMap.values());
  }, [sneakersData]);

  // Filter and sort sneakers
  const filteredSneakers = useMemo(() => {
    let filtered = sneakersData.filter(sneaker => {
      const matchesSearch = sneaker.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          sneaker.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (sneaker.color_name && sneaker.color_name.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesPrice = sneaker.final_price >= priceRange[0] && sneaker.final_price <= priceRange[1];
      const matchesBrand = selectedBrands.length === 0 || selectedBrands.includes(sneaker.brand);
      const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(sneaker.category);
      const matchesColor = selectedColors.length === 0 || 
                          (sneaker.color_palette && sneaker.color_palette.some(color => selectedColors.includes(color)));

      return matchesSearch && matchesPrice && matchesBrand && matchesCategory && matchesColor;
    });

    // Sort
    if (sortBy === 'price-asc') {
      filtered.sort((a, b) => a.final_price - b.final_price);
    } else if (sortBy === 'price-desc') {
      filtered.sort((a, b) => b.final_price - a.final_price);
    } else if (sortBy === 'name') {
      filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    return filtered;
  }, [sneakersData, searchQuery, priceRange, selectedBrands, selectedCategories, selectedColors, sortBy]);

  const toggleBrand = (brand) => {
    setSelectedBrands(prev =>
      prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]
    );
  };

  const toggleCategory = (category) => {
    setSelectedCategories(prev =>
      prev.includes(category) ? prev.filter(c => c !== category) : [...prev, category]
    );
  };

  const toggleColor = (color) => {
    setSelectedColors(prev =>
      prev.includes(color) ? prev.filter(c => c !== color) : [...prev, color]
    );
  };

  const resetFilters = () => {
    setSearchQuery('');
    setPriceRange([0, 60000]);
    setSelectedBrands([]);
    setSelectedCategories([]);
    setSelectedColors([]);
    setSortBy('default');
  };

  // Loading State
  if (loading) {
    return (
      <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'} flex items-center justify-center transition-colors`}>
        <div className="text-center">
          <Loader2 className={`w-12 h-12 animate-spin ${darkMode ? 'text-gray-400' : 'text-gray-600'} mx-auto mb-4`} />
          <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} text-lg`}>Загрузка товаров...</p>
        </div>
      </div>
    );
  }

  // Error State
  if (error) {
    return (
      <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'} flex items-center justify-center transition-colors`}>
        <div className="text-center">
          <p className="text-red-600 text-lg mb-4">Ошибка: {error}</p>
          <button
            onClick={() => window.location.reload()}
            className={`px-6 py-2 ${darkMode ? 'bg-white text-black' : 'bg-black text-white'} rounded-lg hover:opacity-90 transition-opacity`}
          >
            Обновить страницу
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-white'} transition-colors duration-300`}>
    

      {/* Main Header */}
      <header className={` text-white  border-b relative top-0 z-50 transition-colors`}>
       <div className=" absolute  container z-55 mx-auto  px-8 py-3 flex items-center gap-30">
                 <nav className="hidden md:flex items-center ml-90 space-x-6 text-sm ">
                 
                  <Link to="/"><a className="hover:text-gray-300 transition">ГЛАВНАЯ</a></Link>
                             <Link to="/productsmain"><a className="hover:text-gray-300 transition">ОБУВЬ</a></Link>
                             <Link to="/about"><a className="hover:text-gray-300 transition">О НАС</a></Link>
                              <Link to="/konserj"><a className="hover:text-gray-300 transition">КОНСЬЕРЖ</a></Link>
                              <Link to="/konsignation"><a className="hover:text-gray-300 transition">КОНСИГНАЦИЯ</a></Link>
                               <Link to="/journal"><a className="hover:text-gray-300 transition">ЖУРНАЛ</a></Link>
                                <Link to="/clientsask"><a className="hover:text-gray-300 transition">ВОПРОСЫ</a></Link>
                 </nav>
                 
                 <div className="text-xl md:text-2xl font-bold tracking-wider flex-1 text-center">DEALER</div>
                 
                 <div className="flex items-center space-x-4 md:space-x-5 flex-1 justify-end">
                  <label htmlFor="search-input"> <Search className="w-5 h-5 cursor-pointer hover:text-gray-300 transition" /></label>
                   <Link to="/cart" className="relative">
          <ShoppingCart className="w-5 h-5 cursor-pointer hover:text-gray-300 transition" />
          {/* Показываем количество товаров */}
          {(() => {
            const cart = JSON.parse(localStorage.getItem('cart')) || []
            const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)
            return totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )
          })()}
        </Link>
                   
                   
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

      {/* Hero Banner with Background Image */}
      <div className="relative overflow-hidden" style={{ height: '300px' }}>
        <img 
          src="https://images.unsplash.com/photo-1556906781-9a412961c28c?w=1920&h=600&fit=crop"
          alt="Hero Background"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30"></div>
        <div className="absolute inset-0 flex items-center">
          <div className="max-w-7xl mx-auto px-4 w-full">
            <div className="text-white">
              <p className="text-sm mb-2 opacity-90">Главная / Каталог /</p>
              <h2 className="text-5xl font-bold tracking-wide">ОБУВЬ</h2>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex gap-8">
          {/* Sidebar Filters */}
          <aside className="w-64 flex-shrink-0">
            <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} rounded-lg p-6 sticky top-24 border transition-colors`}>
              <div className="flex justify-between items-center mb-6">
                <h3 className={`font-bold text-lg ${darkMode ? 'text-white' : 'text-black'}`}>Фильтры</h3>
                <button 
                  onClick={resetFilters}
                  className="text-sm text-blue-600 hover:text-blue-800 transition"
                >
                  Сбросить
                </button>
              </div>

              {/* Categories */}
              <div className="mb-6">
                <h4 className={`font-semibold mb-3 ${darkMode ? 'text-gray-200' : 'text-black'}`}>Категории</h4>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {categories.map(category => (
                    <label key={category} className="flex items-center gap-2 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={selectedCategories.includes(category)}
                        onChange={() => toggleCategory(category)}
                        className="rounded"
                      />
                      <span className={`text-sm ${darkMode ? 'text-gray-300 group-hover:text-white' : 'text-gray-700 group-hover:text-black'} transition`}>
                        {category}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Brands */}
              <div className="mb-6">
                <h4 className={`font-semibold mb-3 ${darkMode ? 'text-gray-200' : 'text-black'}`}>Бренды</h4>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {brands.map(brand => (
                    <label key={brand} className="flex items-center gap-2 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={selectedBrands.includes(brand)}
                        onChange={() => toggleBrand(brand)}
                        className="rounded"
                      />
                      <span className={`text-sm ${darkMode ? 'text-gray-300 group-hover:text-white' : 'text-gray-700 group-hover:text-black'} transition`}>
                        {brand}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="mb-6">
                <h4 className={`font-semibold mb-3 ${darkMode ? 'text-gray-200' : 'text-black'}`}>Цена</h4>
                <div className="space-y-3">
                  <div className="flex gap-2">
                    <input
                      type="number"
                      value={priceRange[0]}
                      onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                      className={`w-full px-3 py-2 border rounded text-sm ${
                        darkMode 
                          ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                          : 'bg-white border-gray-300 text-black'
                      }`}
                      placeholder="От"
                    />
                    <input
                      type="number"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                      className={`w-full px-3 py-2 border rounded text-sm ${
                        darkMode 
                          ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                          : 'bg-white border-gray-300 text-black'
                      }`}
                      placeholder="До"
                    />
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="60000"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                    className="w-full"
                  />
                </div>
              </div>

              {/* Color Filter */}
              {allColors.length > 0 && (
                <div className="mb-6">
                  <h4 className={`font-semibold mb-3 ${darkMode ? 'text-gray-200' : 'text-black'}`}>Цвет</h4>
                  <div className="grid grid-cols-5 gap-2 max-h-48 overflow-y-auto">
                    {allColors.map(color => (
                      <button
                        key={color}
                        onClick={() => toggleColor(color)}
                        className={`w-10 h-10 rounded-full border-2 transition-all ${
                          selectedColors.includes(color) 
                            ? darkMode ? 'border-white scale-110' : 'border-black scale-110'
                            : darkMode ? 'border-gray-600 hover:border-gray-400' : 'border-gray-300 hover:border-gray-400'
                        }`}
                        style={{ backgroundColor: color }}
                        title={color}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            {/* Search and Sort */}
            <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} rounded-lg p-4 mb-6 border transition-colors`}>
              <div className="flex gap-4 items-center">
                <div className="flex-1 relative">
                  <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`} />
                  <input
                    id="search-input"
                   type="text"
                    placeholder="Поиск кроссовок..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className={`w-full pl-10 pr-4 py-2 border rounded-lg transition-colors ${
                      darkMode 
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                        : 'bg-white border-gray-300 text-black'
                    }`}
                  />
                </div>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className={`px-4 py-2 border rounded-lg transition-colors ${
                    darkMode 
                      ? 'bg-gray-700 border-gray-600 text-white' 
                      : 'bg-white border-gray-300 text-black'
                  }`}
                >
                  <option value="default">По умолчанию</option>
                  <option value="price-asc">Цена: по возрастанию</option>
                  <option value="price-desc">Цена: по убыванию</option>
                  <option value="name">По названию</option>
                </select>
              </div>
            </div>

            {/* Results Count */}
            <div className={`mb-4 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Найдено: {filteredSneakers.length} товаров
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredSneakers.map(sneaker => (
               <div key={sneaker.id} className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} rounded-lg overflow-hidden border hover:shadow-lg transition-all group`}>
                  <div className="relative aspect-square overflow-hidden bg-gray-100">
                <Link 
    key={sneaker.id} 
    to={`/product/${sneaker.id}`}
    className="group"
  >      <img
                      src={sneaker.main_image}
                      alt={sneaker.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/400x400?text=No+Image';
                      }}
                    /> </Link>
                    {sneaker.discount && (
                      <span className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded text-sm font-semibold">
                        -{sneaker.discount}%
                      </span>
                    )}
                    <button className="absolute top-2 left-2 p-2 bg-white rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity">
                      <Heart className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="p-4">
                    <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'} mb-1`}>{sneaker.brand}</p>
                    <h3 className={`font-semibold mb-1 ${darkMode ? 'text-white' : 'text-black'}`}>{sneaker.name}</h3>
                    <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'} mb-2 line-clamp-2`}>{sneaker.subtitle}</p>
                    
                    {/* Color Palette */}
                    {sneaker.color_palette && sneaker.color_palette.length > 0 && (
                      <div className="flex gap-1 mb-3">
                        {sneaker.color_palette.map((color, idx) => (
                          <div
                            key={idx}
                            className={`w-4 h-4 rounded-full border ${darkMode ? 'border-gray-600' : 'border-gray-300'}`}
                            style={{ backgroundColor: color }}
                          />
                        ))}
                      </div>
                    )}

                    <div className="flex items-center gap-30">
                      <div>
                        {sneaker.discount ? (
                          <div className="flex items-center gap-2">
                            <span className={`font-bold text-lg ${darkMode ? 'text-white' : 'text-black'}`}>
                              {sneaker.final_price.toLocaleString()} ₽
                            </span>
                            <span className={`text-sm ${darkMode ? 'text-gray-500' : 'text-gray-400'} line-through`}>
                              {sneaker.price.toLocaleString()} ₽
                            </span>
                          </div>
                        ) : (
                          <span className={`font-bold text-lg ${darkMode ? 'text-white' : 'text-black'}`}>
                            {sneaker.final_price.toLocaleString()} ₽
                          </span>
                        )}
                      </div> 
                      <button 
    onClick={() => {
      // Получаем текущую корзину
      const cart = JSON.parse(localStorage.getItem('cart')) || []
      
      // Проверяем, есть ли уже товар в корзине
      const existingItem = cart.find(item => item.id === sneaker.id)
      
      if (existingItem) {
        // Увеличиваем количество
        existingItem.quantity += 1
        localStorage.setItem('cart', JSON.stringify(cart))
        alert('Количество товара увеличено!')
      } else {
        // Добавляем новый товар
        const newItem = {
          id: sneaker.id,
          name: sneaker.name,
          price: sneaker.price,
          brand: sneaker.brand,
          category: sneaker.category,
          main_image: sneaker.main_image,
          quantity: 1
        }
        cart.push(newItem)
        localStorage.setItem('cart', JSON.stringify(cart))
        
      }
    }}
    className={` py-0.5 w-10 h-10 px-2 rounded-lg font-medium transition ${
      darkMode 
        ? 'bg-blue-600 text-white hover:bg-blue-700' 
        : 'bg-black text-white hover:bg-gray-800'
    }`}
  >
   <ShoppingCart/>
  </button>
                    </div>
                  </div>
                </div> 
              ))}
            </div>

            {/* No Results */}
            {filteredSneakers.length === 0 && (
              <div className="text-center py-12">
                <p className={`${darkMode ? 'text-gray-400' : 'text-gray-500'} text-lg mb-4`}>Товары не найдены</p>
                <button
                  onClick={resetFilters}
                  className={`px-6 py-2 ${darkMode ? 'bg-white text-black hover:bg-gray-200' : 'bg-black text-white hover:bg-gray-800'} rounded-lg transition-colors`}
                >
                  Сбросить фильтры
                </button>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Footer */}
      <footer className={`${darkMode ? 'bg-gray-950 border-gray-800' : 'bg-white border-gray-200'} border-t mt-12 transition-colors`}>
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className={`font-bold text-lg mb-4 ${darkMode ? 'text-white' : 'text-black'}`}>DEALER</h3>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Лучший магазин премиальных кроссовок и аутентичной уличной одежды
              </p>
            </div>
            <div>
              <h4 className={`font-semibold mb-4 ${darkMode ? 'text-white' : 'text-black'}`}>Каталог</h4>
              <ul className={`space-y-2 text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                <li><a href="#" className={`${darkMode ? 'hover:text-white' : 'hover:text-black'} transition`}>Кроссовки</a></li>
                <li><a href="#" className={`${darkMode ? 'hover:text-white' : 'hover:text-black'} transition`}>Одежда</a></li>
                <li><a href="#" className={`${darkMode ? 'hover:text-white' : 'hover:text-black'} transition`}>Аксессуары</a></li>
                <li><a href="#" className={`${darkMode ? 'hover:text-white' : 'hover:text-black'} transition`}>Бренды</a></li>
              </ul>
            </div>
            <div>
              <h4 className={`font-semibold mb-4 ${darkMode ? 'text-white' : 'text-black'}`}>Меню</h4>
              <ul className={`space-y-2 text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                <li><a href="#" className={`${darkMode ? 'hover:text-white' : 'hover:text-black'} transition`}>О нас</a></li>
                <li><a href="#" className={`${darkMode ? 'hover:text-white' : 'hover:text-black'} transition`}>Контакты</a></li>
                <li><a href="#" className={`${darkMode ? 'hover:text-white' : 'hover:text-black'} transition`}>Доставка</a></li>
                <li><a href="#" className={`${darkMode ? 'hover:text-white' : 'hover:text-black'} transition`}>Оплата</a></li>
              </ul>
            </div>
            <div>
              <h4 className={`font-semibold mb-4 ${darkMode ? 'text-white' : 'text-black'}`}>Поддержка</h4>
              <ul className={`space-y-2 text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                <li><a href="#" className={`${darkMode ? 'hover:text-white' : 'hover:text-black'} transition`}>Доставка</a></li>
                <li><a href="#" className={`${darkMode ? 'hover:text-white' : 'hover:text-black'} transition`}>Возврат товара</a></li>
                <li><a href="#" className={`${darkMode ? 'hover:text-white' : 'hover:text-black'} transition`}>Частые вопросы</a></li>
                <li><a href="#" className={`${darkMode ? 'hover:text-white' : 'hover:text-black'} transition`}>Отследить заказ</a></li>
              </ul>
            </div>
          </div>
          <div className={`border-t ${darkMode ? 'border-gray-800' : 'border-gray-200'} mt-8 pt-8 text-center text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            <p>+7 (925) 555-00-01 | info@dealer.com</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;