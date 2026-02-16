import React, { useState, useEffect, useRef } from 'react';
import { Search, Heart, ShoppingBag, User, Sun, Moon, Paperclip, Send, CheckCircle, X } from 'lucide-react';
import { Instagram, Twitter, Youtube, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';
import bgimage from '../assets/bgimage.png';
import stuul from '../assets/stuul.png';
import logoo from '../assets/logoo.png';

// ---------------------------------------------------------------------------
// Dark-mode hook — persists to localStorage under the key "darkMode"
// ---------------------------------------------------------------------------
function useDarkMode() {
  const [dark, setDark] = useState(() => {
    try {
      const saved = localStorage.getItem('darkMode');
      if (saved !== null) return saved === 'true';
    } catch {}
    return false;
  });

  useEffect(() => {
    try {
      localStorage.setItem('darkMode', dark);
    } catch {}
  }, [dark]);

  return [dark, setDark];
}

// ---------------------------------------------------------------------------
// Toast notification
// ---------------------------------------------------------------------------
function Toast({ message, type, onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 4000);
    return () => clearTimeout(t);
  }, [onClose]);

  const bg = type === 'success' ? '#059669' : '#dc2626';

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        padding: '12px 20px',
        borderRadius: '12px',
        background: bg,
        color: '#fff',
        fontSize: '14px',
        fontWeight: 500,
        boxShadow: '0 8px 30px rgba(0,0,0,0.2)',
        animation: 'toastIn .3s ease',
      }}
    >
      {type === 'success' ? <CheckCircle size={18} /> : <X size={18} />}
      {message}
      <button
        onClick={onClose}
        style={{ marginLeft: '8px', opacity: 0.7, background: 'none', border: 'none', cursor: 'pointer', color: '#fff', display: 'flex' }}
      >
        <X size={14} />
      </button>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Footer column helper
