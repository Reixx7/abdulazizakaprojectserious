import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import rectangleBg from '../assets/img.png';
import logo from '../assets/logo.png';
import nadpis from '../assets/nadpis.png';
import logoo from '../assets/logoo.png';
import { Instagram, Twitter, Youtube, ChevronRight } from 'lucide-react';
import { Search, Heart, ShoppingCart, Sun, Moon, Menu, X } from 'lucide-react';

const DealerClientServiceWithHero = () => {
    const [darkMode, setDarkMode] = useState(false);
    const [likedItems] = useState(new Set());
    const [cartItems] = useState(new Set());
    const likedCount = likedItems.size;
    const cartCount = cartItems.size;
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [selectedCard, setSelectedCard] = useState(null);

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

    const cards = [
        {
            title: 'Оформление заказа',
            desc: 'Как оформить заказ? Что делать если я не знаю свой размер? Возможность обмена и возврата.',
        },
        {
            title: 'Логистика и оплата',
            desc: 'Варианты доставки и способы оплаты. Сроки и стоимость доставки по России, СНГ и по всему миру.',
        },
        {
            title: 'Популярные вопросы',
            desc: 'Собрали список Ваших самых популярных вопросов из наших социальных сетей.',
        },
        {
            title: 'Статус заказа',
            desc: 'Узнайте на каком этапе Ваш заказ, какие этапы логистики остались и когда Вы получите заветные позиции для гардероба.',
        },
        {
            title: 'Pre-loved',
            desc: 'Что такое Pre-loved? Как понять какое состояние конкретной позиции?',
        },
        {
            title: 'Custom',
            desc: 'Что такое Pre-loved? Как понять какое состояние конкретной позиции?',
        },
        {
            title: 'Trade In и Консолидация',
            desc: 'Как оформить заказ? Что делать если я не знаю свой размер? Возможность обмена и возврата.',
        },
        {
            title: 'Консьерж-сервис',
            desc: 'Что делать если не нашел/а ничего в каталоге? Можете привезти конкретный лот?',
        },
        {
            title: 'Документация и Честный знак',
            desc: 'dealer.club - это в первую очередь официальный магазин. Подробнее о сертификатах на продукцию и маркировках.',
        },
        {
            title: 'Отзывы клиентов и инфлюенсеров',
            desc: 'Узнайте на каком этапе Ваш заказ, какие этапы логистики остались и когда Вы получите заветные позиции для гардероба.',
        },
        {
            title: 'Договор оферты и наличие возврата',
            desc: 'Что такое Pre-loved? Как понять какое состояние конкретной позиции?',
        },
        {
            title: 'Связаться с нами',
            desc: 'Что такое Pre-loved? Как понять какое состояние конкретной позиции?',
        },
    ];

    const openModal = (card) => {
        setSelectedCard(card);
        document.getElementById('card_modal').showModal();
    };

    return (
        <div className={`min-h-screen flex flex-col transition-colors duration-300 ${
            darkMode ? 'bg-gray-900' : 'bg-white'
        }`}>

            {/* ХЕДЕР С ФОНОВЫМ ИЗОБРАЖЕНИЕМ */}
            <div
                className="relative bg-cover bg-center"
                style={{ backgroundImage: `url(${rectangleBg})` }}
            >
                {/* Тёмный оверлей */}
                <div className="absolute inset-0 bg-black/40"></div>

                {/* ЛИПКИЙ ХЕДЕР */}
                <header className="relative sticky  top-0 z-50 backdrop-blur-md border-b border-white/10">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-3 items-center h-16 text-white">
                            {/* ЛЕВО — навигация */}
                            <nav className="hidden md:flex gap-3 text-sm font-medium">
                                  <Link to="/"><a className="hover:text-gray-300 transition">ГЛАВНАЯ</a></Link>
                                                             <Link to="/productsmain"><a className="hover:text-gray-300 transition">ОБУВЬ</a></Link>
                                                             <Link to="/about"><a className="hover:text-gray-300 transition">О НАС</a></Link>
                                                              <Link to="/konserj"><a className="hover:text-gray-300 transition">КОНСЬЕРЖ</a></Link>
                                                              <Link to="/konsignation"><a className="hover:text-gray-300 transition">КОНСИГНАЦИЯ</a></Link>
                                                               <Link to="/journal"><a className="hover:text-gray-300 transition">ЖУРНАЛ</a></Link>
                                                                <Link to="/clientsask"><a className="hover:text-gray-300 transition">ВОПРОСЫ</a></Link>
                            </nav>

                            {/* ЦЕНТР — логотип */}
                            <div className="flex justify-center">
                                <Link to="/">
                                    <img src={logo} alt="Dealer" className="h-6" />
                                </Link>
                            </div>

                            {/* ПРАВО — иконки */}
                            <div className="flex justify-end items-center gap-3">
                                <button
                                    onClick={toggleDarkMode}
                                    className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center hover:bg-white/20 transition"
                                    title={darkMode ? 'Светлая тема' : 'Тёмная тема'}
                                >
                                    {darkMode ? <Sun size={18} className="text-yellow-300" /> : <Moon size={18} />}
                                </button>

                                <button className="hover:opacity-70 transition">
                                    <Search size={18} />
                                </button>

                                {/* Корзина */}
                                <Link to="/cart" className="relative">
                                    <ShoppingCart size={18} className="hover:opacity-70 transition" />
                                    {cartCount > 0 && (
                                        <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                                            {cartCount}
                                        </span>
                                    )}
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Мобильное меню */}
                    {mobileMenuOpen && (
                        <div className="md:hidden bg-black/70 backdrop-blur-md">
                            <nav className="px-4 py-4 space-y-3 text-white">
                                <a href="#" className="block py-2">Каталог</a>
                                <a href="#" className="block py-2">Сервис</a>
                                <a href="#" className="block py-2">О нас</a>
                                <a href="#" className="block py-2">Контакты</a>
                            </nav>
                        </div>
                    )}
                </header>

                {/* Контент поверх фона */}
                <div className="w-full">
                    <div className="relative w-full h-[320px] md:h-[380px]">
                        {/* Лёгкое затемнение */}
                        <div className="absolute inset-0 bg-black/20" />

                        {/* Breadcrumb */}
                       

                        {/* БОЛЬШОЙ ЗАГОЛОВОК */}
                        <h1 className="absolute left-6 md:left-12 bottom-20 md:bottom-24 text-white text-3xl md:text-5xl lg:text-6xl font-bold uppercase tracking-wide z-10 px-4 py-2">
                            Клиентский сервис
                        </h1>
                    </div>

                    {/* БЕЛАЯ СЕКЦИЯ С КАРТОЧКАМИ */}
                    <div className={`relative z-20 -mt-16 rounded-t-3xl px-6 md:px-12 py-12 text-center transition-colors ${
                        darkMode ? 'bg-gray-900' : 'bg-white'
                    }`}>
                        <h2 className={`text-2xl md:text-3xl font-semibold mb-2 ${
                            darkMode ? 'text-white' : 'text-black'
                        }`}>
                            Статьи на самые популярные запросы
                        </h2>

                        <p className={`max-w-2xl mx-auto mb-10 ${
                            darkMode ? 'text-gray-400' : 'text-gray-500'
                        }`}>
                            Карточки с полезной информацией и популярными запросами для Вашего удобства.
                            Кликайте на саму карточку и переходите в раздел.
                        </p>

                        {/* Сетка карточек */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {cards.map((card, index) => (
                                <div
                                    key={index}
                                    className={`rounded-xl border p-5 hover:shadow-xl transition-all duration-300 cursor-pointer ${
                                        darkMode 
                                            ? 'bg-gray-800 border-gray-700 hover:border-gray-600' 
                                            : 'bg-gray-50 border-gray-200 hover:border-gray-300'
                                    }`}
                                    onClick={() => openModal(card)}
                                >
                                    <h4 className={`text-base md:text-lg font-bold mb-3 leading-snug ${
                                        darkMode ? 'text-white' : 'text-black'
                                    }`}>
                                        {card.title}
                                    </h4>
                                    <p className={`text-sm leading-relaxed ${
                                        darkMode ? 'text-gray-300' : 'text-gray-600'
                                    }`}>
                                        {card.desc}
                                    </p>
                                    <button className="text-blue-400 mt-3 text-xs font-medium uppercase tracking-wide hover:text-blue-300 transition">
                                        Подробнее →
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* МОДАЛЬНОЕ ОКНО */}
            <dialog id="card_modal" className="modal modal-bottom sm:modal-middle">
                <div className={`modal-box rounded-2xl ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
                    {selectedCard ? (
                        <>
                            <h3 className={`font-bold text-2xl mb-2 ${
                                darkMode ? 'text-white' : 'text-gray-900'
                            }`}>
                                {selectedCard.title}
                            </h3>
                            <p className={`py-2 text-base leading-relaxed ${
                                darkMode ? 'text-gray-200' : 'text-gray-700'
                            }`}>
                                {selectedCard.desc}
                            </p>
                            <p className={`text-sm mt-2 ${
                                darkMode ? 'text-gray-400' : 'text-gray-500'
                            }`}>
                                Если у вас остались вопросы, обратитесь в наш консьерж-сервис.
                            </p>
                        </>
                    ) : (
                        <p className={darkMode ? 'text-gray-300' : 'text-gray-600'}>Загрузка...</p>
                    )}
                    <div className="modal-action">
                        <form method="dialog">
                            <button className={`px-6 py-2 rounded-lg transition ${
                                darkMode 
                                    ? 'bg-white text-black hover:bg-gray-200' 
                                    : 'bg-black text-white hover:bg-gray-800'
                            }`}>
                                Закрыть
                            </button>
                        </form>
                    </div>
                </div>
            </dialog>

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
                            { title: "Каталог", links: ['Одежда', 'Обувь', 'Аксессуары', 'Сувениры', 'Товары для стола', 'Рис-ленд', 'Custom'] },
                            { title: "Меню", links: ['О нас', 'Продать свою одежду', 'Конкурсы', 'Континентский сервис'] },
                            { title: "Поддержка", links: ['Доставка', 'Отзыв', 'Частичные вопросы', 'Комментарий к сервису', 'Отправить заказ'] }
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

                    {/* Bottom bar */}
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

export default DealerClientServiceWithHero;