import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Heart, ShoppingBag, Search, Moon, Sun,  } from 'lucide-react';
import yeezyhead from '../assets/headyeezy.png';
import nike from '../assets/nike.jpg';
import adidas from '../assets/adidas.png';
import offwhite from '../assets/offwhite.jpg';
import { Link } from 'react-router-dom';

const YeezyBrandPage = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

   const products = [
      { id: 1, name: 'adidas Yeezy Boost 350 V2 MX Dark Salt', price: '21 090₽', image: 'https://www.kershkicks.co.uk/cdn/shop/files/b22507fe-4188-48fc-8b30-403333464f62_jpg.webp?v=1744832471&width=533', isNew: true },
      { id: 2, name: 'Adidas YEEZY 500 Beige', price: '21 090₽', image: 'https://meet-market.ru/_ipx/_/https://cdn.meet-market.ru/s3/products/DB2908/01_DB2908-859e3f17-dcd7-4e2c-b1ce-9c1c8a661bbd.webp', isNew: true },
      { id: 3, name: 'Adidas Yeezy Boost 600 Boots Dark Salt', price: '21 090₽', image: 'https://s0.rbk.ru/v6_top_pics/media/img/1/93/756069218031931.jpg', isNew: true },
    ];
  
    const yeezyProducts = [
      { name: 'Yeezy 500 Black', subtitle: 'adidas Yeezy Boost 350 V2 MX Dark Salt', price: '23 990₽', image: 'https://www.kershkicks.co.uk/cdn/shop/files/b22507fe-4188-48fc-8b30-403333464f62_jpg.webp?v=1744832471&width=533' },
      { name: 'Yeezy 500 Black', subtitle: 'Adidas YEEZY 500 Beige', price: '19 990₽', image: 'https://meet-market.ru/_ipx/_/https://cdn.meet-market.ru/s3/products/DB2908/01_DB2908-859e3f17-dcd7-4e2c-b1ce-9c1c8a661bbd.webp' },
      {name: 'Adidas Yeezy Boost 600 Boots Dark Salt', subtitle:' Yeezy 500 Black'  , price: '21 090₽', image: 'https://s0.rbk.ru/v6_top_pics/media/img/1/93/756069218031931.jpg',}
    ];

    const featuredImages = [
      
      'https://s0.rbk.ru/v6_top_pics/media/img/7/78/756069216916787.jpg',
      'https://sergeev-store.ru/image/catalog/blog/Krossovki-Adidas-Yeezy-Boost-700-Wave-Runner-1-e1627235476762.jpeg',
      'https://s0.rbk.ru/v6_top_pics/media/img/1/93/756069218031931.jpg',
      'https://sergeev-store.ru/image/catalog/blog/yeezy750-1.jpg',
      'https://s0.rbk.ru/v6_top_pics/media/img/4/02/756069235641024.jpg',
        'https://sergeev-store.ru/image/cache/catalog/products/07.07/photo_2024-07-07_13-56-17(2)-624x624.jpg',
         'https://olcha.uz/image/original/products/2022-04-04/muzhskie-krossovki-adidas-yeezy-700-v3-1-42-44639-0.jpeg',
          'https://www.afisha.uz/uploads/media/2020/10/0878121.jpeg',
           'https://s0.rbk.ru/v6_top_pics/media/img/9/39/756069215861399.jpg',
            'https://adimix.by/files/uploads/adidas-Yeezy-700-v3-Azael-FW4980-Release-Guide-0870.jpg',
    ];
  
  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % featuredImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + featuredImages.length) % featuredImages.length);
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>
      <header className="absolute top-0 left-0 right-0 z-50 px-12 py-6">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between">
          <nav className="flex items-center gap-8 text-white text-sm">
            <a href="#" className="hover:opacity-80">Скидки</a>
            <a href="#" className="hover:opacity-80">Обувь</a>
            <a href="#" className="hover:opacity-80">Аксессуары</a>
            <a href="#" className="hover:opacity-80">Одежда</a>
            <a href="#" className="hover:opacity-80">Товары для спорта</a>
          </nav>

          <div className="text-white text-2xl font-serif tracking-wider">
            DEALER
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={toggleDarkMode}
              className="text-white hover:opacity-80 transition-opacity"
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button className="text-white hover:opacity-80">
              <ShoppingBag size={20} />
            </button>
            <button className="text-white hover:opacity-80">
              <Search size={20} />
            </button>
          </div>
        </div>
      </header>

      <section className="relative h-[600px] bg-gray-900 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent z-10" />
        <img
          src={yeezyhead}
          alt="Yeezy Brand Hero"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 z-20 flex items-center">
          <div className="max-w-[1440px] mx-auto px-12 w-full">
            <h1 className="text-white text-5xl md:text-6xl font-bold mb-4">
              #ИСТОРИЯ<br />БРЕНДА
            </h1>
          </div>
          <div className="absolute right-12 top-1/2 -translate-y-1/2">
            <h2 className="text-white text-7xl md:text-8xl font-bold tracking-wider">
              YEEZY
            </h2>
          </div>
        </div>
      </section>

      <div className="max-w-[1440px] mx-auto px-12 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2 space-y-12">
            <div className={`flex items-center justify-between text-sm transition-colors duration-300 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              <div className="flex items-center gap-2">
                <a href="#" className={`transition-colors duration-300 ${darkMode ? 'hover:text-gray-200' : 'hover:text-gray-900'}`}>Главная</a>
                <span>/</span>
                <a href="#" className={`transition-colors duration-300 ${darkMode ? 'hover:text-gray-200' : 'hover:text-gray-900'}`}>Журнал</a>
                <span>/</span>
                <a href="#" className={`transition-colors duration-300 ${darkMode ? 'hover:text-gray-200' : 'hover:text-gray-900'}`}>Об истории</a>
                <span>/</span>
                <span className={darkMode ? 'text-gray-600' : 'text-gray-400'}>YEEZY</span>
              </div>
              <span>12.0.2024</span>
            </div>

            <div className="rounded-2xl overflow-hidden">
              <img
                src="https://outmaxshop.ru/images/_NEWS2025_/novosti_SEO/10.09/YZY1920.jpg"  alt="Yeezy Sneaker"
                className="w-full h-auto"
              />
            </div>

            <p className={`leading-relaxed text-justify transition-colors duration-300 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              Yeezy — линия обуви и одежды, созданная рэпером и дизайнером Канье Уэстом в сотрудничестве с Adidas. Запущенный в 2015 году, бренд быстро стал одним из самых влиятельных в индустрии уличной моды. Yeezy известен своими футуристическими дизайнами, минималистичной эстетикой и инновационным подходом к созданию обуви. Кроссовки Yeezy стали культовыми и одними из самых востребованных на рынке.
            </p>

            <div>
              <h3 className={`text-2xl font-bold mb-6 transition-colors duration-300 ${darkMode ? 'text-white' : 'text-black'}`}>
                Революция в дизайне
              </h3>

              <div className="flex flex-col md:flex-row justify-around mb-6">
                <div className="rounded-2xl w-[415px] h-[274px] overflow-hidden">
                  <img
                                      src="https://i.ytimg.com/vi/baoR7mMqbMs/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLC5hdEdAg_oGJEi9U07WP8tvw5THg"
                                      alt="Designer Experience"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="w-[415px] h-[274px]">
                  <p className={`leading-relaxed text-justify transition-colors duration-300 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Канье Уэст начал свое партнерство с Adidas после успешного сотрудничества с Nike. Первая модель Yeezy Boost 750 была выпущена в феврале 2015 года и мгновенно распродалась. С тех пор бренд выпустил множество знаковых моделей, включая Yeezy Boost 350, Yeezy 700 и революционный Yeezy Foam Runner. Каждый релиз сопровождается огромным ажиотажем и быстро становится объектом коллекционирования.
                  </p>
                </div>
              </div>

              <div className={`rounded-2xl p-8 my-8 relative transition-colors duration-300 ${darkMode ? 'bg-gray-800' : 'bg-gray-50'}`}>
                <span className={`text-6xl absolute top-4 left-6 transition-colors duration-300 ${darkMode ? 'text-gray-600' : 'text-gray-300'}`}>"</span>
                <p className={`text-center px-12 py-4 transition-colors duration-300 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  «Я хочу создавать вещи, которые меняют мир»
                </p>
                <span className={`text-6xl absolute bottom-4 right-6 transition-colors duration-300 ${darkMode ? 'text-gray-600' : 'text-gray-300'}`}>"</span>
              </div>

              <p className={`leading-relaxed text-justify transition-colors duration-300 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Yeezy не просто бренд обуви — это культурный феномен, который объединяет моду, музыку и искусство. Канье Уэст известен своим перфекционизмом и стремлением к инновациям. Бренд использует передовые технологии производства, включая технологию Boost от Adidas и уникальные материалы. Yeezy продолжает расширять свои линейки продукции и влиять на индустрию моды по всему миру.
              </p>
            </div>

            <div className={`border rounded-2xl p-8 transition-colors duration-300 ${darkMode ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'}`}>
              <div className="flex items-center justify-between mb-8">
                <h3 className={`text-2xl font-bold transition-colors duration-300 ${darkMode ? 'text-white' : 'text-black'}`}>
                  Товары этого бренда
                </h3>
                <button className={`px-6 py-2 border rounded-full text-sm transition-colors duration-300 ${darkMode ? 'border-gray-600 hover:bg-gray-700 text-gray-300' : 'border-gray-300 hover:bg-gray-50 text-black'}`}>
                  Перейти
                </button>
              </div>

              <div className="relative">
                <div className="grid grid-cols-3 gap-6 mb-8">
                  {products.map((product) => (
                    <div key={product.id} className="group cursor-pointer">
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
                          className="w-full h-48 object-cover"
                        />
                      </div>
                      <h4 className={`text-sm text-center mb-1 transition-colors duration-300 ${darkMode ? 'text-gray-300' : 'text-black'}`}>
                        {product.name}
                      </h4>
                      <p className={`text-center font-bold transition-colors duration-300 ${darkMode ? 'text-white' : 'text-black'}`}>
                        {product.price}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="relative rounded-2xl overflow-hidden group">
                  <button 
                    onClick={prevSlide}
                    className={`absolute left-4 top-1/2 -translate-y-1/2 rounded-full p-2 z-10 transition-all ${darkMode ? 'bg-gray-800/90 hover:bg-gray-800' : 'bg-white/90 hover:bg-white'}`}
                  >
                    <ChevronLeft size={24} className={darkMode ? 'text-white' : 'text-black'} />
                  </button>
                  <button 
                    onClick={nextSlide}
                    className={`absolute right-4 top-1/2 -translate-y-1/2 rounded-full p-2 z-10 transition-all ${darkMode ? 'bg-gray-800/90 hover:bg-gray-800' : 'bg-white/90 hover:bg-white'}`}
                  >
                    <ChevronRight size={24} className={darkMode ? 'text-white' : 'text-black'} />
                  </button>
                  
                  <div className="relative w-full h-[500px]">
                    {featuredImages.map((image, index) => (
                      <img
                        key={index}
                        src={image}
                        alt={`Featured Product ${index + 1}`}
                        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                          index === currentSlide ? 'opacity-100' : 'opacity-0'
                        }`}
                      />
                    ))}
                  </div>

                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                    {featuredImages.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentSlide(index)}
                        className={`h-2 rounded-full transition-all ${
                          index === currentSlide 
                            ? 'bg-white w-6' 
                            : darkMode ? 'bg-gray-600 w-2' : 'bg-white/50 w-2'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <p className={`leading-relaxed text-justify mt-6 transition-colors duration-300 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  Коллекция Yeezy включает в себя широкий ассортимент обуви от классических Boost 350 до футуристических Foam Runner. Каждая модель отличается уникальным дизайном и инновационными материалами. Бренд также предлагает линию одежды Yeezy Season, которая продолжает минималистичную эстетику обуви и предлагает высококачественные базовые вещи с современным подходом к крою и силуэтам.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div>
              <h3 className={`text-2xl font-bold mb-6 transition-colors duration-300 ${darkMode ? 'text-white' : 'text-black'}`}>
                ИСТОРИЙ
              </h3>
              <div className="space-y-3 flex flex-col">
                <Link to="/yeezystory">    <a
                                 
                                 className={`flex items-center gap-3 text-sm transition-colors duration-300 ${darkMode ? 'text-gray-300 hover:text-gray-100' : 'text-black hover:opacity-70'}`}
                               >
                                 <div className={`w-5 h-5 border rounded-sm flex items-center justify-center transition-colors duration-300 ${darkMode ? 'border-gray-600' : 'border-gray-300'}`}>
                                  <div className={`w-3 h-3 rounded-sm transition-colors duration-300 ${darkMode ? 'bg-gray-100' : 'bg-gray-900'}`} />
                                 </div>
                                 Yeezy
                               </a> </Link>
                               <Link to="/nikestory">    <a
                              
                                 className={`flex items-center gap-3 text-sm transition-colors duration-300 ${darkMode ? 'text-gray-300 hover:text-gray-100' : 'text-black hover:opacity-70'}`}
                               >
                                 <div className={`w-5 h-5 border rounded-sm flex items-center justify-center transition-colors duration-300 ${darkMode ? 'border-gray-600' : 'border-gray-300'}`}></div>
                                 Nike
                               </a>  </Link>
                               <Link to="/adidasstory">    <a
                                
                                 className={`flex items-center gap-3 text-sm transition-colors duration-300 ${darkMode ? 'text-gray-300 hover:text-gray-100' : 'text-black hover:opacity-70'}`}
                               >
                                 <div className={`w-5 h-5 border rounded-sm flex items-center justify-center transition-colors duration-300 ${darkMode ? 'border-gray-600' : 'border-gray-300'}`}>
                                 
                                 </div>
                                 Adidas
                               </a>  </Link>
                                 <Link to="/offwhitestory">  <a
                                 
                                 className={`flex items-center gap-3 text-sm transition-colors duration-300 ${darkMode ? 'text-gray-300 hover:text-gray-100' : 'text-black hover:opacity-70'}`}
                               >
                                 <div className={`w-5 h-5 border rounded-sm flex items-center justify-center transition-colors duration-300 ${darkMode ? 'border-gray-600' : 'border-gray-300'}`}>
                                   
                                 </div>
                                 Off-White
                               </a>  </Link>
              </div>
            </div>

            <div>
              <h3 className={`text-xl font-bold mb-6 transition-colors duration-300 ${darkMode ? 'text-white' : 'text-black'}`}>
                ТОВАРЫ БРЕНДА
              </h3>
              <div className="space-y-6">
                {yeezyProducts.map((product, index) => (
                  <div key={index} className="text-center">
                    <div className={`rounded-xl p-4 mb-3 transition-colors duration-300 ${darkMode ? 'bg-gray-800' : 'bg-gray-100'}`}>
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-auto"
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
                ))}
                <div className="text-center">
                  <p className={`text-sm mb-2 transition-colors duration-300 ${darkMode ? 'text-gray-300' : 'text-black'}`}>
                    Каталог Yeezy
                  </p>
                  <button className={`text-sm transition-colors duration-300 ${darkMode ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:underline'}`}>
                    На главную
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16">
          <div className="flex items-center justify-between mb-8">
            <h3 className={`text-2xl font-bold transition-colors duration-300 ${darkMode ? 'text-white' : 'text-black'}`}>
              Истории других брендов
            </h3>
            <button className={`text-sm transition-colors duration-300 ${darkMode ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:underline'}`}>
              Посмотреть все
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
           
           <Link to="/yeezystory">  <div  className="cursor-pointer group">
                <div className="rounded-xl overflow-hidden mb-3">
                  <img
                    src={yeezyhead}
                    alt='yeezy'
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h4 className={`font-bold transition-colors duration-300 ${darkMode ? 'text-white' : 'text-black'}`}>
                  Yeezy
                </h4>
              </div></Link>
         <Link to="/nikestory">  <div  className="cursor-pointer group">
                <div className="rounded-xl overflow-hidden mb-3">
                  <img
                    src={nike}
                    alt='yeezy'
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h4 className={`font-bold transition-colors duration-300 ${darkMode ? 'text-white' : 'text-black'}`}>
                  Nike
                </h4>
              </div> </Link>
            <Link to="/adidasstory">  <div  className="cursor-pointer group">
                <div className="rounded-xl overflow-hidden mb-3">
                  <img
                    src={adidas}
                    alt='yeezy'
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h4 className={`font-bold transition-colors duration-300 ${darkMode ? 'text-white' : 'text-black'}`}>
                  Adidas
                </h4>
              </div> </Link>
               <Link to="/offwhitestory">
                <div  className="cursor-pointer group">
                <div className="rounded-xl overflow-hidden mb-3">
                  <img
                    src={offwhite}
                    alt='yeezy'
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h4 className={`font-bold transition-colors duration-300 ${darkMode ? 'text-white' : 'text-black'}`}>
                  Off-White
                </h4>
              </div> </Link>
          </div>
        </div>
      </div>

      <footer className={`border-t mt-16 transition-colors duration-300 ${darkMode ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'}`}>
        <div className="max-w-[1440px] mx-auto px-12 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className={`text-2xl font-serif mb-4 transition-colors duration-300 ${darkMode ? 'text-white' : 'text-black'}`}>
                DEALER
              </h3>
              <p className={`text-sm transition-colors duration-300 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Ваш поставщик в мир эксклюзивного ассортимента с доставкой по всему миру
              </p>
            </div>

            <div>
              <h4 className={`font-bold mb-4 transition-colors duration-300 ${darkMode ? 'text-white' : 'text-black'}`}>
                Каталог
              </h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className={`transition-colors duration-300 ${darkMode ? 'text-gray-400 hover:text-gray-200' : 'text-gray-600 hover:text-gray-900'}`}>
                    Одежда
                  </a>
                </li>
                <li>
                  <a href="#" className={`transition-colors duration-300 ${darkMode ? 'text-gray-400 hover:text-gray-200' : 'text-gray-600 hover:text-gray-900'}`}>
                    Обувь
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className={`font-bold mb-4 transition-colors duration-300 ${darkMode ? 'text-white' : 'text-black'}`}>
                Меню
              </h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className={`transition-colors duration-300 ${darkMode ? 'text-gray-400 hover:text-gray-200' : 'text-gray-600 hover:text-gray-900'}`}>
                    О нас
                  </a>
                </li>
                <li>
                  <a href="#" className={`transition-colors duration-300 ${darkMode ? 'text-gray-400 hover:text-gray-200' : 'text-gray-600 hover:text-gray-900'}`}>
                    Принять свою заявку
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className={`font-bold mb-4 transition-colors duration-300 ${darkMode ? 'text-white' : 'text-black'}`}>
                Поддержка
              </h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className={`transition-colors duration-300 ${darkMode ? 'text-gray-400 hover:text-gray-200' : 'text-gray-600 hover:text-gray-900'}`}>
                    Доставка
                  </a>
                </li>
                <li>
                  <a href="#" className={`transition-colors duration-300 ${darkMode ? 'text-gray-400 hover:text-gray-200' : 'text-gray-600 hover:text-gray-900'}`}>
                    Оплата
                  </a>
                </li>
                <li>
                  <a href="#" className={`transition-colors duration-300 ${darkMode ? 'text-gray-400 hover:text-gray-200' : 'text-gray-600 hover:text-gray-900'}`}>
                    Частые вопросы
                  </a>
                </li>
                <li>
                  <a href="#" className={`transition-colors duration-300 ${darkMode ? 'text-gray-400 hover:text-gray-200' : 'text-gray-600 hover:text-gray-900'}`}>
                    Клиентский сервис
                  </a>
                </li>
                <li>
                  <a href="#" className={`transition-colors duration-300 ${darkMode ? 'text-gray-400 hover:text-gray-200' : 'text-gray-600 hover:text-gray-900'}`}>
                    Отследить заказ
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default YeezyBrandPage;