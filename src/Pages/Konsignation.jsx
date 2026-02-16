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

const App = () => {
  const [open, setOpen] = useState(false);

  // ----- Theme -----
  const [theme, setTheme] = useState('light');
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  return (
    <div className="min-h-screen bg-gray-100 font-sans">

      {/* ===== ТЁМНАЯ ТЕМА: глобальные стили ===== */}
      <style>{`
        .dark div,
        .dark section,
        .dark footer,
        .dark header,
        .dark nav,
        .dark main,
        .dark ul,
        .dark li {
          background-color: #000000 !important;
          color: #ffffff !important;
          transition: background-color 0.3s ease, color 0.3s ease;
        }

        .dark p,
        .dark h1, .dark h2, .dark h3, .dark h4, .dark h5, .dark h6,
        .dark span, .dark a, .dark label, .dark button {
          color: #ffffff !important;
          transition: color 0.3s ease;
        }

        .dark * {
          border-color: #222222 !important;
        }

        .dark img {
          background-color: transparent !important;
        }

        /* Хедер-обёртка с фоновой картинкой — прозрачная */
        .dark .hero-bg-wrapper {
          background-color: transparent !important;
        }

        /* Оверлей */
        .dark .hero-overlay {
          background-color: rgba(0,0,0,0.5) !important;
        }

        /* Хедер — стеклянный */
        .dark header {
          background-color: rgba(0,0,0,0.5) !important;
        }

        /* Карточки шагов */
        .dark .step-card {
          background-color: #111111 !important;
        }

        /* FAQ collapse */
        .dark .collapse {
          background-color: #111111 !important;
        }

        /* Кнопки-призраки */
        .dark .btn-ghost {
          background-color: transparent !important;
        }
        .dark .btn-ghost:hover {
          background-color: rgba(255,255,255,0.1) !important;
        }

        /* CTA кнопка */
        .dark .cta-btn {
          background-color: #ffffff !important;
          color: #000000 !important;
        }
        .dark .cta-btn:hover {
          background-color: #dddddd !important;
        }

        /* Tooltip */
        .dark .tooltip-box {
          background-color: #222222 !important;
        }
      `}</style>

      {/* HERO + NAVBAR */}
      <section
        className="hero-bg-wrapper relative bg-cover bg-center text-white"
        style={{ backgroundImage: `url(${bggg})` }}
      >
        <div className="hero-overlay absolute inset-0 bg-black/50"></div>

        <div className="relative z-10">

          {/* NAVBAR */}
          <header className="sticky top-0 border-b border-white/10 backdrop-blur-md">
            <div className="max-w-7xl mx-auto px-6">
              <div className="grid grid-cols-3 items-center h-16">

                {/* LEFT */}
                <nav className="hidden md:flex gap-6 text-sm font-medium">
                  <a className="hover:text-primary transition">Одежда</a>
                  <a className="hover:text-primary transition">Обувь</a>
                  <a className="hover:text-primary transition">Аксессуары</a>
                  <a className="hover:text-primary transition">Сумки</a>
                  <a className="hover:text-primary transition">Спорт</a>
                </nav>

                {/* CENTER */}
                <div className="flex justify-center">
                  <img src={logo} alt="Dealer" className="h-6" />
                </div>

                {/* RIGHT */}
                <div className="flex justify-end items-center gap-4">
                  <Search size={20} className="hover:opacity-70 cursor-pointer" />
                  <Heart size={20} className="hover:opacity-70 cursor-pointer" />
                  <ShoppingBag size={20} className="hover:opacity-70 cursor-pointer" />
                  <User size={20} className="hover:opacity-70 cursor-pointer" />

                  {/* Переключатель темы */}
                  <button
                    onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
                    className="btn btn-circle btn-ghost btn-sm text-white"
                    title={theme === 'light' ? 'Тёмная тема' : 'Светлая тема'}
                  >
                    {theme === 'light' ? <Moon size={18} /> : <Sun size={18} className="text-yellow-300" />}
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
          <h2 className="text-[40px] font-normal mb-5">
            Продай свои позиции с нами
          </h2>
          <p className="text-[20px] text-gray-600">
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
          <h2 className="text-center text-[40px] font-normal mb-7">Краткий гид</h2>

          <div className="grid grid-cols-3 gap-3">
            {steps.map((s) => (
              <div
                key={s.n}
                style={{ gridColumn: s.center ? "2" : undefined }}
              >
                {s.links ? (
                  <div
                    className={`tooltip tooltip-bottom w-full ${open ? "tooltip-open" : ""}`}
                    data-tip="Товар будет находиться на нашем складе"
                  >
                    <div
                      onClick={() => setOpen(o => !o)}
                      className="step-card bg-white rounded-2xl p-8 min-h-[200px] cursor-pointer"
                    >
                      <div className="text-[56px] font-bold text-gray-200 leading-none mb-4">{s.n}</div>
                      <div className="text-[18px] font-medium mb-3">{s.text}</div>
                      <div className="flex gap-3">
                        <a href="#" onClick={e => e.stopPropagation()} className="text-[13px] text-gray-400 underline">Пример договора FBO</a>
                        <a href="#" onClick={e => e.stopPropagation()} className="text-[13px] text-gray-400 underline">Пример договора FBS</a>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="step-card bg-white rounded-2xl p-8 min-h-[200px]">
                    <div className="text-[56px] font-bold text-gray-200 leading-none mb-4">{s.n}</div>
                    <div className="text-[18px] font-medium">{s.text}</div>
                  </div>
                )}
                </div>
            ))}
          </div>
        </div>
        </section>

        {/* FAQ */}
        <div className="max-w-[860px] mx-auto mt-16">
          <h2 className="text-center text-[50px] font-normal mb-3">Остались вопросы?</h2>
          <p className="text-center text-gray-500 mb-8">Ответим на самые популярные ниже:</p>

          <div className="flex flex-col gap-3">

            <div tabIndex={0} className="collapse collapse-plus bg-base-100 border-base-300 border rounded-2xl">
              <div className="collapse-title text-[16px] font-medium">
                Как я могу быть уверен/а в сохранности моего товара?
              </div>
              <div className="collapse-content text-[15px] text-gray-600">
                Все товары хранятся на охраняемом складе. Мы несём полную материальную ответственность за каждую позицию на весь период хранения.
              </div>
            </div>

            <div tabIndex={0} className="collapse collapse-plus bg-base-100 border-base-300 border rounded-2xl">
              <div className="collapse-title text-[16px] font-medium">
                Что делать если я хочу немедленно вернуть товар?
              </div>
              <div className="collapse-content text-[15px] text-gray-600">
                Свяжитесь с вашим менеджером — товар будет снят с продажи и возвращён вам в течение 1–3 рабочих дней.
              </div>
            </div>

            <div tabIndex={0} className="collapse collapse-plus bg-base-100 border-base-300 border rounded-2xl">
              <div className="collapse-title text-[16px] font-medium">
                Как и когда я смогу получить выплату за реализованный товар?
              </div>
              <div className="collapse-content text-[15px] text-gray-600">
                Вы получаете выплаты на Ваши реквизиты, прописанные в договоре. Срок выполнения платежа — 14 календарных дней с даты получения клиентом товара.
              </div>
            </div>

            <div tabIndex={0} className="collapse collapse-plus bg-base-100 border-base-300 border rounded-2xl">
              <div className="collapse-title text-[16px] font-medium">
                Как заключить Договор и разорвать его?
              </div>
              <div className="collapse-content text-[15px] text-gray-600">
                Договор заключается после проверки товара. Для расторжения достаточно уведомить менеджера — договор прекращает действие после возврата товара.
              </div>
            </div>

          </div>
        </div>

        {/* CTA */}
        <div className="max-w-[860px] mx-auto mt-20 text-center">
          <h2 className="text-[42px] font-normal mb-8 leading-tight">
            Кнопка ниже для подачи формы<br />будущего контрагента
          </h2>
          <Link
            to="/konserj"
            className="cta-btn btn bg-gray-900 text-white text-[16px] px-16 py-4 rounded-2xl hover:bg-gray-700 border-none h-auto min-h-0"
          >
            Заполнить форму
          </Link>
    
          <p className="text-gray-400 text-[13px] mt-5 leading-relaxed">
            Нажимая на кнопку, вы соглашаетесь и принимаете<br />
            наши Условия обработки персональных данных и нашу<br />
            Политику конфиденциальности.
          </p>
        </div>

        <footer className="bg-base-200 border-t border-base-300 pt-12 pb-8 mt-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Main footer grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {/* Column 1 - Brand */}
                        <div>
                            <img src={logoo} alt="YEEZY" className="h-8" />
                            <p className="text-sm text-base-content/70 leading-relaxed">
                                История бренда, созданная Канье Уэстом и Вирджилом Абло.
                                Культовые силуэты, минимализм и влияние на уличную моду.
                            </p>
                            <div className="flex gap-3 mt-5">
                                <button className="btn btn-circle btn-ghost btn-sm hover:bg-primary/20">
                                    <Instagram size={18} />
                                </button>
                                <button className="btn btn-circle btn-ghost btn-sm hover:bg-primary/20">
                                    <Twitter size={18} />
                                </button>
                                <button className="btn btn-circle btn-ghost btn-sm hover:bg-primary/20">
                                    <Youtube size={18} />
                                </button>
                            </div>
                        </div>

                        {/* Column 2 - Каталог (как на скриншоте) */}
                        <div>
                            <h4 className="text-lg font-semibold mb-4 flex items-center gap-1">
                                Каталог <ChevronRight size={16} className="text-primary" />
                            </h4>
                            <ul className="space-y-2 text-sm">
                                <li>
                                    <a href="#" className="hover:text-primary transition-colors hover:translate-x-1 inline-block duration-200">
                                        Одежда
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="hover:text-primary transition-colors hover:translate-x-1 inline-block duration-200">
                                        Обувь
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="hover:text-primary transition-colors hover:translate-x-1 inline-block duration-200">
                                        Аксессуары
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="hover:text-primary transition-colors hover:translate-x-1 inline-block duration-200">
                                        Сувениры
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="hover:text-primary transition-colors hover:translate-x-1 inline-block duration-200">
                                        Товары для стола
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="hover:text-primary transition-colors hover:translate-x-1 inline-block duration-200">
                                        Рис-ленд
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="hover:text-primary transition-colors hover:translate-x-1 inline-block duration-200">
                                        Custom
                                    </a>
                                </li>
                            </ul>
                        </div>

                        {/* Column 3 - Меню */}
                        <div>
                            <h4 className="text-lg font-semibold mb-4 flex items-center gap-1">
                                Меню <ChevronRight size={16} className="text-primary" />
                            </h4>
                            <ul className="space-y-2 text-sm">
                                <li>
                                    <a href="#" className="hover:text-primary transition-colors hover:translate-x-1 inline-block duration-200">
                                        О нас
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="hover:text-primary transition-colors hover:translate-x-1 inline-block duration-200">
                                        Продать свою одежду
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="hover:text-primary transition-colors hover:translate-x-1 inline-block duration-200">
                                        Конкурсы
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="hover:text-primary transition-colors hover:translate-x-1 inline-block duration-200">
                                        Континентский сервис
                                    </a>
                                </li>
                            </ul>
                        </div>

                        {/* Column 4 - Поддержка */}
                        <div>
                            <h4 className="text-lg font-semibold mb-4 flex items-center gap-1">
                                Поддержка <ChevronRight size={16} className="text-primary" />
                            </h4>
                            <ul className="space-y-2 text-sm">
                                <li>
                                    <a href="#" className="hover:text-primary transition-colors hover:translate-x-1 inline-block duration-200">
                                        Доставка
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="hover:text-primary transition-colors hover:translate-x-1 inline-block duration-200">
                                        Отзыв
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="hover:text-primary transition-colors hover:translate-x-1 inline-block duration-200">
                                        Частичные вопросы
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="hover:text-primary transition-colors hover:translate-x-1 inline-block duration-200">
                                        Комментарий к сервису
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="hover:text-primary transition-colors hover:translate-x-1 inline-block duration-200">
                                        Отправить заказ
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Bottom bar */}
                    <div className="mt-12 pt-6 border-t border-base-300 flex flex-col sm:flex-row justify-between items-center text-xs text-base-content/60">
                        <p>© 2026 YEEZY ARCHIVE. Все права защищены.</p>
                        <div className="flex gap-6 mt-3 sm:mt-0">
                            <a href="#" className="hover:text-primary transition-colors">
                                Политика конфиденциальности
                            </a>
                            <a href="#" className="hover:text-primary transition-colors">
                                Условия использования
                            </a>
                        </div>
                    </div>
                </div>
            </footer>
    </div>
  );
};

export default App;