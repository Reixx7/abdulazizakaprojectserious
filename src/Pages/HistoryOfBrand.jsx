import React, { useState, useEffect } from 'react';
import rectangleBg from '../assets/img.png'; // ваш фоновый файл
import logo from '../assets/logo.png'; // ваш логотип
import nadpis from '../assets/nadpis.png'; // надпись "Клиентский сервис"
import logoo from '../assets/logoo.png'; // логотип для футера
import { Instagram, Twitter, Youtube, ChevronRight } from 'lucide-react';

import { Search } from 'lucide-react';
import {
    Heart,
    ShoppingCart,
    Sun,
    Moon,
    Menu,
    X,
} from 'lucide-react';

const DealerClientServiceWithHero = () => {
    // ----- Theme (DaisyUI) -----
    const [theme, setTheme] = useState('light');
    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        // Добавляем/убираем класс dark на html для глобального CSS
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [theme]);

    // ----- Like & Cart state (для счётчиков) -----
    const [likedItems] = useState(new Set());
    const [cartItems] = useState(new Set());
    const likedCount = likedItems.size;
    const cartCount = cartItems.size;

    // ----- Mobile menu -----
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    // ----- Данные карточек (точно как на скриншоте) -----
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

    // ----- МОДАЛКА: состояние и функция открытия -----
    const [selectedCard, setSelectedCard] = useState(null);
    const openModal = (card) => {
        setSelectedCard(card);
        document.getElementById('card_modal').showModal();
    };

    return (
        <div className="min-h-screen bg-base-100 text-base-content flex flex-col">

            {/* ===== ТЁМНАЯ ТЕМА: глобальные стили ===== */}
            <style>{`
                .dark div,
                .dark section,
                .dark footer,
                .dark header,
                .dark nav,
                .dark main,
                .dark dialog,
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

                /* Оверлеи остаются полупрозрачными */
                .dark .overlay-40 {
                    background-color: rgba(0,0,0,0.4) !important;
                }
                .dark .overlay-20 {
                    background-color: rgba(0,0,0,0.2) !important;
                }

                /* Хедер — стеклянный */
                .dark header {
                    background-color: rgba(0,0,0,0.5) !important;
                }

                /* Мобильное меню */
                .dark .mobile-menu-panel {
                    background-color: rgba(0,0,0,0.75) !important;
                }

                /* Кнопки-призраки */
                .dark .btn-ghost {
                    background-color: transparent !important;
                }
                .dark .btn-ghost:hover {
                    background-color: rgba(255,255,255,0.1) !important;
                }

                /* Модалка */
                .dark .modal-box {
                    background-color: #111111 !important;
                }

                /* Кнопка «Закрыть» */
                .dark .btn-primary {
                    background-color: #ffffff !important;
                    color: #000000 !important;
                    border-color: #ffffff !important;
                }
            `}</style>

            {/* ===== ХЕДЕР С ФОНОВЫМ ИЗОБРАЖЕНИЕМ (как в YEEZY) ===== */}
            <div
                className="hero-bg-wrapper relativebg-center"
                style={{ backgroundImage: `url(${rectangleBg})` }}
            >
                {/* Тёмный оверлей для читаемости текста */}
                <div className="overlay-40 absolute inset-0 bg-black/40"></div>

                 {/* ЛИПКИЙ ХЕДЕР с блюром поверх фона */}
                <header className="relative sticky top-0 z-50 backdrop-blur-md border-b border-white/10">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-3 items-center h-16 text-white">
                            {/* ЛЕВО — навигация (десктоп) */}
                            <nav className="hidden md:flex gap-6 text-sm font-medium">
                                <a href="#" className="hover:text-primary transition">Одежда</a>
                                <a href="#" className="hover:text-primary transition">Обувь</a>
                                <a href="#" className="hover:text-primary transition">Аксессуары</a>
                                <a href="#" className="hover:text-primary transition">Сумки</a>
                                <a href="#" className="hover:text-primary transition">Товары для спорта</a>
                            </nav>

                            {/* ЦЕНТР — логотип (текстовый, как в YEEZY, но DEALER) */}
                            <div className="flex justify-center">
                                <img src={logo} alt="" />
                            </div>

                            {/* ПРАВО — иконки */}
                            <div className="flex justify-end items-center gap-3">
                                {/* Переключатель темы */}
                                <button
                                    onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
                                    className="btn btn-circle btn-ghost btn-sm text-white"
                                >
                                    {theme === 'light' ? <Sun size={18} /> : <Moon size={18} />}
                                </button>



                                <button className="btn btn-circle btn-ghost btn-sm text-white">
                                    <Search size={18} />
                                </button>
                                {/* Корзина */}
                                <div className="indicator">
                                    <span className="indicator-item badge badge-primary badge-sm">
                                        {cartCount}
                                    </span>
                                    <button className="btn btn-circle btn-ghost btn-sm text-white">
                                        <ShoppingCart size={18} />
                                    </button>
                                </div>


                            </div>
                        </div>
                    </div>

                    {/* Мобильное меню (выпадающее) */}
                    {mobileMenuOpen && (
                        <div className="mobile-menu-panel md:hidden bg-black/70 backdrop-blur-md">
                            <nav className="px-4 py-4 space-y-3 text-white">
                                <a href="#" className="block py-2">Каталог</a>
                                <a href="#" className="block py-2">Сервис</a>
                                <a href="#" className="block py-2">О нас</a>
                                <a href="#" className="block py-2">Контакты</a>
                            </nav>
                        </div>
                    )}
                </header>

                {/* ===== Дополнительный контент поверх фона ===== */}
                <div className="w-full" style={{ aspectRatio: '1446 / 398' }}>
                    <div className="relative w-full h-[320px] md:h-[380px]">
                        {/* Лёгкое затемнение */}
                        <div className="overlay-20 absolute inset-0 bg-black/20" />

                        {/* Breadcrumb — сверху слева */}
                        <p className="absolute top-6 left-6 md:top-10 md:left-12 text-white text-sm z-10">
                            Главная / Поддержка /
                        </p>

                        {/* БОЛЬШОЙ ЗАГОЛОВОК */}
                        <h1
                            className="
                                absolute
                                left-6 md:left-12
                                bottom-20 md:bottom-24
                                text-white
                                text-3xl md:text-5xl lg:text-6xl
                                font-bold
                                uppercase
                                tracking-wide
                                z-10
                                px-4 py-2
                            "
                        >
                            Клиентский сервис
                        </h1>
                    </div>
                    <div className="relative z-20 -mt-16 bg-white rounded-t-3xl px-6 md:px-12 py-12 text-center">
                        <h2 className="text-2xl md:text-3xl font-semibold mb-2">
                            Статьи на самые популярные запросы
                        </h2>

                        <p className="text-gray-500 max-w-2xl mx-auto mb-10">
                            Карточки с полезной информацией и популярными запросами для Вашего удобства.
                            Кликайте на саму карточку и переходите в раздел.
                        </p>

                        {/* Сетка карточек — адаптивная */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {cards.map((card, index) => (
                                <div
                                    key={index}
                                    className="bg-[#F0F0F0] dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5 hover:shadow-xl transition-shadow duration-300 cursor-pointer"
                                >
                                    <h4 className="text-base md:text-lg font-bold mb-15 leading-snug">
                                        {card.title}
                                    </h4>
                                    <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mt-2">
                                        {card.desc}
                                    </p>
                                    {/* ИЗМЕНЕНО ТОЛЬКО ЭТО: div -> button, добавлен onClick */}
                                    <button
                                        onClick={() => openModal(card)}
                                        className="text-blue-400 mt-3 text-xs font-medium uppercase tracking-wide"
                                    >
                                        Подробнее →
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            

            {/* ===== МОДАЛЬНОЕ ОКНО (DaisyUI) ===== */}
            <dialog id="card_modal" className="modal modal-bottom sm:modal-middle">
                <div className="modal-box bg-white dark:bg-gray-800">
                    {selectedCard ? (
                        <>
                            <h3 className="font-bold text-2xl text-gray-900 dark:text-white mb-2">
                                {selectedCard.title}
                            </h3>
                            <p className="py-2 text-gray-700 dark:text-gray-200 text-base leading-relaxed">
                                {selectedCard.desc}
                            </p>
                            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                                Если у вас остались вопросы, обратитесь в наш консьерж-сервис.
                            </p>
                        </>
                    ) : (
                        <p className="text-gray-600 dark:text-gray-300">Загрузка...</p>
                    )}
                    <div className="modal-action">
                        <form method="dialog">
                            <button className="btn btn-primary">Закрыть</button>
                        </form>
                        
                        </div>
                        
                        </div>   
            </dialog>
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

export default DealerClientServiceWithHero;