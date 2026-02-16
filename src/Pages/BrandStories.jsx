import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import yeezyhead from '../assets/headyeezy.png';
import nike from '../assets/nike.jpg';
import adidas from '../assets/adidas.png';
import offwhite from '../assets/offwhite.jpg';
import { Moon, Sun } from 'lucide-react';
export default function BrandStories() {
  const [darkMode, setDarkMode] = useState(false)
  const [selectedBrand, setSelectedBrand] = useState('Nike')

  // Переключение dark mode
  const toggleDarkMode = () => {
    const newMode = !darkMode
    setDarkMode(newMode)
    localStorage.setItem('darkMode', newMode)
  }

  // Данные брендов
  const brands = [
    {
      name: 'Yeezy',
      image: yeezyhead,
      description: 'История бренда Kanye West'
    },
    {
      name: 'Nike',
      image: nike,
      description: 'Легендарный спортивный бренд'
    },
    {
      name: 'Adidas',
      image: adidas,
      description: 'Три полоски, которые изменили мир'
    },
    {
      name: 'Off-White',
      image: offwhite,
      description: 'Вирджил Абло и уличная мода'
    }
  ]

  // Коллекции для раздела "Взгляните на"
  const collections = [
    {
      title: 'NIKE SHOX TL DESERT PINK',
      image: 'https://static.nike.com/a/images/t_web_pdp_535_v2/f_auto,u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/faddb808-0632-4876-908d-96276f0e305a/NIKE+SHOX+TL.png',
      brand: 'Nike'
    },
    {
      title: 'NIKE P-6000',
      image: 'https://static.nike.com/a/images/t_web_pdp_535_v2/f_auto,u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/6a81c4ea-ff11-48f2-b438-f28242b21299/W+NIKE+P-6000.png',
      brand: 'Nike'
    },
    {
      title: 'NIKE AIR MAX 95 TL',
      image: 'https://static.nike.com/a/images/t_web_pdp_535_v2/f_auto,u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/912b8224-3dc8-489c-bf5e-c7870f1142ca/AIR+MAX+PLUS+%28GS%29.png',
      brand: 'Nike'
    }
  ]

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-white'} transition-colors duration-300`}>
      {/* Header */}
      <div className={`border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <Link to="/" className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-black'}`}>
                DEALER
              </Link>
              <nav className={`flex items-center gap-6 text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                 <Link to="/"><a className="hover:text-gray-300 transition">ГЛАВНАЯ</a></Link>
                                            <Link to="/productsmain"><a className="hover:text-gray-300 transition">ОБУВЬ</a></Link>
                                            <Link to="/about"><a className="hover:text-gray-300 transition">О НАС</a></Link>
                                             <Link to="/konserj"><a className="hover:text-gray-300 transition">КОНСЬЕРЖ</a></Link>
                                             <Link to="/konsignation"><a className="hover:text-gray-300 transition">КОНСИГНАЦИЯ</a></Link>
                                              <Link to="/journal"><a className="hover:text-gray-300 transition">ЖУРНАЛ</a></Link>
                                               <Link to="/clientsask"><a className="hover:text-gray-300 transition">ВОПРОСЫ</a></Link>
              </nav>
            </div>

            <div className="flex items-center gap-4">
             
              
              <button onClick={toggleDarkMode} className={`p-2 rounded-lg transition ${
                darkMode ? 'bg-gray-800 text-yellow-400 hover:bg-gray-700' : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
              }`}>
                 {darkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Title */}
        <h1 className={`text-6xl font-bold mb-12 ${darkMode ? 'text-white' : 'text-black'}`}>
          ИСТОРИИ<br />БРЕНДОВ
        </h1>

        {/* Brands Grid - Row 1 */}
        <div className="grid grid-cols-4 gap-6 mb-6">
          {brands.map((brand, index) => (
            <Link
              key={`row1-${index}`}
              to={`/${brand.name.toLowerCase()}`}
              className="group cursor-pointer"
            >
              <div className="aspect-[4/3] rounded-2xl overflow-hidden mb-3 relative">
                <img
                  src={brand.image}
                  alt={brand.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
              </div>
              <h3 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-black'}`}>
                {brand.name}
              </h3>
            </Link>
          ))}
        </div>

        {/* Brands Grid - Row 2 */}
        <div className="grid grid-cols-4 gap-6 mb-6">
          {brands.map((brand, index) => (
            <Link
              key={`row2-${index}`}
              to={`/brand/${brand.name.toLowerCase()}`}
              className="group cursor-pointer"
            >
              <div className="aspect-[4/3] rounded-2xl overflow-hidden mb-3 relative">
                <img
                  src={brand.image}
                  alt={brand.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
              </div>
              <h3 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-black'}`}>
                {brand.name}
              </h3>
            </Link>
          ))}
        </div>

        {/* Brands Grid - Row 3 */}
        <div className="grid grid-cols-4 gap-6 mb-16">
          {brands.map((brand, index) => (
            <Link
              key={`row3-${index}`}
              to={`/brand/${brand.name.toLowerCase()}`}
              className="group cursor-pointer"
            >
              <div className="aspect-[4/3] rounded-2xl overflow-hidden mb-3 relative">
                <img
                  src={brand.image}
                  alt={brand.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
              </div>
              <h3 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-black'}`}>
                {brand.name}
              </h3>
            </Link>
          ))}
        </div>

        {/* "Взгляните на" Section */}
        <div className={`border-t pt-16 ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
          <div className="flex items-center justify-center gap-8 mb-12">
            <button className={`w-10 h-10 rounded-full flex items-center justify-center ${
              darkMode ? 'bg-gray-800 text-white' : 'bg-gray-200 text-black'
            }`}>
              ←
            </button>

            <h2 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-black'}`}>
              Взгляните на
            </h2>

            <div className="flex items-center gap-2">
              <span className={`text-5xl font-bold ${darkMode ? 'text-white' : 'text-black'}`}>
                NIKE
              </span>
            </div>

            <button className={`w-10 h-10 rounded-full flex items-center justify-center ${
              darkMode ? 'bg-gray-800 text-white' : 'bg-gray-200 text-black'
            }`}>
              →
            </button>
          </div>

          {/* Collections Grid */}
          <div className="grid grid-cols-3 gap-6">
            {collections.map((collection, index) => (
              <Link
                key={index}
                to={`/collection/${collection.title.toLowerCase().replace(/\s+/g, '-')}`}
                className="group cursor-pointer relative"
              >
                <div className="aspect-[3/4] rounded-2xl overflow-hidden relative">
                  <img
                    src={collection.image}
                    alt={collection.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  
                  {/* Title Overlay */}
                  <div className="absolute top-4 left-4">
                    <h3 className="text-white text-xl font-bold">
                      {collection.title}
                    </h3>
                  </div>

                  {/* Arrow Button */}
                  <button className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white group-hover:bg-white/30 transition">
                    →
                  </button>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className={`border-t mt-20 ${darkMode ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-gray-50'}`}>
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid grid-cols-4 gap-8">
            <div>
              <h3 className={`text-2xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-black'}`}>
                DEALER
              </h3>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Ваш поставщик в мире лимитированного стрита с доставкой по всему миру
              </p>
            </div>

            <div>
              <h4 className={`font-semibold mb-4 ${darkMode ? 'text-white' : 'text-black'}`}>
                Каталог
              </h4>
              <ul className={`space-y-2 text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                <li><Link to="/" className="hover:underline">Одежда</Link></li>
                <li><Link to="/" className="hover:underline">Обувь</Link></li>
                <li><Link to="/" className="hover:underline">Аксессуары</Link></li>
                <li><Link to="/" className="hover:underline">Сумки</Link></li>
                <li><Link to="/" className="hover:underline">Товары для спорта</Link></li>
                <li><Link to="/" className="hover:underline">Pre-loved</Link></li>
                <li><Link to="/" className="hover:underline">Custom</Link></li>
              </ul>
            </div>

            <div>
              <h4 className={`font-semibold mb-4 ${darkMode ? 'text-white' : 'text-black'}`}>
                Меню
              </h4>
              <ul className={`space-y-2 text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                <li><Link to="/" className="hover:underline">О нас</Link></li>
                <li><Link to="/" className="hover:underline">Продать свою одежду</Link></li>
                <li><Link to="/" className="hover:underline">Консьерж</Link></li>
                <li><Link to="/" className="hover:underline">Клиентский сервис</Link></li>
              </ul>
            </div>

            <div>
              <h4 className={`font-semibold mb-4 ${darkMode ? 'text-white' : 'text-black'}`}>
                Поддержка
              </h4>
              <ul className={`space-y-2 text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                <li><Link to="/" className="hover:underline">Доставка</Link></li>
                <li><Link to="/" className="hover:underline">Оплата</Link></li>
                <li><Link to="/" className="hover:underline">Частые вопросы</Link></li>
                <li><Link to="/" className="hover:underline">Клиентский сервис</Link></li>
                <li><Link to="/" className="hover:underline">Отследить заказ</Link></li>
              </ul>
            </div>
          </div>

          <div className={`flex items-center justify-between mt-12 pt-8 border-t ${
            darkMode ? 'border-gray-700' : 'border-gray-200'
          }`}>
            <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Политика конфиденциальности | Пользовательское соглашение
            </p>
            <div className="flex gap-4">
              <a href="#" className={`text-sm ${darkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-black'}`}>
                info@dealermsk.com
              </a>
              <a href="#" className={`text-sm ${darkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-black'}`}>
                +7 (999) 555-00-04
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}