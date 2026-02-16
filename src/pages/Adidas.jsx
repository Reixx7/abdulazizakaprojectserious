import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Heart, ShoppingBag, Search, Moon, Sun } from 'lucide-react';
import yeezyhead from '../assets/headyeezy.png';
import nike from '../assets/nike.jpg';
import adidas from '../assets/adidas.png';
import offwhite from '../assets/offwhite.jpg';
import { Link } from 'react-router-dom';

const AdidasBrandPage = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

   const products = [
      { id: 1, name: 'Adidas Gazzelle Gold desert', price: '25 090₽', image: 'https://assets.adidas.com/images/w_280,h_280,f_auto,q_auto:sensitive/e98ad99ff2924920a4742441633b47ec_9366/samba-og-shoes.jpg', isNew: true },
      { id: 2, name: 'Adidas Campus 00s Grey White Gum ', price: '17 090₽', image: 'https://www.jdsports.cy/2687426-product_medium/adidas-originals-campus-00s.jpg', isNew: true },
      { id: 3, name: 'Adidas Originals | Superstar I', price: '23 090₽', image: 'https://nakedcph.com/cdn/shop/files/JI0079-side.jpg?v=1740151014', isNew: true },
    ];
  
   
    const adidasProducts = [
      { name: 'Adidas Predator 500 Black', subtitle: 'Adidas Predator League  Football Boots', price: '23 990₽', image: 'https://assets.adidas.com/images/w_1880,f_auto,q_auto/60425396752747c59cead660ac8a7efc_9366/IG7750_01_standard_hover.jpg' },
      { name: 'Adidas 500 White', subtitle: 'Adidas  500 Beige', price: '19 990₽', image: 'https://assets.adidas.com/images/h_2000,f_auto,q_auto,fl_lossy,c_fill,g_auto/f0ca2dd8bdb84a2ab11faacb8802c4dc_9366/Ultraboost_1.0_Shoes_White_HQ4202_HM1.jpg' },
     
    ];
  
   
  
    const featuredImages = [
      'https://johnhenrysports.co.uk/cdn/shop/files/Predator_League_Laceless_Firm_Ground_Boots_Blue_IF6333_01_standard_hover.jpg?v=1721387328',
      'https://nakedcph.com/cdn/shop/files/JI0079-side.jpg?v=1740151014',
       'https://nairobisportshouse.com/media/cache/02/9c/029c8ed4fb806003d98f9c37b33f95ff.webp',
        'https://assets.adidas.com/images/w_600,f_auto,q_auto/e9e9bad5fd25467097eaa6a1ce1df5d3_9366/Sapatilhas_Tipo_Bota_adidas_Originals_Superstar_360_de_Inverno_para_Criancas_Preto_JQ7949_01_00_standard.jpg',
         'https://www.bfgcdn.com/1500_1500_90/023-1920-0411/adidas-ultraboost-5-running-shoes.jpg',
          'https://therugbyshop.co.uk/wp-content/uploads/2025/01/Screenshot-2025-01-14-at-14.32.43.png',
           
            'https://www.futbolemotion.com/imagesarticulos/240258/grandes/bota-adidas-predator-elite-ll-ag-off-white-core-black-pure-ruby-0.webp',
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
          src={adidas}
          alt="Adidas Brand Hero"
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
              ADIDAS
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
                <span className={darkMode ? 'text-gray-600' : 'text-gray-400'}>ADIDAS</span>
              </div>
              <span>12.0.2024</span>
            </div>

            <div className="rounded-2xl overflow-hidden">
              <img
                src="https://jcpenney.scene7.com/is/image/jcpenneyimages/adidas-9ce8543e-e674-42a7-b656-110e1160dff8?scl=1&qlt=75"
                alt="Adidas Sneaker"
                className="w-full h-auto"
              />
            </div>

            <p className={`leading-relaxed text-justify transition-colors duration-300 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              Adidas AG — немецкая транснациональная корпорация, специализирующаяся на выпуске спортивной обуви, одежды и аксессуаров. Название является сокращением от имени основателя компании Адольфа Дасслера. Логотип компании представляет собой три полосы, которые используются как элемент дизайна на продукции. Компания была основана в 1949 году после распада компании Gebrüder Dassler Schuhfabrik, которую Адольф Дасслер основал вместе со своим братом Рудольфом в 1924 году.
            </p>

            <div>
              <h3 className={`text-2xl font-bold mb-6 transition-colors duration-300 ${darkMode ? 'text-white' : 'text-black'}`}>
                История создания бренда
              </h3>

              <div className="flex flex-col md:flex-row justify-around mb-6">
                <div className="rounded-2xl w-[385px] h-[274px] overflow-hidden">
                  <img
                    src="https://brand.assets.adidas.com/image/upload/f_auto,q_auto:best,fl_lossy/if_w_gt_600,w_600/global_dropset_4_power_training_ss26_launch_hp_and_catlp_card_teaser_m_3c9c3171c1.jpg"
                    alt="Designer Experience"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="w-[415px] h-[274px]">
                  <p className={`leading-relaxed text-justify transition-colors duration-300 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    После Второй мировой войны братья Дасслеры поссорились и разделили компанию. Рудольф основал Puma, а Адольф создал Adidas. Первым продуктом новой компании стали футбольные бутсы с шипами, которые помогли сборной Германии выиграть чемпионат мира 1954 года. Это событие сделало Adidas известным брендом по всему миру и положило начало долгому партнерству компании с футболом.
                  </p>
                </div>
              </div>

              <div className={`rounded-2xl p-8 my-8 relative transition-colors duration-300 ${darkMode ? 'bg-gray-800' : 'bg-gray-50'}`}>
                <span className={`text-6xl absolute top-4 left-6 transition-colors duration-300 ${darkMode ? 'text-gray-600' : 'text-gray-300'}`}>"</span>
                <p className={`text-center px-12 py-4 transition-colors duration-300 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  «Качество всегда остается качеством, когда цена давно забыта»
                </p>
                <span className={`text-6xl absolute bottom-4 right-6 transition-colors duration-300 ${darkMode ? 'text-gray-600' : 'text-gray-300'}`}>"</span>
              </div>

              <p className={`leading-relaxed text-justify transition-colors duration-300 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Adidas является одним из крупнейших производителей спортивной одежды и обуви в мире. Компания спонсирует многих известных спортсменов и команды. Три полосы на продукции Adidas стали одним из самых узнаваемых логотипов в мире моды и спорта. Компания также владеет брендами Reebok и TaylorMade. Штаб-квартира Adidas расположена в городе Херцогенаурах, Германия.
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
                  Adidas производит широкий ассортимент продукции: от классических моделей, таких как Superstar и Stan Smith, до современных инноваций в области спортивной обуви и одежды. Компания активно сотрудничает с дизайнерами и знаменитостями, создавая эксклюзивные коллекции, которые пользуются большой популярностью среди покупателей по всему миру.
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
                  <div className={`w-5 h-5 border rounded-sm flex items-center justify-center transition-colors duration-300 ${darkMode ? 'border-gray-600' : 'border-gray-300'}`}></div>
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
                    <div className={`w-3 h-3 rounded-sm transition-colors duration-300 ${darkMode ? 'bg-gray-100' : 'bg-gray-900'}`} />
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
                {adidasProducts.map((product, index) => (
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
                    Каталог Adidas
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

export default AdidasBrandPage;