// ---------------------------------------------------------------------------
function FooterCol({ title, links, darkMode }) {
  return (
    <div>
      <h4 className={`font-semibold mb-4 flex items-center gap-1 text-sm uppercase tracking-wider ${
        darkMode ? 'text-white' : 'text-black'
      }`}>
        {title}
        <ChevronRight size={14} className="opacity-40" />
      </h4>
      <ul className="space-y-2 text-sm">
        {links.map(link => (
          <li key={link}>
           <a 
              href="#"
              className={`transition-opacity duration-200 hover:translate-x-0.5 inline-block ${
                darkMode ? 'text-gray-400 hover:text-gray-200' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {link}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Main component
// ---------------------------------------------------------------------------
const Konserj = () => {
  const [dark, setDark] = useDarkMode();
  const [toast, setToast] = useState(null);
  const fileInputRef = useRef(null);

  const [form, setForm] = useState({
    item: '',
    platform: '',
    phone: '',
    photoName: '',
    photoBase64: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const showToast = (message, type = 'success') => setToast({ message, type });

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    if (errors[e.target.name]) {
      setErrors(prev => ({ ...prev, [e.target.name]: '' }));
    }
  };

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const allowed = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
    if (!allowed.includes(file.type)) {
      showToast('Разрешены только изображения (JPG, PNG, WEBP, GIF)', 'error');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      showToast('Файл слишком большой. Максимум 5 МБ', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setForm(prev => ({ ...prev, photoName: file.name, photoBase64: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const removePhoto = () => {
    setForm(prev => ({ ...prev, photoName: '', photoBase64: '' }));
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const validate = () => {
    const errs = {};
    if (!form.item.trim()) errs.item = 'Введите название товара';
    const phoneRegex = /^[\d\s\+\-\(\)]{7,20}$/;
    if (!form.phone.trim()) {
      errs.phone = 'Введите номер телефона';
    } else if (!phoneRegex.test(form.phone.trim())) {
      errs.phone = 'Некорректный номер телефона';
    }
    return errs;
  };

  const handleSubmit = () => {
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      showToast('Пожалуйста, заполните обязательные поля', 'error');
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      try {
        const existing = JSON.parse(localStorage.getItem('konserj-requests') || '[]');
        existing.push({
          id: Date.now(),
          createdAt: new Date().toISOString(),
          item: form.item.trim(),
          platform: form.platform.trim(),
          phone: form.phone.trim(),
          photoName: form.photoName,
        });
        localStorage.setItem('konserj-requests', JSON.stringify(existing));
        setForm({ item: '', platform: '', phone: '', photoName: '', photoBase64: '' });
        if (fileInputRef.current) fileInputRef.current.value = '';
        setErrors({});
        showToast('Запрос успешно отправлен! Мы свяжемся с вами.', 'success');
      } catch {
        showToast('Ошибка при сохранении. Попробуйте снова.', 'error');
      } finally {
        setSubmitting(false);
      }
    }, 800);
  };


  return (
    <div className={`min-h-screen transition-colors duration-300 ${dark ? 'bg-gray-900' : 'bg-white'}`}>

      <style>{`
        @keyframes toastIn { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
        @keyframes spinnerAnim { to{transform:rotate(360deg)} }
        .spinner-ring {
          width:18px; height:18px;
          border:2px solid rgba(255,255,255,.3);
          border-top-color:#fff;
          border-radius:50%;
          animation:spinnerAnim .7s linear infinite;
          display:inline-block;
        }
      `}</style>

      {/* ==============================================================
          HERO + NAVBAR
      ============================================================== */}
      <section
        className="relative bg-cover bg-center text-white"
        style={{ backgroundImage: `url(${bgimage})` }}
      >
        <div className="absolute inset-0 bg-black/50" />

        <div className="relative z-10">

          {/* NAVBAR */}
          <header className="sticky top-0 border-b border-white/10 backdrop-blur-sm">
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
                <div className="text-xl md:text-2xl font-bold tracking-wider flex-1 text-center">DEALER</div>
                </div>

                {/* RIGHT */}
                <div className="flex justify-end items-center gap-3">
                  <Search size={20} className="hover:opacity-70 cursor-pointer transition" />
                  <Heart size={20} className="hover:opacity-70 cursor-pointer transition" />
                  <Link to="/cart">
                    <ShoppingBag size={20} className="hover:opacity-70 cursor-pointer transition" />
                  </Link>
                  <User size={20} className="hover:opacity-70 cursor-pointer transition" />

                  {/* Dark mode toggle */}
                  <button
                    onClick={() => setDark(d => !d)}
                    className="ml-1 w-8 h-8 rounded-full border border-white/30 flex items-center justify-center hover:bg-white/20 active:scale-90 transition-all duration-200"
                    title={dark ? 'Светлая тема' : 'Тёмная тема'}
                  >
                    {dark ? <Sun size={16} className="text-yellow-300" /> : <Moon size={16} />}
                  </button>
                </div>

              </div>
            </div>
          </header>

          {/* HERO */}
          <div className="max-w-7xl mx-auto px-6 py-24">
            <div className="text-xs uppercase tracking-widest text-white/70 mb-4">
              Главная&nbsp;/&nbsp;Каталог
            </div>
            <h1 className="text-[64px] md:text-[80px] font-light leading-none lowercase">
              консьерж-сервис
            </h1>
          </div>

        </div>
      </section>

      {/* ==============================================================
          CONTENT SECTION
      ============================================================== */}
      <div
        className={`relative w-full bg-cover bg-center pt-16 pb-24 rounded-t-[35px] -mt-5 overflow-hidden transition-colors duration-300 ${
          dark ? 'bg-gray-900' : 'bg-gray-50'
        }`}
        style={{ backgroundImage: `url(${stuul})` }}
      >
        {/* Dark overlay */}
        <div className={`absolute inset-0 pointer-events-none transition-colors duration-300 ${
          dark ? 'bg-black/85' : 'bg-white/30'
        }`} />

        <div className="relative max-w-[620px] mx-auto px-4 text-center">
          <h2 className={`text-[26px] font-normal mb-5 ${dark ? 'text-white' : 'text-black'}`}>
            Не нашли нужный товар?&nbsp;<br />
            <strong className="font-semibold">Найдём мы</strong>
          </h2>
          <p className={`text-[15px] leading-[1.7] mb-10 ${
            dark ? 'text-gray-300' : 'text-gray-600'
          }`}>
            Оставьте заявку на любой желанный товар, если не нашли его в наших
            социальных сетях или на сайте. Наши менеджеры обработают Вашу заявку,
            свяжутся с Вами для уточнения деталей и возможности заказа.
            Доставка по всему миру.
          </p>

          {/* FORM CARD */}
          <div className={`rounded-t-[20px] p-6 shadow-xl border transition-colors duration-300 ${
            dark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'
          }`}>
            <h3 className={`text-lg font-medium mb-4 text-left ${dark ? 'text-white' : 'text-black'}`}>
              Заполните форму
            </h3>

            <div className="flex flex-col gap-4">

              {/* Item */}
              <div className="text-left">
                <input
                  name="item"
                  value={form.item}
                  onChange={handleChange}
                  type="text"
                  placeholder="Например: сумка Jacquemus Le Bambino *"
                  className={`w-full rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 transition border ${
                    errors.item
                      ? 'border-red-400 bg-red-50 focus:ring-red-300'
                      : dark
                        ? 'border-gray-600 bg-gray-700 text-white placeholder-gray-400 focus:ring-gray-500'
                        : 'border-gray-200 bg-gray-50 focus:ring-gray-400'
                  }`}
                />
                {errors.item && (
                  <p className="text-red-500 text-xs mt-1 ml-1">{errors.item}</p>
                )}
              </div>

              {/* Platform */}
              <input
                name="platform"
                value={form.platform}
                onChange={handleChange}
                type="text"
                placeholder="Площадка, на которой в последний раз видели модель"
                className={`w-full rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 transition border ${
                  dark
                    ? 'border-gray-600 bg-gray-700 text-white placeholder-gray-400 focus:ring-gray-500'
                    : 'border-gray-200 bg-gray-50 focus:ring-gray-400'
                }`}
              />

              {/* Phone */}
              <div className="text-left">
                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  type="tel"
                  placeholder="+7 (999) 999-99-99 *"
                  className={`w-full rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 transition border ${
                    errors.phone
                      ? 'border-red-400 bg-red-50 focus:ring-red-300'
                      : dark
                        ? 'border-gray-600 bg-gray-700 text-white placeholder-gray-400 focus:ring-gray-500'
                        : 'border-gray-200 bg-gray-50 focus:ring-gray-400'
                  }`}
                />
                {errors.phone && (
                  <p className="text-red-500 text-xs mt-1 ml-1">{errors.phone}</p>
                )}
              </div>

              {/* File */}
              <div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFile}
                  className="hidden"
                  id="photo-upload"
                />
                {!form.photoName ? (
                  <label
                    htmlFor="photo-upload"
                    className={`flex items-center justify-center gap-2 border border-dashed rounded-lg px-4 py-2 cursor-pointer text-sm transition ${
                      dark
                        ? 'border-gray-600 text-gray-400 hover:bg-gray-700'
                        : 'border-gray-300 text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <Paperclip size={15} />
                    загрузить фото модели
                  </label>
                ) : (
                  <div className={`flex items-center justify-between border rounded-lg px-4 py-2 ${
                    dark ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'
                  }`}>
                    <div className="flex items-center gap-2 text-sm min-w-0">
                      {form.photoBase64 && (
                        <img
                          src={form.photoBase64}
                          alt="preview"
                          className={`w-8 h-8 object-cover rounded border ${
                            dark ? 'border-gray-600' : 'border-gray-200'
                          }`}
                        />
                      )}
                      <span className={`truncate ${dark ? 'text-white' : 'text-black'}`}>
                        {form.photoName}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={removePhoto}
                      className="ml-3 flex-shrink-0 text-gray-400 hover:text-red-500 transition"
                      title="Удалить фото"
                    >
                      <X size={15} />
                    </button>
                  </div>
                )}
              </div>

              {/* Submit */}
              <button
                type="button"
                onClick={handleSubmit}
                disabled={submitting}
                className={`flex items-center justify-center gap-2 rounded-lg px-6 py-3 mt-2 text-sm font-medium active:scale-[.98] transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed ${
                  dark
                    ? 'bg-white text-black hover:bg-gray-200'
                    : 'bg-black text-white hover:bg-gray-800'
                }`}
              >
                {submitting ? (
                  <><span className="spinner-ring" />Отправка...</>
                ) : (
                  <><Send size={15} />Отправить запрос</>
                )}
              </button>

            </div>

            <p className={`text-[12px] mt-4 text-left leading-relaxed ${
              dark ? 'text-gray-400' : 'text-gray-500'
            }`}>
              Нажимая на кнопку, вы соглашаетесь и принимаете наши{' '}
              <a href="#" className={`underline transition ${
                dark ? 'hover:text-gray-200' : 'hover:text-gray-700'
              }`}>
                Условия обработки персональных данных
              </a>{' '}
              и нашу{' '}
              <a href="#" className={`underline transition ${
                dark ? 'hover:text-gray-200' : 'hover:text-gray-700'
              }`}>
                Политику конфиденциальности
              </a>.
            </p>
          </div>
        </div>
      </div>

      {/* ==============================================================
          FOOTER
      ============================================================== */}
      <footer className={`border-t pt-12 pb-8 transition-colors duration-300 ${
        dark ? 'bg-gray-900 border-gray-800' : 'bg-gray-100 border-gray-200'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

            {/* Brand */}
            <div>
              <img 
                src={logoo} 
                alt="Logo" 
                className={`h-8 ${dark ? 'invert' : ''}`} 
              />
              <p className={`text-sm leading-relaxed mt-3 ${
                dark ? 'text-gray-400' : 'text-gray-500'
              }`}>
                История бренда, созданная Канье Уэстом и Вирджилом Абло.
                Культовые силуэты, минимализм и влияние на уличную моду.
              </p>
              <div className="flex gap-3 mt-5">
                {[Instagram, Twitter, Youtube].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className={`w-8 h-8 rounded-full border flex items-center justify-center transition ${
                      dark
                        ? 'border-gray-700 text-gray-400 hover:bg-gray-800'
                        : 'border-gray-300 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    <Icon size={15} />
                  </a>
                ))}
              </div>
            </div>

            <FooterCol title="Каталог" links={['Одежда','Обувь','Аксессуары','Сувениры','Товары для стола','Рис-ленд','Custom']} darkMode={dark} />
            <FooterCol title="Меню" links={['О нас','Продать свою одежду','Конкурсы','Консьерж-сервис']} darkMode={dark} />
            <FooterCol title="Поддержка" links={['Доставка','Отзывы','Частые вопросы','Комментарий к сервису','Отправить заказ']} darkMode={dark} />

          </div>

          <div className={`mt-12 pt-6 border-t flex flex-col sm:flex-row justify-between items-center text-xs ${
            dark ? 'border-gray-800 text-gray-500' : 'border-gray-200 text-gray-400'
          }`}>
            <p>© 2026 YEEZY ARCHIVE. Все права защищены.</p>
            <div className="flex gap-6 mt-3 sm:mt-0">
              <a href="#" className={`transition ${
                dark ? 'hover:text-gray-300' : 'hover:text-gray-700'
              }`}>
                Политика конфиденциальности
              </a>
              <a href="#" className={`transition ${
                dark ? 'hover:text-gray-300' : 'hover:text-gray-700'
              }`}>
                Условия использования
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Toast */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

    </div>
  );
};

export default Konserj;