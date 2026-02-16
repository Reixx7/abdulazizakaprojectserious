import { useState, useEffect } from "react";
import { ShoppingBag, Search, User, Heart, Sun, Moon } from "lucide-react";
import { Link } from "react-router-dom";  
import logo from "../assets/logo.png";
import bggg from "../assets/bggg.png";
import perviy from "../assets/perviy.png";
import vtoroy from "../assets/vtoroy.png";
import tretiy from "../assets/tretiy.png";
import logoo from "../assets/logoo.png";
import { Instagram, Twitter, Youtube, ChevronRight } from "lucide-react";

const steps = [
  { n: "01", text: "Заполните форму" },
  { n: "02", text: "С вами связывается менеджер" },
  { n: "03", text: "Заключаете договор", links: true },
  { n: "04", text: "Передаёте товар" },
  { n: "05", text: "Проверка на подлинность" },
  { n: "06", text: "Размещаем ваш товар на наших ресурсах" },
  { n: "07", text: "Вы получаете деньги после продажи", center: true },
];

const Konsignation = () => {
  const [open, setOpen] = useState(false);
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
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-gray-900' : 'bg-gray-100'}`}>

      {/* HERO + NAVBAR */}
      <section
        className="relative bg-cover bg-center text-white"
        style={{ backgroundImage: `url(${bggg})` }}
      >
        <div className="absolute inset-0 bg-black/50"></div>

        <div className="relative z-10">

          {/* NAVBAR */}
          <header className="sticky top-0 border-b border-white/10 backdrop-blur-md">
            <div className="max-w-7xl mx-auto px-6">
              <div className="grid grid-cols-3 items-center h-16">

                {/* LEFT */}
                <nav className="hidden md:flex gap-3 text-sm font-medium">
                   <Link to="/"><a className="hover:text-gray-300 transition">ГЛАВНАЯ</a></Link>
                                              <Link to="/productsmain"><a className="hover:text-gray-300 transition">ОБУВЬ</a></Link>
                                              <Link to="/about"><a className="hover:text-gray-300 transition">О НАС</a></Link>
                                               <Link to="/konserj"><a className="hover:text-gray-300 transition">КОНСЬЕРЖ</a></Link>
                                               <Link to="/konsignation"><a className="hover:text-gray-300 transition">КОНСИГНАЦИЯ</a></Link>
                                                <Link to="/journal"><a className="hover:text-gray-300 transition">ЖУРНАЛ</a></Link>
                                                 <Link to="/clientsask"><a className="hover:text-gray-300 transition">ВОПРОСЫ</a></Link>
                </nav>

                {/* CENTER */}
                <div className="flex justify-center">
                  <Link to="/">
                    <img src={logo} alt="Dealer" className="h-6" />
                  </Link>
                </div>

                {/* RIGHT */}
                <div className="flex justify-end items-center gap-4">
                  <Search size={20} className="hover:opacity-70 cursor-pointer transition" />
                  <Heart size={20} className="hover:opacity-70 cursor-pointer transition" />
                  <Link to="/cart">
                    <ShoppingBag size={20} className="hover:opacity-70 cursor-pointer transition" />
                  </Link>
                  <User size={20} className="hover:opacity-70 cursor-pointer transition" />

                  {/* Переключатель темы */}
                  <button
                    onClick={toggleDarkMode}
                    className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center hover:bg-white/20 transition"
                    title={darkMode ? 'Светлая тема' : 'Тёмная тема'}
                  >
                    {darkMode ? <Sun size={18} className="text-yellow-300" /> : <Moon size={18} />}
                  </button>
                </div>

              </div>
            </div>
          </header>

          {/* HERO */}
          <div className="max-w-7xl mx-auto px-6 py-24">
            <div className="text-xs uppercase tracking-widest text-white/70 mb-4">
              Главная / Каталог
            </div>
            <h1 className="text-[52px] md:text-[64px] font-black tracking-wider">
              КОНСИГНАЦИЯ
            </h1>
          </div>

        </div>
      </section>

      <section className="px-6 py-12">

        {/* DESCRIPTION */}
        <div className="max-w-[620px] mx-auto text-center mb-12">
          <h2 className={`text-[40px] font-normal mb-5 ${darkMode ? 'text-white' : 'text-black'}`}>
            Продай свои позиции с нами
          </h2>
          <p className={`text-[20px] ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            Консигнация — это услуга, которую мы предоставляем нашим клиентам и не только,
            позволяющая реализовать позиции, которые потеряли актуальность в Вашем гардеробе.
          </p>
        </div>

        {/* IMAGES */}
        <div className="grid grid-cols-3 gap-4 max-w-[860px] mx-auto mb-14">
          <img src={perviy} alt="" className="rounded-xl w-full object-cover" />
          <img src={vtoroy} alt="" className="rounded-xl w-full object-cover" />
          <img src={tretiy} alt="" className="rounded-xl w-full object-cover" />
        </div>

        {/* GUIDE */}
        <div className="max-w-[900px] mx-auto">
          <h2 className={`text-center text-[40px] font-normal mb-7 ${darkMode ? 'text-white' : 'text-black'}`}>
            Краткий гид
          </h2>

          <div className="grid grid-cols-3 gap-3">
            {steps.map((s) => (
              <div
                key={s.n}
                style={{ gridColumn: s.center ? "2" : undefined }}
              >
                {s.links ? (
                  <div className="relative w-full group">
                    <div
                      onClick={() => setOpen(o => !o)}
                      className={`rounded-2xl p-8 min-h-[200px] cursor-pointer transition-colors ${
                        darkMode ? 'bg-gray-800' : 'bg-white'
                      }`}
                    >
                      <div className={`text-[56px] font-bold leading-none mb-4 ${
                        darkMode ? 'text-gray-700' : 'text-gray-200'
                      }`}>
                        {s.n}
                      </div>
                      <div className={`text-[18px] font-medium mb-3 ${
                        darkMode ? 'text-white' : 'text-black'
                      }`}>
                        {s.text}
                      </div>
                      <div className="flex gap-3">
                        <a 
                          href="#" 
                          onClick={e => e.stopPropagation()} 
                          className={`text-[13px] underline ${
                            darkMode ? 'text-gray-400 hover:text-gray-200' : 'text-gray-400 hover:text-gray-600'
                          }`}
                        >
                          Пример договора FBO
                        </a>
                        <a 
                          href="#" 
                          onClick={e => e.stopPropagation()} 
                          className={`text-[13px] underline ${
                            darkMode ? 'text-gray-400 hover:text-gray-200' : 'text-gray-400 hover:text-gray-600'
                          }`}
                        >
                          Пример договора FBS
                        </a>
                      </div>
                    </div>
                    {open && (
                      <div className={`absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 rounded-lg text-xs whitespace-nowrap ${
                        darkMode ? 'bg-gray-700 text-white' : 'bg-gray-800 text-white'
                      }`}>
                        Товар будет находиться на нашем складе
                      </div>
                    )}
                  </div>
                ) : (
                  <div className={`rounded-2xl p-8 min-h-[200px] transition-colors ${
                    darkMode ? 'bg-gray-800' : 'bg-white'
                  }`}>
                    <div className={`text-[56px] font-bold leading-none mb-4 ${
                      darkMode ? 'text-gray-700' : 'text-gray-200'
                    }`}>
                      {s.n}
                    </div>
                    <div className={`text-[18px] font-medium ${
                      darkMode ? 'text-white' : 'text-black'
                    }`}>
                      {s.text}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <div className="max-w-[860px] mx-auto mt-16 px-6">
        <h2 className={`text-center text-[50px] font-normal mb-3 ${darkMode ? 'text-white' : 'text-black'}`}>
          Остались вопросы?
        </h2>
        <p className={`text-center mb-8 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
          Ответим на самые популярные ниже:
        </p>

        <div className="flex flex-col gap-3">

          {[
            {
              q: "Как я могу быть уверен/а в сохранности моего товара?",
              a: "Все товары хранятся на охраняемом складе. Мы несём полную материальную ответственность за каждую позицию на весь период хранения."
            },
            {
              q: "Что делать если я хочу немедленно вернуть товар?",
              a: "Свяжитесь с вашим менеджером — товар будет снят с продажи и возвращён вам в течение 1–3 рабочих дней."
            },
            {
              q: "Как и когда я смогу получить выплату за реализованный товар?",
              a: "Вы получаете выплаты на Ваши реквизиты, прописанные в договоре. Срок выполнения платежа — 14 календарных дней с даты получения клиентом товара."
            },
            {
              q: "Как заключить Договор и разорвать его?",
              a: "Договор заключается после проверки товара. Для расторжения достаточно уведомить менеджера — договор прекращает действие после возврата товара."
            }
          ].map((item, idx) => (
            <details key={idx} className={`group rounded-2xl border transition-colors ${
              darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
            }`}>
              <summary className={`cursor-pointer p-5 text-[16px] font-medium list-none flex items-center justify-between ${
                darkMode ? 'text-white' : 'text-black'
              }`}>
                {item.q}
                <span className="transition-transform group-open:rotate-45">+</span>
              </summary>
              <div className={`px-5 pb-5 text-[15px] ${
                darkMode ? 'text-gray-300' : 'text-gray-600'
              }`}>
                {item.a}
              </div>
            </details>
          ))}

        </div>
      </div>

      {/* CTA */}
      <div className="max-w-[860px] mx-auto mt-20 text-center px-6">
        <h2 className={`text-[42px] font-normal mb-8 leading-tight ${
          darkMode ? 'text-white' : 'text-black'
        }`}>
          Кнопка ниже для подачи формы<br />будущего контрагента
        </h2>
        <Link
          to="/konserj"
          className={`inline-block text-[16px] px-16 py-4 rounded-2xl transition ${
            darkMode 
              ? 'bg-white text-black hover:bg-gray-200' 
              : 'bg-gray-900 text-white hover:bg-gray-700'
          }`}
        >
          Заполнить форму
        </Link>

        <p className={`text-[13px] mt-5 leading-relaxed ${
          darkMode ? 'text-gray-400' : 'text-gray-500'
        }`}>
          Нажимая на кнопку, вы соглашаетесь и принимаете<br />
          наши Условия обработки персональных данных и нашу<br />
          Политику конфиденциальности.
        </p>
      </div>

      {/* FOOTER */}
      <footer className={`border-t pt-12 pb-8 mt-16 transition-colors ${
        darkMode ? 'bg-gray-900 border-gray-800' : 'bg-gray-100 border-gray-200'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            
            {/* Brand */}
            <div>
              <img src={logoo} alt="YEEZY" className={`h-8 ${darkMode ? 'invert' : ''}`} />
              <p className={`text-sm leading-relaxed mt-3 ${
                darkMode ? 'text-gray-400' : 'text-gray-600'
              }`}>
                История бренда, созданная Канье Уэстом и Вирджилом Абло.
                Культовые силуэты, минимализм и влияние на уличную моду.
              </p>
              <div className="flex gap-3 mt-5">
                {[Instagram, Twitter, Youtube].map((Icon, i) => (
                  <button 
                    key={i}
                    className={`w-8 h-8 rounded-full border flex items-center justify-center transition ${
                      darkMode 
                        ? 'border-gray-700 text-gray-400 hover:bg-gray-800' 
                        : 'border-gray-300 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    <Icon size={18} />
                  </button>
                ))}
              </div>
            </div>

            {/* Columns */}
            {[
              { title: "Каталог", links: ['Одежда','Обувь','Аксессуары','Сувениры','Товары для стола','Рис-ленд','Custom'] },
              { title: "Меню", links: ['О нас','Продать свою одежду','Конкурсы','Континентский сервис'] },
              { title: "Поддержка", links: ['Доставка','Отзыв','Частичные вопросы','Комментарий к сервису','Отправить заказ'] }
            ].map((col) => (
              <div key={col.title}>
                <h4 className={`text-lg font-semibold mb-4 flex items-center gap-1 ${
                  darkMode ? 'text-white' : 'text-black'
                }`}>
                  {col.title} <ChevronRight size={16} className="opacity-40" />
                </h4>
                <ul className="space-y-2 text-sm">
                  {col.links.map(link => (
                    <li key={link}>
                      <a href="#" className={`transition-colors hover:translate-x-1 inline-block duration-200 ${
                        darkMode ? 'text-gray-400 hover:text-gray-200' : 'text-gray-600 hover:text-gray-900'
                      }`}>
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

          </div>

          <div className={`mt-12 pt-6 border-t flex flex-col sm:flex-row justify-between items-center text-xs ${
            darkMode ? 'border-gray-800 text-gray-500' : 'border-gray-200 text-gray-400'
          }`}>
            <p>© 2026 YEEZY ARCHIVE. Все права защищены.</p>
            <div className="flex gap-6 mt-3 sm:mt-0">
              <a href="#" className={`transition ${
                darkMode ? 'hover:text-gray-300' : 'hover:text-gray-700'
              }`}>
                Политика конфиденциальности
              </a>
              <a href="#" className={`transition ${
                darkMode ? 'hover:text-gray-300' : 'hover:text-gray-700'
              }`}>
                Условия использования
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Konsignation;