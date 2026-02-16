import React from 'react';
import { ShoppingBag, Search } from 'lucide-react';
import logoo from '../assets/logoo.png';
import { Instagram, Twitter, Youtube, ChevronRight } from 'lucide-react';
import logo from '../assets/logo.png';  
import diler from '../assets/DEALER.png';
import imgg from '../assets/imgg.png';
import bg from '../assets/bg.png';


export default function DealerPage() {
  return (
    <div className="min-h-screen bg-white">

      {/* ══════════ NAVBAR ══════════ */}
      <nav className="bg-black sticky top-0 z-50 flex items-center justify-between px-10 h-20">
        <div className="flex items-center gap-7">
        <nav className="hidden md:flex gap-6 text-amber-50 font-medium">
                                <a href="#" className="hover:text-primary transition">Одежда</a>
                                <a href="#" className="hover:text-primary transition">Обувь</a>
                                <a href="#" className="hover:text-primary transition">Аксессуары</a>
                                <a href="#" className="hover:text-primary transition">Сумки</a>
                                <a href="#" className="hover:text-primary transition">Товары для спорта</a>
                            </nav>
        </div>

        <div className="absolute left-1/2 -translate-x-1/2">
         <img src={logo} alt="" />
        </div>

        <div className="flex items-center gap-4">
          <ShoppingBag size={30} color="white" strokeWidth={1.6} className="cursor-pointer" />
          <Search size={30} color="white" strokeWidth={1.6} className="cursor-pointer" />
        </div>
      </nav>

      {/* ══════════ HERO ══════════ */}
      <section className="bg-black rounded-b-3xl overflow-hidden h-80 items-center p-30 flex justify-center">
       <img src={diler} alt="" />
      </section>

      {/* ══════════ ИСТОРИЯ ══════════ */}
      <section className="py-14 px-10">
        <div className="max-w-4xl mx-auto flex gap-12 items-start">

          {/* Painting */}
          <div className="flex-shrink-0 rounded overflow-hidden" style={{ width: 320, height: 420 }}>
            <img
              src={imgg}
              alt="Ivan Tsarevich"
              className="w-full h-full object-cover"
              onError={e => { e.target.src = 'https://placehold.co/400x420/2a3a2a/eee?text=Painting'; }}
            />
          </div>

          {/* Text */}
          <div className="flex-1 pt-1">
            <h2 className="text-2xl font-bold text-gray-900 mb-5">История</h2>
            <p className="text-sm leading-7 text-gray-700 mb-4">
              Однажды неравнодушные волшебники не могли свыкнуться с мыслью о том, что в три-далёком царстве
              жители три-далёкого государства не могут материализовать свои желания и живут лишь одной
              мыслью: "Где мне найти такую же сумку Jaquemuse!?, как у Василисы Премудрой" или Travis Scott x
              Wmns Air Jordan 1 Retro Low OG 'Olive', как у Ильи Муромца.
            </p>
            <p className="text-sm leading-7 text-gray-700">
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
      <section className="relative bg-neutral-900 overflow-hidden px-10 py-16">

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
            <p className="text-sm leading-7 text-gray-300 mb-8">
              DEALER — платформа, позволяющая материализовать любую Вашу мечту из сферы лимитированного
              ассортимента. Мы были нацелены на создание магазина, который будет Вашей волшебной
              палочкой-выручалочкой при заказе одежды, обуви, аксессуаров, техники, сумок и еще много-много
              чего. Наша цель — чтобы каждая Ваша покупка ассоциировалась с Dealer
            </p>

            <div className="border-t border-white/10 mb-6" />

            <h3 className="text-sm font-bold text-white mb-3 leading-snug">
              Принципиальная аутентичность<br />всего ассортимента
            </h3>
            <p className="text-sm leading-7 text-gray-400">
              Мы сотрудничаем с ведущими аукционами и площадками, которые являются гарантом оригинальности
            </p>
          </div>

          {/* Right */}
          <div className="pt-1">
            <h3 className="text-sm font-bold text-white mb-4">Команда</h3>
            <p className="text-sm leading-7 text-gray-300">
              Наши менеджеры — компетентные специалисты которые всегда проконсультируют Вас насчет любого
              вопроса. PR-менеджеры трудятся над созданием контента, чтобы Вам было интересно нас смотреть в
              социальных сетях, sales-менеджеры обрабатывают Ваши заявки, помогают подобрать подходящий
              размер, а отдел логистики работает над тем, чтобы Ваш заказ добрался до нашего офиса в
              обговоренные с Вами сроки.
            </p>
          </div>
        </div>
      </section>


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
}