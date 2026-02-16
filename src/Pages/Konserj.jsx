import React, { useState, useEffect, useRef } from 'react';
import { Search, Heart, ShoppingBag, User, Sun, Moon, Paperclip, Send, CheckCircle, X } from 'lucide-react';
import { Instagram, Twitter, Youtube, ChevronRight } from 'lucide-react';
import logo from '../assets/logo.png';
import bgimage from '../assets/bgimage.png';
import stuul from '../assets/stuul.png';
import logoo from '../assets/logoo.png';

// ---------------------------------------------------------------------------
// Dark-mode hook — persists to localStorage under the key "dealer-theme"
// ---------------------------------------------------------------------------
function useDarkMode() {
  const [dark, setDark] = useState(() => {
    try {
      const saved = localStorage.getItem('dealer-theme');
      if (saved !== null) return saved === 'dark';
    } catch {}
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add('dark');
      root.setAttribute('data-theme', 'dark');
    } else {
      root.classList.remove('dark');
      root.setAttribute('data-theme', 'light');
    }
    try {
      localStorage.setItem('dealer-theme', dark ? 'dark' : 'light');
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
function FooterCol({ title, links }) {
  return (
    <div className="dark-div">
      <h4 className="font-semibold mb-4 flex items-center gap-1 text-sm uppercase tracking-wider">
        {title}
        <ChevronRight size={14} className="opacity-40" />
      </h4>
      <ul className="space-y-2 text-sm">
        {links.map(link => (
          <li key={link}>
            <a
              href="#"
              className="opacity-60 hover:opacity-100 transition-opacity duration-200 hover:translate-x-0.5 inline-block"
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

  const navLinks = ['Одежда', 'Обувь', 'Аксессуары', 'Сумки', 'Спорт'];

  /* Input class helpers */
  const inputBase =
    'w-full rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 transition border';
  const inputNormal =
    'border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 dark:text-white dark:placeholder-gray-500 focus:ring-gray-400 dark:focus:ring-gray-500';
  const inputError =
    'border-red-400 bg-red-50 dark:bg-red-900/20 dark:text-white focus:ring-red-300';

  return (
    <div className={dark ? 'dark' : ''}>

      {/* ---- Inline keyframes + global dark mode div overrides ---- */}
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
        .dark .spinner-ring {
          border-color:rgba(0,0,0,.2);
          border-top-color:#111;
        }

        /* ================================================
           GLOBAL DARK MODE: every div gets black bg + white text
           ================================================ */
        .dark div {
          background-color: #000000 !important;
          color: #ffffff !important;
          transition: background-color 0.3s ease, color 0.3s ease;
        }

        /* Restore hero section — it has a bg image, keep overlay logic */
        .dark .hero-section,
        .dark .hero-section * {
          background-color: transparent !important;
          color: #ffffff !important;
        }
        .dark .hero-overlay {
          background-color: rgba(0,0,0,0.5) !important;
        }

        /* Navbar within hero stays transparent */
        .dark .hero-navbar {
          background-color: transparent !important;
        }

        /* Content section with bg image: keep image, overlay stays */
        .dark .content-section {
          background-color: #000000 !important;
        }
        .dark .content-overlay {
          background-color: rgba(0,0,0,0.85) !important;
        }

        /* Form card */
        .dark .form-card {
          background-color: #111111 !important;
          border-color: #333333 !important;
        }

        /* Inputs in dark mode */
        .dark input {
          background-color: #1a1a1a !important;
          color: #ffffff !important;
          border-color: #444444 !important;
        }
        .dark input::placeholder {
          color: #666666 !important;
        }
        .dark input:focus {
          outline: none;
          ring-color: #555555;
          border-color: #666666 !important;
        }

        /* File upload label */
        .dark .file-label {
          background-color: #1a1a1a !important;
          border-color: #444444 !important;
          color: #aaaaaa !important;
        }
        .dark .file-label:hover {
          background-color: #222222 !important;
        }

        /* File preview row */
        .dark .file-preview {
          background-color: #1a1a1a !important;
          border-color: #444444 !important;
        }

        /* Submit button — invert on dark: white bg, black text */
        .dark .submit-btn {
          background-color: #ffffff !important;
          color: #000000 !important;
        }
        .dark .submit-btn:hover {
          background-color: #dddddd !important;
        }

        /* Footer */
        .dark .site-footer {
          background-color: #000000 !important;
          border-color: #222222 !important;
        }
        .dark .footer-bottom {
          border-color: #222222 !important;
        }

        /* Social icon circles */
        .dark .social-icon {
          border-color: #333333 !important;
          color: #aaaaaa !important;
        }
        .dark .social-icon:hover {
          background-color: #222222 !important;
        }

        /* Logo invert in dark */
        .dark .footer-logo {
          filter: invert(1) !important;
        }

        /* Error text — keep red */
        .dark .error-text {
          color: #f87171 !important;
          background-color: transparent !important;
        }

        /* Error input bg */
        .dark .input-error {
          background-color: rgba(127,29,29,0.3) !important;
          border-color: #f87171 !important;
        }

        /* Links */
        .dark a {
          color: #ffffff !important;
        }
        .dark a:hover {
          color: #dddddd !important;
        }

        /* Paragraphs and headings inside divs — already covered by div rule,
           but explicitly ensure no overrides sneak in */
        .dark p, .dark h1, .dark h2, .dark h3, .dark h4, .dark h5, .dark h6, .dark span, .dark li {
          color: #ffffff !important;
          transition: color 0.3s ease;
        }

        /* Muted/secondary text */
        .dark .text-muted {
          color: #999999 !important;
        }

        /* Border separators */
        .dark .border-separator {
          border-color: #222222 !important;
        }

        /* Image previews: no color override needed, but remove bg */
        .dark img {
          background-color: transparent !important;
        }

        /* Icon buttons in hero (search, heart, etc.) */
        .dark .icon-btn {
          background-color: transparent !important;
          color: #ffffff !important;
        }

        /* Theme toggle button */
        .dark .theme-toggle {
          background-color: transparent !important;
          border-color: rgba(255,255,255,0.3) !important;
        }
        .dark .theme-toggle:hover {
          background-color: rgba(255,255,255,0.15) !important;
        }
      `}</style>

      <div className="bg-white dark:bg-black text-gray-900 dark:text-white min-h-screen transition-colors duration-300">

        {/* ==============================================================
            HERO + NAVBAR
        ============================================================== */}
        <section
          className="hero-section relative bg-cover bg-center text-white"
          style={{ backgroundImage: `url(${bgimage})` }}
        >
          <div className="hero-overlay absolute inset-0 bg-black/50" />

          <div className="relative z-10">

            {/* NAVBAR */}
            <header className="hero-navbar sticky top-0 border-b border-white/10 backdrop-blur-sm">
              <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-3 items-center h-16">

                  {/* LEFT */}
                  <nav className="hidden md:flex gap-6 text-sm font-medium">
                    {navLinks.map(link => (
                      <a key={link} href="#" className="hover:text-yellow-300 transition-colors">
                        {link}
                      </a>
                    ))}
                  </nav>

                  {/* CENTER */}
                  <div className="flex justify-center">
                    <img src={logo} alt="Dealer" className="h-6" />
                  </div>

                  {/* RIGHT */}
                  <div className="flex justify-end items-center gap-3">
                    <Search size={20} className="icon-btn hover:opacity-70 cursor-pointer transition" />
                    <Heart size={20} className="icon-btn hover:opacity-70 cursor-pointer transition" />
                    <ShoppingBag size={20} className="icon-btn hover:opacity-70 cursor-pointer transition" />
                    <User size={20} className="icon-btn hover:opacity-70 cursor-pointer transition" />

                    {/* Dark mode toggle */}
                    <button
                      onClick={() => setDark(d => !d)}
                      className="theme-toggle ml-1 w-8 h-8 rounded-full border border-white/30 flex items-center justify-center hover:bg-white/20 active:scale-90 transition-all duration-200"
                      title={dark ? 'Светлая тема' : 'Тёмная тема'}
                      aria-label="Переключить тему"
                    >
                      {dark
                        ? <Sun size={16} className="text-yellow-300" />
                        : <Moon size={16} className="text-white" />
                      }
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
          className="content-section relative w-full bg-cover bg-center pt-16 pb-24 rounded-t-[35px] -mt-5 overflow-hidden transition-colors duration-300 bg-gray-50 dark:bg-black"
          style={{ backgroundImage: `url(${stuul})` }}
        >
          {/* Dark overlay */}
          <div className="content-overlay absolute inset-0 dark:bg-black/85 pointer-events-none transition-colors duration-300" />

          <div className="relative max-w-[620px] mx-auto px-4 text-center">
            <h2 className="text-[26px] font-normal mb-5">
              Не нашли нужный товар?&nbsp;<br />
              <strong className="font-semibold">Найдём мы</strong>
            </h2>
            <p className="text-muted text-[15px] leading-[1.7] text-gray-600 dark:text-gray-400 mb-10">
              Оставьте заявку на любой желанный товар, если не нашли его в наших
              социальных сетях или на сайте. Наши менеджеры обработают Вашу заявку,
              свяжутся с Вами для уточнения деталей и возможности заказа.
              Доставка по всему миру.
            </p>

            {/* FORM CARD */}
            <div className="form-card bg-white dark:bg-black rounded-t-[20px] p-6 shadow-xl border border-gray-100 dark:border-gray-800 transition-colors duration-300">
              <h3 className="text-lg font-medium mb-4 text-left">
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
                    className={`${inputBase} ${errors.item ? `input-error ${inputError}` : inputNormal}`}
                  />
                  {errors.item && (
                    <p className="error-text text-red-500 dark:text-red-400 text-xs mt-1 ml-1">{errors.item}</p>
                  )}
                </div>

                {/* Platform */}
                <input
                  name="platform"
                  value={form.platform}
                  onChange={handleChange}
                  type="text"
                  placeholder="Площадка, на которой в последний раз видели модель"
                  className={`${inputBase} ${inputNormal}`}
                />

                {/* Phone */}
                <div className="text-left">
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    type="tel"
                    placeholder="+7 (999) 999-99-99 *"
                    className={`${inputBase} ${errors.phone ? `input-error ${inputError}` : inputNormal}`}
                  />
                  {errors.phone && (
                    <p className="error-text text-red-500 dark:text-red-400 text-xs mt-1 ml-1">{errors.phone}</p>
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
                      className="file-label flex items-center justify-center gap-2 border border-dashed border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2 cursor-pointer text-sm text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-900 transition"
                    >
                      <Paperclip size={15} />
                      загрузить фото модели
                    </label>
                  ) : (
                    <div className="file-preview flex items-center justify-between bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-2">
                      <div className="flex items-center gap-2 text-sm min-w-0">
                        {form.photoBase64 && (
                          <img
                            src={form.photoBase64}
                            alt="preview"
                            className="w-8 h-8 object-cover rounded border border-gray-200 dark:border-gray-600 flex-shrink-0"
                          />
                        )}
                        <span className="truncate">{form.photoName}</span>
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
                  className="submit-btn flex items-center justify-center gap-2 bg-black dark:bg-white text-white dark:text-black rounded-lg px-6 py-3 mt-2 text-sm font-medium hover:bg-gray-800 dark:hover:bg-gray-200 active:scale-[.98] transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {submitting ? (
                    <><span className="spinner-ring" />Отправка...</>
                  ) : (
                    <><Send size={15} />Отправить запрос</>
                  )}
                </button>

              </div>

              <p className="text-muted text-[12px] text-gray-500 dark:text-gray-500 mt-4 text-left leading-relaxed">
                Нажимая на кнопку, вы соглашаетесь и принимаете наши{' '}
                <a href="#" className="underline hover:text-gray-700 dark:hover:text-gray-300 transition">
                  Условия обработки персональных данных
                </a>{' '}
                и нашу{' '}
                <a href="#" className="underline hover:text-gray-700 dark:hover:text-gray-300 transition">
                  Политику конфиденциальности
                </a>.
              </p>
            </div>
          </div>
        </div>

        {/* ==============================================================
            FOOTER
        ============================================================== */}
        <footer className="site-footer bg-gray-100 dark:bg-black border-t border-gray-200 dark:border-gray-900 pt-12 pb-8 transition-colors duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

              {/* Brand */}
              <div>
                <img src={logoo} alt="Logo" className="footer-logo h-8 dark:invert" />
                <p className="text-muted text-sm text-gray-500 dark:text-gray-400 leading-relaxed mt-3">
                  История бренда, созданная Канье Уэстом и Вирджилом Абло.
                  Культовые силуэты, минимализм и влияние на уличную моду.
                </p>
                <div className="flex gap-3 mt-5">
                  {[Instagram, Twitter, Youtube].map((Icon, i) => (
                    <a
                      key={i}
                      href="#"
                      className="social-icon w-8 h-8 rounded-full border border-gray-300 dark:border-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-900 transition"
                    >
                      <Icon size={15} />
                    </a>
                  ))}
                </div>
              </div>

              <FooterCol title="Каталог" links={['Одежда','Обувь','Аксессуары','Сувениры','Товары для стола','Рис-ленд','Custom']} />
              <FooterCol title="Меню" links={['О нас','Продать свою одежду','Конкурсы','Консьерж-сервис']} />
              <FooterCol title="Поддержка" links={['Доставка','Отзывы','Частые вопросы','Комментарий к сервису','Отправить заказ']} />

            </div>

            <div className="footer-bottom mt-12 pt-6 border-t border-gray-200 dark:border-gray-900 flex flex-col sm:flex-row justify-between items-center text-xs text-gray-400 dark:text-gray-600 border-separator">
              <p>© 2026 YEEZY ARCHIVE. Все права защищены.</p>
              <div className="flex gap-6 mt-3 sm:mt-0">
                <a href="#" className="hover:text-gray-700 dark:hover:text-gray-300 transition">
                  Политика конфиденциальности
                </a>
                <a href="#" className="hover:text-gray-700 dark:hover:text-gray-300 transition">
                  Условия использования
                </a>
              </div>
            </div>
          </div>
        </footer>

      </div>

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