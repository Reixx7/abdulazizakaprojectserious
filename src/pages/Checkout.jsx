import { Moon, Search, ShoppingCart, Sun } from 'lucide-react'
import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Checkout() {
  const navigate = useNavigate()
  const [cartItems, setCartItems] = useState([])
  const [darkMode, setDarkMode] = useState(false)
  const [loading, setLoading] = useState(false)

  // Данные формы
  const [formData, setFormData] = useState({
    email: '',
    name: '',
    surname: '',
    phone: '',
    city: 'Челябинск',
    deliveryMethod: 'courier',
    street: '',
    house: '',
    apartment: '',
    paymentMethod: 'card',
    comment: ''
  })

  // Загружаем корзину и dark mode
  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem('cart')) || []
    const savedMode = localStorage.getItem('darkMode') === 'true'
    setCartItems(savedCart)
    setDarkMode(savedMode)

    // Если корзина пуста, редирект
    if (savedCart.length === 0) {
      navigate('/cart')
    }
  }, [navigate])

  // Переключение dark mode
  const toggleDarkMode = () => {
    const newMode = !darkMode
    setDarkMode(newMode)
    localStorage.setItem('darkMode', newMode)
  }

  // Обработка изменений в форме
  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  // Подсчет сумм
  const totalPrice = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const deliveryPrice = formData.deliveryMethod === 'courier' ? 800 : 0
  const finalPrice = totalPrice + deliveryPrice

  // Отправка заказа в Telegram
  const sendToTelegram = async () => {
    // Формируем список товаров
    const productsList = cartItems.map((item, index) => 
      `${index + 1}. ${item.name}
   Бренд: ${item.brand}
   Размер: ${item.size || 'Не указан'}
   Цена: ${item.price.toLocaleString()} ₽
   Количество: ${item.quantity} шт.
   Сумма: ${(item.price * item.quantity).toLocaleString()} ₽`
    ).join('\n\n')

    // Формируем полное сообщение
    const message = `
🛍 НОВЫЙ ЗАКАЗ!

📦 ТОВАРЫ:
${productsList}

👤 ДАННЫЕ ПОКУПАТЕЛЯ:
Имя: ${formData.name}
Фамилия: ${formData.surname}
Email: ${formData.email}
Телефон: ${formData.phone}

🚚 ДОСТАВКА:
Город: ${formData.city}
Способ: ${formData.deliveryMethod === 'courier' ? 'Курьер — 800 руб' : formData.deliveryMethod === 'pickup' ? 'Самовывоз с магазина' : 'Пункт выдачи'}
${formData.deliveryMethod === 'courier' ? `Адрес: ул. ${formData.street}, дом ${formData.house}, кв. ${formData.apartment}` : ''}

💳 ОПЛАТА:
Способ: ${formData.paymentMethod === 'card' ? 'Банковской картой' : 'При получении картой или наличными'}

💬 КОММЕНТАРИЙ:
${formData.comment || 'Нет комментариев'}

💰 ИТОГО:
Товары: ${totalPrice.toLocaleString()} ₽
Доставка: ${deliveryPrice.toLocaleString()} ₽
ВСЕГО: ${finalPrice.toLocaleString()} ₽
    `

    const TELEGRAM_BOT_TOKEN = '8393784537:AAE0aFZ8LOI6_nvPcF5uCRvc8nGerVpQjMI'
    const TELEGRAM_CHAT_ID = '2106527740'
    const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          chat_id: TELEGRAM_CHAT_ID,
          text: message,
          parse_mode: 'HTML'
        })
      })

      if (response.ok) {
        return true
      } else {
        console.error('Ошибка отправки в Telegram')
        return false
      }
    } catch (error) {
      console.error('Ошибка:', error)
      return false
    }
  }

  // Обработка отправки формы
  const handleSubmit = async (e) => {
    e.preventDefault()
    
    // Валидация
    if (!formData.email || !formData.name || !formData.surname || !formData.phone) {
      alert('Пожалуйста, заполните все обязательные поля')
      return
    }

    if (formData.deliveryMethod === 'courier' && (!formData.street || !formData.house)) {
      alert('Пожалуйста, укажите адрес доставки')
      return
    }

    setLoading(true)

    // Отправляем в Telegram
    const success = await sendToTelegram()

    setLoading(false)

    if (success) {
      // Очищаем корзину
      localStorage.setItem('cart', JSON.stringify([]))
      
      // Показываем успех
      alert('✅ Заказ успешно оформлен! Мы свяжемся с вами в ближайшее время.')
      
      // Редирект на главную
      navigate('/')
    } else {
      alert('❌ Произошла ошибка. Попробуйте еще раз или свяжитесь с нами по телефону.')
    }
  }

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'} transition-colors duration-300`}>
      {/* Header */}
      <header className={`${darkMode ? 'text-white' : 'text-black'}   border-b relative top-0 z-50 transition-colors`}>
       <div className=" absolute  container z-55 mx-auto  px-8 py-3 flex items-center gap-30">
                 <nav className="hidden md:flex items-center ml-90 space-x-6 text-sm ">
                  <Link to="/"><a className="hover:text-gray-300 transition">ГЛАВНАЯ</a></Link>
                             <Link to="/productsmain"><a className="hover:text-gray-300 transition">ОБУВЬ</a></Link>
                             <Link to="/about"><a className="hover:text-gray-300 transition">О НАС</a></Link>
                             
                               <Link to="/journal"><a className="hover:text-gray-300 transition">ЖУРНАЛ</a></Link>
                                <Link to="/clientsask"><a className="hover:text-gray-300 transition">ВОПРОСЫ</a></Link>
                 </nav>
                 
                 <div className="text-xl md:text-2xl font-bold tracking-wider flex-1 text-center">DEALER</div>
                 
                 <div className="flex items-center space-x-4 md:space-x-5 flex-1 justify-end">
                 
                   
                   {/* Dark Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              className={`p-2 rounded-lg transition ${
                darkMode 
                  ? 'bg-gray-700 text-yellow-400 hover:bg-gray-600' 
                  : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
              }`}
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
                 
                 </div>
               </div>
      </header>
<br /><br />
      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Link to="/cart" className={`inline-flex items-center gap-2 mb-6 ${
          darkMode ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-700'
        }`}>
          ← Назад
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Форма */}
          <form onSubmit={handleSubmit} className="lg:col-span-2 space-y-6">
            <h1 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-black'}`}>
              Оформление заказа
            </h1>

            {/* Контактные данные */}
            <div className={`rounded-xl p-6 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
              <div className="space-y-4">
                <div>
                  <label className={`block text-sm mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    E-mail *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className={`w-full px-4 py-3 rounded-lg border ${
                      darkMode 
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                        : 'bg-white border-gray-300 text-black'
                    } focus:outline-none focus:border-blue-500`}
                    placeholder="example@mail.com"
                  />
                  <p className={`text-xs mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Чеку получать в новости и узнавать о специальных предложениях
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={`block text-sm mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      Имя *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className={`w-full px-4 py-3 rounded-lg border ${
                        darkMode 
                          ? 'bg-gray-700 border-gray-600 text-white' 
                          : 'bg-white border-gray-300 text-black'
                      } focus:outline-none focus:border-blue-500`}
                    />
                  </div>
                  <div>
                    <label className={`block text-sm mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      Фамилия *
                    </label>
                    <input
                      type="text"
                      name="surname"
                      value={formData.surname}
                      onChange={handleChange}
                      required
                      className={`w-full px-4 py-3 rounded-lg border ${
                        darkMode 
                          ? 'bg-gray-700 border-gray-600 text-white' 
                          : 'bg-white border-gray-300 text-black'
                      } focus:outline-none focus:border-blue-500`}
                    />
                  </div>
                </div>

                <div>
                  <label className={`block text-sm mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Телефон *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="+7 (999) 999-99-99"
                    className={`w-full px-4 py-3 rounded-lg border ${
                      darkMode 
                        ? 'bg-gray-700 border-gray-600 text-white' 
                        : 'bg-white border-gray-300 text-black'
                    } focus:outline-none focus:border-blue-500`}
                  />
                </div>
              </div>
            </div>

            {/* Доставка */}
            <div className={`rounded-xl p-6 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
              <h2 className={`text-xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-black'}`}>
                Доставка
              </h2>

              <div className="space-y-4">
                <div>
                  <label className={`block text-sm mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Населенный пункт
                  </label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-lg border ${
                      darkMode 
                        ? 'bg-gray-700 border-gray-600 text-white' 
                        : 'bg-white border-gray-300 text-black'
                    } focus:outline-none focus:border-blue-500`}
                  />
                </div>

                <div>
                  <label className={`block text-sm mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Способ доставки
                  </label>
                  <div className="space-y-2">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="radio"
                        name="deliveryMethod"
                        value="courier"
                        checked={formData.deliveryMethod === 'courier'}
                        onChange={handleChange}
                        className="w-4 h-4"
                      />
                      <span className={darkMode ? 'text-white' : 'text-black'}>
                        Курьер — 800 руб
                      </span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="radio"
                        name="deliveryMethod"
                        value="pickup"
                        checked={formData.deliveryMethod === 'pickup'}
                        onChange={handleChange}
                        className="w-4 h-4"
                      />
                      <span className={darkMode ? 'text-white' : 'text-black'}>
                        Самовывоз с магазина
                      </span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="radio"
                        name="deliveryMethod"
                        value="point"
                        checked={formData.deliveryMethod === 'point'}
                        onChange={handleChange}
                        className="w-4 h-4"
                      />
                      <span className={darkMode ? 'text-white' : 'text-black'}>
                        Пункт выдачи
                      </span>
                    </label>
                  </div>
                </div>

                {formData.deliveryMethod === 'courier' && (
                  <>
                    <div>
                      <label className={`block text-sm mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                        Улица *
                      </label>
                      <input
                        type="text"
                        name="street"
                        value={formData.street}
                        onChange={handleChange}
                        required
                        className={`w-full px-4 py-3 rounded-lg border ${
                          darkMode 
                            ? 'bg-gray-700 border-gray-600 text-white' 
                            : 'bg-white border-gray-300 text-black'
                        } focus:outline-none focus:border-blue-500`}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className={`block text-sm mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                          Дом *
                        </label>
                        <input
                          type="text"
                          name="house"
                          value={formData.house}
                          onChange={handleChange}
                          required
                          className={`w-full px-4 py-3 rounded-lg border ${
                            darkMode 
                              ? 'bg-gray-700 border-gray-600 text-white' 
                              : 'bg-white border-gray-300 text-black'
                          } focus:outline-none focus:border-blue-500`}
                        />
                      </div>
                      <div>
                        <label className={`block text-sm mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                          Квартира/Офис
                        </label>
                        <input
                          type="text"
                          name="apartment"
                          value={formData.apartment}
                          onChange={handleChange}
                          className={`w-full px-4 py-3 rounded-lg border ${
                            darkMode 
                              ? 'bg-gray-700 border-gray-600 text-white' 
                              : 'bg-white border-gray-300 text-black'
                          } focus:outline-none focus:border-blue-500`}
                        />
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Оплата */}
            <div className={`rounded-xl p-6 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
              <h2 className={`text-xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-black'}`}>
                Способ оплаты
              </h2>

              <div className="space-y-2">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="card"
                    checked={formData.paymentMethod === 'card'}
                    onChange={handleChange}
                    className="w-4 h-4"
                  />
                  <span className={darkMode ? 'text-white' : 'text-black'}>
                    Банковской картой
                  </span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cash"
                    checked={formData.paymentMethod === 'cash'}
                    onChange={handleChange}
                    className="w-4 h-4"
                  />
                  <span className={darkMode ? 'text-white' : 'text-black'}>
                    При получении картой или наличными
                  </span>
                </label>
              </div>
            </div>

            {/* Комментарий */}
            <div className={`rounded-xl p-6 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
              <label className={`block text-sm mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Комментарий для курьера
              </label>
              <textarea
                name="comment"
                value={formData.comment}
                onChange={handleChange}
                rows="4"
                className={`w-full px-4 py-3 rounded-lg border ${
                  darkMode 
                    ? 'bg-gray-700 border-gray-600 text-white' 
                    : 'bg-white border-gray-300 text-black'
                } focus:outline-none focus:border-blue-500`}
                placeholder="Дополнительная информация для доставки..."
              />
            </div>
          </form>

          {/* Сводка заказа */}
          <div className="lg:col-span-1">
            <div className={`rounded-xl p-6 sticky top-4 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
              <div className="flex items-center justify-between mb-4">
                <h2 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-black'}`}>
                  {cartItems.length} товара
                </h2>
                <Link to="/cart" className={`text-sm ${darkMode ? 'text-blue-400' : 'text-blue-600'}`}>
                  Очистить
                </Link>
              </div>

              {/* Товары */}
              <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <div className={`w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 ${
                      darkMode ? 'bg-gray-700' : 'bg-gray-100'
                    }`}>
                      <img
                        src={item.main_image || item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className={`font-medium text-sm mb-1 ${darkMode ? 'text-white' : 'text-black'}`}>
                        {item.name}
                      </h3>
                      <p className={`text-xs mb-1 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        {item.brand}
                      </p>
                      <p className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-black'}`}>
                        {(item.price * item.quantity).toLocaleString()} ₽
                      </p>
                      {item.size && (
                        <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                          Размер: {item.size}
                        </p>
                      )}
                      <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        Количество: {item.quantity}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Итого */}
              <div className={`border-t pt-4 space-y-2 ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                <div className="flex justify-between text-sm">
                  <span className={darkMode ? 'text-gray-400' : 'text-gray-600'}>Товары</span>
                  <span className={darkMode ? 'text-white' : 'text-black'}>
                    {totalPrice.toLocaleString()} ₽
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className={darkMode ? 'text-gray-400' : 'text-gray-600'}>Доставка</span>
                  <span className={darkMode ? 'text-white' : 'text-black'}>
                    {deliveryPrice > 0 ? `${deliveryPrice} ₽` : 'Бесплатно'}
                  </span>
                </div>
                <div className={`flex justify-between text-lg font-bold pt-2 border-t ${
                  darkMode ? 'border-gray-700' : 'border-gray-200'
                }`}>
                  <span className={darkMode ? 'text-white' : 'text-black'}>Итого</span>
                  <span className={darkMode ? 'text-white' : 'text-black'}>
                    {finalPrice.toLocaleString()} ₽
                  </span>
                </div>
              </div>

              <button
                type="submit"
                onClick={handleSubmit}
                disabled={loading}
                className={`w-full mt-6 py-4 rounded-lg font-medium transition ${
                  loading
                    ? darkMode ? 'bg-gray-700 text-gray-400 cursor-not-allowed' : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : darkMode 
                      ? 'bg-blue-600 text-white hover:bg-blue-700' 
                      : 'bg-black text-white hover:bg-gray-800'
                }`}
              >
                {loading ? 'Оформление...' : 'Оформить'}
              </button>

              <p className={`text-xs text-center mt-4 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                Нажимая на кнопку, вы соглашаетесь с правилами использования и условиями использования в рамках своих личных данных
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}