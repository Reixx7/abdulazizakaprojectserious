import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Heart, ShoppingBag, Search, Moon, Sun } from 'lucide-react';
import yeezyhead from '../assets/headyeezy.png';
import nike from '../assets/nike.jpg';
import adidas from '../assets/adidas.png';
import offwhite from '../assets/offwhite.jpg';
import { Link } from 'react-router-dom';

const NikeBrandPage = () => {
  const [darkMode, setDarkMode] = useState(false);

  const products = [
    { id: 1, name: 'Nike Zoom Vomero 5', price: '21 090₽', image: 'https://static.nike.com/a/images/t_web_pdp_535_v2/f_auto,u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/sqj9b8gqy0mofneog6cx/NIKE+ZOOM+VOMERO+5.png', isNew: true },
    { id: 2, name: 'Nike Metcon 10', price: '21 090₽', image: 'https://static.nike.com/a/images/t_web_pdp_535_v2/f_auto,u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/a1f2c1e0-9a60-4d5a-919c-7e9acd3ca670/M+NIKE+METCON+10.png', isNew: true },
    { id: 3, name: 'Nike Shox TL Desert Pink', price: '21 090₽', image: 'https://static.nike.com/a/images/t_web_pdp_535_v2/f_auto,u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/faddb808-0632-4876-908d-96276f0e305a/NIKE+SHOX+TL.png', isNew: true },
  ];
    

  const yeezyProducts = [
    { name: 'Nike Shox TL White', subtitle: 'Unisex Shoes', price: '29 990₽', image: 'https://static.nike.com/a/images/t_web_pdp_535_v2/f_auto,u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/ycmgssxdcamldzlwngig/NIKE+SHOX+TL.png' },
    {name: 'Nike Dunk Low Particle Rose', subtitle:'Women\'s Shoes '  , price: '18 090₽', image: 'https://static.nike.com/a/images/t_web_pdp_535_v2/f_auto,u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/c6fa4f1a-1f0b-4491-9f9d-efcfb73007fe/W+NIKE+DUNK+LOW.png',}
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  const featuredImages = [
    'https://static.nike.com/a/images/t_web_pdp_535_v2/f_auto,u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/fb2718cd-9122-49e2-bee1-19d8402add4a/W+NIKE+VOMERO+PLUS.png',
    'https://static.nike.com/a/images/t_web_pdp_535_v2/f_auto,u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/1dbb3f6c-9a65-48fe-9bca-b1994340c0b5/W+NIKE+DUNK+LOW+SE+PRM.png',
    'https://static.nike.com/a/images/t_web_pdp_535_v2/f_auto,u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/39cff5b2-b5ca-408d-805b-cbb229a61027/NIKE+AIR+MAX+MOTO+2K.png',
    'https://static.nike.com/a/images/t_web_pdp_535_v2/f_auto,u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/6a81c4ea-ff11-48f2-b438-f28242b21299/W+NIKE+P-6000.png',
    'https://static.nike.com/a/images/t_web_pdp_535_v2/f_auto,u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/912b8224-3dc8-489c-bf5e-c7870f1142ca/AIR+MAX+PLUS+%28GS%29.png',
    'https://static.nike.com/a/images/t_web_pdp_535_v2/f_auto,u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/bcbb3570-fab9-4bc7-a6cd-df3e3c0168cb/W+NIKE+CORTEZ++SE.png',
    'https://static.nike.com/a/images/t_web_pdp_535_v2/f_auto,u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/571c4115-9413-47b7-9bd0-c5d7b82d91a0/AIR+MAX+90.png',
    'https://static.nike.com/a/images/t_web_pdp_535_v2/f_auto,u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/31ec0bd4-18ca-4e2e-8cc5-f05c18e2d0d8/NIKE+P-6000.png',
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
      {/* Header */}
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

      {/* Hero Section */}
      <section className="relative h-[600px] bg-gray-900 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent z-10" />
        <img
          src={nike}
          alt="Nike Brand Hero"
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
              NIKE
            </h2>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-[1440px] mx-auto px-12 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-12">
            {/* Breadcrumb */}
            <div className={`flex items-center justify-between text-sm transition-colors duration-300 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              <div className="flex items-center gap-2">
                <a href="#" className={`transition-colors duration-300 ${darkMode ? 'hover:text-gray-200' : 'hover:text-gray-900'}`}>Главная</a>
                <span>/</span>
                <a href="#" className={`transition-colors duration-300 ${darkMode ? 'hover:text-gray-200' : 'hover:text-gray-900'}`}>Журнал</a>
                <span>/</span>
                <a href="#" className={`transition-colors duration-300 ${darkMode ? 'hover:text-gray-200' : 'hover:text-gray-900'}`}>Об истории</a>
                <span>/</span>
                <span className={darkMode ? 'text-gray-600' : 'text-gray-400'}>NIKE</span>
              </div>
              <span>12.0.2024</span>
            </div>

            {/* Main Image */}
            <div className="rounded-2xl overflow-hidden">
              <img
                src="https://cdn.runrepeat.com/storage/gallery/buying_guide_primary/78/78-best-nike-sneakers-16286817-main.jpg"
                alt="Nike Sneaker"
                className="w-full h-auto"
              />
            </div>

            {/* Introduction Text */}
            <p className={`leading-relaxed text-justify transition-colors duration-300 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              Компания была основана в 1964 году студентом Филом Найтом, бегуном на средние дистанции в команде Орегонского университета, и его тренером Биллом Бауэрманом. Сначала она была названа Blue Ribbon Sports, её первой операцией стал заказ 300 пар кроссовок у японской фирмы Onitsuka Tiger (в настоящее время Asics) для перепродажи в США. В 1978 году название компании было изменено на Nike, Inc. Инновации в дизайне и агрессивный маркетинг позволили Nike в конце 1970-х годов обойти на американском рынке немецкую компанию Adidas по производству обуви, в 1979 году на Nike приходилось половина продаж на этом рынке; также в этом году компания начала производство спортивной одежды.
            </p>

            {/* First Designer Section */}
            <div>
              <h3 className={`text-2xl font-bold mb-6 transition-colors duration-300 ${darkMode ? 'text-white' : 'text-black'}`}>
                Первый опыт дизайнера
              </h3>

              <div className="flex flex-col md:flex-row justify-around mb-6">
                <div className="rounded-2xl w-[385px] h-[274px] overflow-hidden">
                  <img
                    src="https://static.nike.com/a/images/f_auto,cs_srgb/w_960,c_limit/5b1a9ccf-1ec8-4e62-958f-5f301b9e851f/what-are-the-best-nike-basketball-shoes.jpg"
                    alt="Designer Experience"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="w-[415px] h-[274px]">
                  <p className={`leading-relaxed text-justify transition-colors duration-300 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Сначала она была названа Blue Ribbon Sports, её первой операцией стал заказ 300 пар кроссовок у японской фирмы Onitsuka Tiger (в настоящее время Asics) для перепродажи в США. В 1966 был открыт первый магазин компании, до этого кроссовки продавались с машин. Вскоре компания стала не просто перепродавать японские кроссовки, но и заказывать обувь собственного дизайна, первой успешной моделью стали кроссовки Cortez, разработанные Бауэрманом в 1968 году.
                  </p>
                </div>
              </div>

              {/* Quote */}
              <div className={`rounded-2xl p-8 my-8 relative transition-colors duration-300 ${darkMode ? 'bg-gray-800' : 'bg-gray-50'}`}>
                <span className={`text-6xl absolute top-4 left-6 transition-colors duration-300 ${darkMode ? 'text-gray-600' : 'text-gray-300'}`}>"</span>
                <p className={`text-center px-12 py-4 transition-colors duration-300 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  «Пусть все назовут твою идею безумной… просто продолжай двигаться. Не останавливайся»
                </p>
                <span className={`text-6xl absolute bottom-4 right-6 transition-colors duration-300 ${darkMode ? 'text-gray-600' : 'text-gray-300'}`}>"</span>
              </div>

              <p className={`leading-relaxed text-justify transition-colors duration-300 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Nike — один из мировых лидеров по продаже спортивных товаров в мире. Продукция выпускается под марками Nike, Air Jordan, Total 90, Nike Golf, Team Starter, Nike Air, Nike LeBron, Space Hippie и др. Также Nike контролирует компании, выпускающие товары под брендами Converse и Hurley International.
                Всемирно известный «росчерк» Nike был разработан студенткой-дизайнером Университета штата Орегон в Портленде Кэролин Дэвидсон в 1971 году, за что она получила гонорар в $35. Эта эмблема крайне быстро стала широко узнаваемой, а Nike стал одним из самых известных в мире брендов. В знак признательности в 1983 году председатель совета директоров Nike Фил Найт вручил Дэвидсон золотое кольцо с логотипом компании, украшенное бриллиантами, и акции компании (сумма не разглашается)[27].
                Маркетинговая стратегия Nike основывается на сотрудничестве с успешными и знаменитыми спортсменами, спортивными командами и учебными заведениями.
              </p>
            </div>

            {/* Products Section */}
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

                {/* Large Product Image Carousel */}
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

                  {/* Dots indicator */}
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
                  Nike продаёт свою продукцию под собственным брендом, а также под марками Nike Golf, Nike Pro, Nike +, Air Jordan, Nike Blazers, Air Force 1, Nike Dunk, Air Max, Foamposite, Nike Skateboarding, Nike CR7, Hurley International, Converse[9]. Nike является спонсором многих спортсменов и спортивных команд по всему миру. Начиная с 1990-х годов компания регулярно подвергается критике за то, что её продукция производится на фабриках, где нарушается трудовое законодательство[10].
                </p>
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-8">
            {/* История Section */}
            <div>
              <h3 className={`text-2xl font-bold mb-6 transition-colors duration-300 ${darkMode ? 'text-white' : 'text-black'}`}>
                ИСТОРИЙ
              </h3>
              <div className="space-y-3 flex flex-col">
                 <Link to="/yeezystory">    <a
                  href="#"
                  className={`flex items-center gap-3 text-sm transition-colors duration-300 ${darkMode ? 'text-gray-300 hover:text-gray-100' : 'text-black hover:opacity-70'}`}
                >
                  <div className={`w-5 h-5 border rounded-sm flex items-center justify-center transition-colors duration-300 ${darkMode ? 'border-gray-600' : 'border-gray-300'}`}></div>
                  Yeezy
                </a> </Link>
                <Link to="/nikestory">    <a
                  href="#"
                  className={`flex items-center gap-3 text-sm transition-colors duration-300 ${darkMode ? 'text-gray-300 hover:text-gray-100' : 'text-black hover:opacity-70'}`}
                >
                  <div className={`w-5 h-5 border rounded-sm flex items-center justify-center transition-colors duration-300 ${darkMode ? 'border-gray-600' : 'border-gray-300'}`}>
                      <div className={`w-3 h-3 rounded-sm transition-colors duration-300 ${darkMode ? 'bg-gray-100' : 'bg-gray-900'}`} />
                  </div>
                  Nike
                </a>  </Link>
                <Link to="/adidasstory">    <a
                  href="#"
                  className={`flex items-center gap-3 text-sm transition-colors duration-300 ${darkMode ? 'text-gray-300 hover:text-gray-100' : 'text-black hover:opacity-70'}`}
                >
                  <div className={`w-5 h-5 border rounded-sm flex items-center justify-center transition-colors duration-300 ${darkMode ? 'border-gray-600' : 'border-gray-300'}`}></div>
                  Adidas
                </a>  </Link>
                  <Link to="/offwhitestory">  <a
                  href="#"
                  className={`flex items-center gap-3 text-sm transition-colors duration-300 ${darkMode ? 'text-gray-300 hover:text-gray-100' : 'text-black hover:opacity-70'}`}
                >
                  <div className={`w-5 h-5 border rounded-sm flex items-center justify-center transition-colors duration-300 ${darkMode ? 'border-gray-600' : 'border-gray-300'}`}>
                  
                  </div>
                  Off-White
                </a>  </Link>
              </div>
            </div>

            {/* Товары бренда */}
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

        {/* Brand Stories Section */}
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

      {/* Footer */}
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
    </div>
  );
};

export default NikeBrandPage;
