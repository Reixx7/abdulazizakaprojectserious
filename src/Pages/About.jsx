import React, { useState, useEffect } from 'react';
import { ShoppingBag, Search, Heart, ShoppingCart, User, Sun, Moon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Instagram, Twitter, Youtube, ChevronRight } from 'lucide-react';
import logoo from '../assets/logoo.png';
import logo from '../assets/logo.png';  
import diler from '../assets/DEALER.png';
import imgg from '../assets/imgg.png';
import bg from '../assets/bg.png';

export default function DealerPage() {
  const [darkMode, setDarkMode] = useState(false);

  // Загружаем dark mode из localStorage
  useEffect(() => {
    const savedMode = localStorage.getItem('darkMode') === 'true';
    setDarkMode(savedMode);
  }, []);

  // Сохраняем dark mode в localStorage
  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    localStorage.setItem('darkMode', newMode);
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-white'} transition-colors duration-300`}>

      {/* ══════════ NAVBAR ══════════ */}
      <div className={`absolute container z-50 mx-auto px-8 py-3 flex items-center gap-30 ${
        darkMode ? 'text-white' : 'text-black'
      }`}>
        <nav className="hidden md:flex items-center ml-90 space-x-6 text-sm">
          <Link to="/" className='text-white transition'>
            ГЛАВНАЯ
          </Link>
          <Link to="/productsmain" className='text-white transition'>
            ОБУВЬ
          </Link>
          <Link to="/about" className='text-white transition'>
            О НАС
          </Link>
          <Link to="/konserj" className='text-white transition'>
            КОНСЬЕРЖ
          </Link>
          <Link to="/konsignation" className='text-white transition'>
            КОНСИГНАЦИЯ
          </Link>
          <Link to="/journal" className='text-white transition'>
            ЖУРНАЛ
          </Link>
          <Link to="/clientsask" className='text-white transition'>
            ВОПРОСЫ
          </Link>
        </nav>
        
        <div className='text-xl md:text-2xl font-bold tracking-wider text-white flex-1'>
          DEALER
        </div>
        
        <div className="flex items-center space-x-4 md:space-x-5 flex-1 justify-end">
          <Search className={`w-5 h-5 cursor-pointer text-white transition`} />
          <Heart className={`w-5 h-5 cursor-pointer text-white transition hidden md:block`} />
          <ShoppingCart className={`w-5 h-5 cursor-pointer text-white transition`} />
          <User className={`w-5 h-5 cursor-pointer text-white transition hidden md:block`} />
          <button 
            onClick={toggleDarkMode}
            className={`p-2 rounded-full ${darkMode ? 'bg-gray-700' : 'bg-gray-200'} transition`}
            aria-label="Toggle dark mode"
          >
            {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* ══════════ HERO ══════════ */}
      <section className={`${darkMode ? 'bg-gray-800' : 'bg-black'} rounded-b-3xl overflow-hidden h-80 items-center p-30 flex justify-center transition-colors`}>
        <img src={diler} alt="DEALER" className="h-24" />
      </section>

      {/* ══════════ ИСТОРИЯ ══════════ */}
      <section className="py-14 px-10">
        <div className="max-w-4xl mx-auto flex gap-12 items-start">

          {/* Painting */}
          <div className="flex-shrink-0 rounded-xl overflow-hidden shadow-lg" style={{ width: 320, height: 420 }}>
            <img
              src={imgg}
              alt="Ivan Tsarevich"
              className="w-full h-full object-cover"
              onError={e => { e.target.src = 'https://placehold.co/400x420/2a3a2a/eee?text=Painting'; }}
            />
          </div>

          {/* Text */}
          <div className="flex-1 pt-1">
            <h2 className={`text-2xl font-bold mb-5 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              История
            </h2>
            <p className={`text-sm leading-7 mb-4 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              Однажды неравнодушные волшебники не могли свыкнуться с мыслью о том, что в три-далёком царстве
              жители три-далёкого государства не могут материализовать свои желания и живут лишь одной
              мыслью: "Где мне найти такую же сумку Jaquemuse!?, как у Василисы Премудрой" или Travis Scott x
              Wmns Air Jordan 1 Retro Low OG 'Olive', как у Ильи Муромца.
            </p>
            <p className={`text-sm leading-7 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              К тому же злой и гадкий Кащей-санкции бессмертный, который нагло забрал с собой все заморские
              бренды и не за какие златы в три-далёком государстве их найти нельзя. Однако, для нашего
              клиента-Царевича и клиента-Прекрасной служит добрая, сплоченная команда волшебников, которая
              даст отпор злому Кащею и вернёт в замечательное государство все заморские бренды по
              индивидуальному предзаказу, а также, в избушке волшебников есть много позиций в наличии на
              любой вкус, размер и кошелек. А вот и сказке конец, а кто слушал — 5% скидки по магическому
              промокоду: "Иван Царевич"
            </p>
          </div>
        </div>
      </section>

      {/* ══════════ О DEALER ══════════ */}
      <section className={`relative overflow-hidden px-10 py-16 ${
        darkMode ? 'bg-gray-800' : 'bg-neutral-900'
      } transition-colors`}>

        {/* Faded background painting */}
        <img
          src={bg}
          alt=""
          className="absolute h-full w-full object-cover object-top opacity-30 pointer-events-none select-none"
        />

        <div className="relative z-10 max-w-4xl mx-auto grid grid-cols-2 gap-12">

          {/* Left */}
          <div>
            <h2 className="text-2xl font-bold text-white tracking-widest uppercase mb-7">
              О DEALER
            </h2>
            <p className={`text-sm leading-7 mb-8 ${darkMode ? 'text-gray-200' : 'text-gray-300'}`}>
              DEALER — платформа, позволяющая материализовать любую Вашу мечту из сферы лимитированного
              ассортимента. Мы были нацелены на создание магазина, который будет Вашей волшебной
              палочкой-выручалочкой при заказе одежды, обуви, аксессуаров, техники, сумок и еще много-много
              чего. Наша цель — чтобы каждая Ваша покупка ассоциировалась с Dealer
            </p>

            <div className={`border-t mb-6 ${darkMode ? 'border-white/20' : 'border-white/10'}`} />

            <h3 className="text-sm font-bold text-white mb-3 leading-snug">
              Принципиальная аутентичность<br />всего ассортимента
            </h3>
            <p className={`text-sm leading-7 ${darkMode ? 'text-gray-300' : 'text-gray-400'}`}>
              Мы сотрудничаем с ведущими аукционами и площадками, которые являются гарантом оригинальности
            </p>
          </div>

          {/* Right */}
          <div className="pt-1">
            <h3 className="text-sm font-bold text-white mb-4">Команда</h3>
            <p className={`text-sm leading-7 ${darkMode ? 'text-gray-200' : 'text-gray-300'}`}>
              Наши менеджеры — компетентные специалисты которые всегда проконсультируют Вас насчет любого
              вопроса. PR-менеджеры трудятся над созданием контента, чтобы Вам было интересно нас смотреть в
              социальных сетях, sales-менеджеры обрабатывают Ваши заявки, помогают подобрать подходящий
              размер, а отдел логистики работает над тем, чтобы Ваш заказ добрался до нашего офиса в
              обговоренные с Вами сроки.
            </p>
          </div>
        </div>
      </section>

      {/* ══════════ FOOTER ══════════ */}
      <footer className={`border-t pt-12 pb-8 mt-16 ${
        darkMode ? 'bg-gray-800 border-gray-700' : 'bg-gray-50 border-gray-200'
      } transition-colors`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Main footer grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Column 1 - Brand */}
            <div>
              <img src={logoo} alt="DEALER" className="h-8 mb-4" />
              <p className={`text-sm leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                История бренда, созданная Канье Уэстом и Вирджилом Абло.
                Культовые силуэты, минимализм и влияние на уличную моду.
              </p>
              <div className="flex gap-3 mt-5">
                <button className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-200'
                } transition`}>
                  <Instagram size={18} />
                </button>
                <button className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-200'
                } transition`}>
                  <Twitter size={18} />
                </button>
                <button className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-200'
                } transition`}>
                  <Youtube size={18} />
                </button>
              </div>
            </div>

            {/* Column 2 - Каталог */}
            <div>
              <h4 className={`text-lg font-semibold mb-4 flex items-center gap-1 ${
                darkMode ? 'text-white' : 'text-black'
              }`}>
                Каталог <ChevronRight size={16} className="text-blue-500" />
              </h4>
              <ul className="space-y-2 text-sm">
                {['Одежда', 'Обувь', 'Аксессуары', 'Сувениры', 'Товары для стола', 'Рис-ленд', 'Custom'].map((item) => (
                  <li key={item}>
                    <a href="#" className={`${
                      darkMode ? 'text-gray-300 hover:text-blue-400' : 'text-gray-600 hover:text-blue-600'
                    } transition-colors hover:translate-x-1 inline-block duration-200`}>
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3 - Меню */}
            <div>
              <h4 className={`text-lg font-semibold mb-4 flex items-center gap-1 ${
                darkMode ? 'text-white' : 'text-black'
              }`}>
                Меню <ChevronRight size={16} className="text-blue-500" />
              </h4>
              <ul className="space-y-2 text-sm">
                {['О нас', 'Продать свою одежду', 'Конкурсы', 'Континентский сервис'].map((item) => (
                  <li key={item}>
                    <a href="#" className={`${
                      darkMode ? 'text-gray-300 hover:text-blue-400' : 'text-gray-600 hover:text-blue-600'
                    } transition-colors hover:translate-x-1 inline-block duration-200`}>
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4 - Поддержка */}
            <div>
              <h4 className={`text-lg font-semibold mb-4 flex items-center gap-1 ${
                darkMode ? 'text-white' : 'text-black'
              }`}>
                Поддержка <ChevronRight size={16} className="text-blue-500" />
              </h4>
              <ul className="space-y-2 text-sm">
                {['Доставка', 'Отзыв', 'Частичные вопросы', 'Комментарий к сервису', 'Отправить заказ'].map((item) => (
                  <li key={item}>
                    <a href="#" className={`${
                      darkMode ? 'text-gray-300 hover:text-blue-400' : 'text-gray-600 hover:text-blue-600'
                    } transition-colors hover:translate-x-1 inline-block duration-200`}>
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className={`mt-12 pt-6 border-t flex flex-col sm:flex-row justify-between items-center text-xs ${
            darkMode ? 'border-gray-700 text-gray-400' : 'border-gray-200 text-gray-600'
          }`}>
            <p>© 2026 DEALER. Все права защищены.</p>
            <div className="flex gap-6 mt-3 sm:mt-0">
              <a href="#" className={`${
                darkMode ? 'hover:text-blue-400' : 'hover:text-blue-600'
              } transition-colors`}>
                Политика конфиденциальности
              </a>
              <a href="#" className={`${
                darkMode ? 'hover:text-blue-400' : 'hover:text-blue-600'
              } transition-colors`}>
                Условия использования
              </a>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}