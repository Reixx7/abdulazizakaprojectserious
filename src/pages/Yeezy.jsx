import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Heart, ShoppingBag, Search } from 'lucide-react';
import yeezyhead from '../assets/headyeezy.png';
import nike from '../assets/nike.jpg';
import adidas from '../assets/adidas.png';
import offwhite from '../assets/offwhite.jpg';
const YeezyBrandPage = () => {


  const products = [
    { id: 1, name: 'adidas Yeezy Boost 350 V2 MX Dark Salt', price: '21 090₽', image: 'https://www.kershkicks.co.uk/cdn/shop/files/b22507fe-4188-48fc-8b30-403333464f62_jpg.webp?v=1744832471&width=533', isNew: true },
    { id: 2, name: 'Adidas YEEZY 500 Beige', price: '21 090₽', image: 'https://meet-market.ru/_ipx/_/https://cdn.meet-market.ru/s3/products/DB2908/01_DB2908-859e3f17-dcd7-4e2c-b1ce-9c1c8a661bbd.webp', isNew: true },
    { id: 3, name: 'Adidas Yeezy Boost 600 Boots Dark Salt', price: '21 090₽', image: 'https://s0.rbk.ru/v6_top_pics/media/img/1/93/756069218031931.jpg', isNew: true },
  ];

  const brandStories = [
    { name: 'Yeezy', image: yeezyhead },
    { name: 'Nike', image: nike },
    { name: 'Adidas', image: adidas },
    { name: 'Off-white', image: offwhite },
  ];

  const yeezyProducts = [
    { name: 'Yeezy 500 Black', subtitle: 'adidas Yeezy Boost 350 V2 MX Dark Salt', price: '23 990₽', image: 'https://www.kershkicks.co.uk/cdn/shop/files/b22507fe-4188-48fc-8b30-403333464f62_jpg.webp?v=1744832471&width=533' },
    { name: 'Yeezy 500 Black', subtitle: 'Adidas YEEZY 500 Beige', price: '19 990₽', image: 'https://meet-market.ru/_ipx/_/https://cdn.meet-market.ru/s3/products/DB2908/01_DB2908-859e3f17-dcd7-4e2c-b1ce-9c1c8a661bbd.webp' },
    {name: 'Adidas Yeezy Boost 600 Boots Dark Salt', subtitle:' Yeezy 500 Black'  , price: '21 090₽', image: 'https://s0.rbk.ru/v6_top_pics/media/img/1/93/756069218031931.jpg',}
  ];

 const [currentSlide, setCurrentSlide] = useState(0);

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

  return (
    <div className="min-h-screen bg-white">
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

      {/* Main Content */}
      <div className="max-w-[1440px] mx-auto px-12 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-12">
            {/* Breadcrumb */}
            <div className="flex items-center justify-between text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <a href="#" className="hover:text-gray-900">Главная</a>
                <span>/</span>
                <a href="#" className="hover:text-gray-900">Журнал</a>
                <span>/</span>
                <a href="#" className="hover:text-gray-900">Об истории</a>
                <span>/</span>
                <span className="text-gray-400">Yeezy</span>
              </div>
              <span>12.0.2024</span>
            </div>

            {/* Main Image */}
            <div className="rounded-2xl overflow-hidden">
              <img
                src="https://outmaxshop.ru/images/_NEWS2025_/novosti_SEO/10.09/YZY1920.jpg"
                alt="Yeezy Sneaker"
                className="w-full h-auto"
              />
            </div>

            {/* Introduction Text */}
            <p className="text-gray-700 leading-relaxed text-justify">
              В 2009 году Канье Уэст и его друг, стилист и давний партнёр Вирджил Абло
              отправляются в Париж, где вместе проходят стажировку в модном доме Fendi.
              Уэст выходит на новый уровень и представляет кроссовки, разработанные вместе
              с культовым модным домом Louis Vuitton. Под эгидой совместного проекта в 2009
              году в продажу поступают сразу три модели. Тогда же выходят первые Nike Air
              Yeezy и вокруг персоны Уэста как синкер-дизайнера, образуется ажиотаж.
            </p>

            {/* First Designer Section */}
            <div>
              <h3 className="text-2xl font-bold mb-6">Первый опыт дизайнера</h3>

              <div className="flex flex-col md:flex-row justify-around mb-6">
                <div className="rounded-2xl w-[415px] h-[264px] overflow-hidden">
                  <img
                    src="https://i.ytimg.com/vi/baoR7mMqbMs/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLC5hdEdAg_oGJEi9U07WP8tvw5THg"
                    alt="Designer Experience"
                    className="w-[415px] h-[264px]"
                  />
                </div>

                <div  className="w-[415px] h-[264px]" >
                  <p className="text-gray-700 leading-relaxed text-justify">
                  Продукция Yeezy выходила в рамках коллаборации с немецкой компанией Adidas, производящей спортивную одежду. Сотрудничество стало известным благодаря
                   высококлассным лимитированным сериям моделей кроссовок Yeezy Boost. В рамках сотрудничества также были выпущены футболки, куртки, спортивные штаны, 
                   носки, шлёпанцы, женские туфли и тапочки. 

                </p>
                </div>
                
              </div>

              {/* Quote */}
              <div className="bg-gray-50 rounded-2xl p-8 my-8 relative">
                <span className="text-6xl text-gray-300 absolute top-4 left-6">"</span>
                <p className="text-center text-gray-700 px-12 py-4">
                  Если ты можешь правильно заявить о продукте, то ты можешь заработать на этом деньги
                </p>
                <span className="text-6xl text-gray-300 absolute bottom-4 right-6">"</span>
              </div>

              <p className="text-gray-700 leading-relaxed text-justify">
                В 2009 году Канье Уэст и его друг, стилист и давний партнёр Вирджил Абло
                отправляются в Париж, где вместе проходят стажировку в модном доме Fendi.
                Уэст выходит на новый уровень и представляет кроссовки, разработанные вместе
                с культовым модным домом Louis Vuitton. Под эгидой совместного проекта в 2009
                году в продажу поступают сразу три модели. Тогда же выходят первые Nike Air
                Yeezy и вокруг персоны Уэста как синкер-дизайнера, образуется ажиотаж.
              </p>
            </div>

            {/* Products Section */}
            <div className="border border-gray-200 rounded-2xl p-8">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-2xl font-bold">Товары этого бренда</h3>
                <button className="px-6 py-2 border border-gray-300 rounded-full text-sm hover:bg-gray-50">
                  Перейти
                </button>
              </div>

              <div className="relative">
                <div className="grid grid-cols-3 gap-6 mb-8">
                  {products.map((product) => (
                    <div key={product.id} className="group cursor-pointer">
                      <div className="relative bg-gray-100 rounded-xl overflow-hidden mb-3">
                        {product.isNew && (
                          <span className="absolute top-3 left-3 bg-black text-white text-xs px-3 py-1 rounded-full z-10">
                            NEW
                          </span>
                        )}
                        <button className="absolute top-3 right-3 bg-white rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                          <Heart size={16} />
                        </button>
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-48 object-cover"
                        />
                      </div>
                      <h4 className="text-sm text-center mb-1">{product.name}</h4>
                      <p className="text-center font-bold">{product.price}</p>
                    </div>
                  ))}
                </div>

                {/* Large Product Image */}
                

                <div className="relative rounded-2xl overflow-hidden group">
      <button 
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 rounded-full p-2 hover:bg-white z-10 transition-all"
      >
        <ChevronLeft size={24} />
      </button>
      <button 
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 rounded-full p-2 hover:bg-white z-10 transition-all"
      >
        <ChevronRight size={24} />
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
            className={`w-2 h-2 rounded-full transition-all ${
              index === currentSlide ? 'bg-white w-6' : 'bg-white/50'
            }`}
          />
        ))}
      </div>
    </div>

    <p className="text-gray-700 leading-relaxed text-justify mt-6">
      В 2009 году Канье Уэст и его друг, стилист и давний партнёр Вирджил Абло
      отправляются в Париж, где вместе проходят стажировку в модном доме Fendi.
      Уэст выходит на новый уровень и представляет кроссовки, разработанные вместе
      с культовым модным домом Louis Vuitton. Под эгидой совместного проекта в 2009
      году в продажу поступают сразу три модели. Тогда же выходят первые Nike Air
      Yeezy и вокруг персоны Уэста как синкер-дизайнера, образуется ажиотаж.
    </p>
  
                 
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-8">
            {/* История Section */}
            <div>
              <h3 className="text-2xl font-bold mb-6">ИСТОРИЙ</h3>
              <div className="space-y-3">
                 <a

                    href="#"
                    className="flex items-center gap-3 text-sm hover:opacity-70"
                  >
                    <div className="w-5 h-5 border border-gray-300 rounded-sm flex items-center justify-center">
                      <div className="w-3 h-3 bg-gray-900 rounded-sm" />
                    </div>
                   Yeezy
                  </a>
                  <a

                    href="#"
                    className="flex items-center gap-3 text-sm hover:opacity-70"
                  >
                    <div className="w-5 h-5 border border-gray-300 rounded-sm flex items-center justify-center">
                     
                    </div>
                   Nike
                  </a>
                   <a

                    href="#"
                    className="flex items-center gap-3 text-sm hover:opacity-70"
                  >
                    <div className="w-5 h-5 border border-gray-300 rounded-sm flex items-center justify-center">
                    
                    </div>
                   Adidas
                  </a>
               <a

                    href="#"
                    className="flex items-center gap-3 text-sm hover:opacity-70"
                  >
                    <div className="w-5 h-5 border border-gray-300 rounded-sm flex items-center justify-center">
                      
                    </div>
                   Off-White
                  </a>
              </div>
            </div>

            {/* Товары бренда */}
            <div>
              <h3 className="text-xl font-bold mb-6">ТОВАРЫ БРЕНДА</h3>
              <div className="space-y-6">
                {yeezyProducts.map((product, index) => (
                  <div key={index} className="text-center">
                    <div className="bg-gray-100 rounded-xl p-4 mb-3">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-auto"
                      />
                    </div>
                    <p className="text-sm mb-1">Кроссовки {product.name}</p>
                    <p className="text-xs text-gray-500 mb-2">{product.subtitle}</p>
                    <p className="font-bold">{product.price}</p>
                  </div>
                ))}
                <div className="text-center">
                  <p className="text-sm mb-2">Каталог Yeezy</p>
                  <button className="text-sm text-blue-600 hover:underline">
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
            <h3 className="text-2xl font-bold">Истории других брендов</h3>
            <button className="text-sm text-blue-600 hover:underline">
              Посмотреть все
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {brandStories.map((brand, index) => (
              <div key={index} className="cursor-pointer group">
                <div className="rounded-xl overflow-hidden mb-3">
                  <img
                    src={brand.image}
                    alt={brand.name}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h4 className="font-bold">{brand.name}</h4>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-[1440px] mx-auto px-12 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-serif mb-4">DEALER</h3>
              <p className="text-sm text-gray-600">
                Ваш поставщик в мир эксклюзивного ассортимента с доставкой по всему миру
              </p>
            </div>

            <div>
              <h4 className="font-bold mb-4">Каталог</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-gray-900">Одежда</a></li>
                <li><a href="#" className="hover:text-gray-900">Обувь</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Меню</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-gray-900">О нас</a></li>
                <li><a href="#" className="hover:text-gray-900">Принять свою заявку</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Поддержка</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-gray-900">Доставка</a></li>
                <li><a href="#" className="hover:text-gray-900">Оплата</a></li>
                <li><a href="#" className="hover:text-gray-900">Частые вопросы</a></li>
                <li><a href="#" className="hover:text-gray-900">Клиентский сервис</a></li>
                <li><a href="#" className="hover:text-gray-900">Отследить заказ</a></li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default YeezyBrandPage;
          