import { Moon, Search, ShoppingCart, Sun } from 'lucide-react'
import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

export default function Cart() {
  const [cartItems, setCartItems] = useState([])
  const [darkMode, setDarkMode] = useState(false)

  // Загружаем корзину и dark mode из localStorage
  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem('cart')) || []
    const savedMode = localStorage.getItem('darkMode') === 'true'
    setCartItems(savedCart)
    setDarkMode(savedMode)
  }, [])

  // Переключение dark mode
  const toggleDarkMode = () => {
    const newMode = !darkMode
    setDarkMode(newMode)
    localStorage.setItem('darkMode', newMode)
  }

  // Удаление товара из корзины
  const removeFromCart = (productId) => {
    const updatedCart = cartItems.filter(item => item.id !== productId)
    setCartItems(updatedCart)
    localStorage.setItem('cart', JSON.stringify(updatedCart))
  }

  // Изменение количества
  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) return
    
    const updatedCart = cartItems.map(item =>
      item.id === productId ? { ...item, quantity: newQuantity } : item
    )
    setCartItems(updatedCart)
    localStorage.setItem('cart', JSON.stringify(updatedCart))
  }

  // Очистка корзины
  const clearCart = () => {
    setCartItems([])
    localStorage.setItem('cart', JSON.stringify([]))
  }

  // Подсчет итоговой суммы
  const totalPrice = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0)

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
                  <label htmlFor="search-input"> <Search    className="w-5 h-5 cursor-pointer hover:text-gray-300 transition" /></label>
                   <Link to="/cart" className="relative">
          <ShoppingCart className="w-5 h-5 cursor-pointer hover:text-gray-300 transition" />
          {/* Показываем количество товаров */}
          {(() => {
            const cart = JSON.parse(localStorage.getItem('cart')) || []
            const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)
            return totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )
          })()}
        </Link>
                   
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


            <br /><br /><br />
         
        

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-black'}`}>
            Корзина ({totalItems})
          </h1>
          
          {cartItems.length > 0 && (
            <button
              onClick={clearCart}
              className={`text-sm ${darkMode ? 'text-red-400 hover:text-red-300' : 'text-red-600 hover:text-red-700'}`}
            >
              Очистить корзину
            </button>
          )}
        </div>

        {cartItems.length === 0 ? (
          // Пустая корзина
          <div className={`text-center py-20 ${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl`}>
            <svg className={`w-24 h-24 mx-auto mb-4 ${darkMode ? 'text-gray-600' : 'text-gray-300'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            <h2 className={`text-2xl font-semibold mb-2 ${darkMode ? 'text-white' : 'text-black'}`}>
              Корзина пуста
            </h2>
            <p className={`mb-6 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Добавьте товары, чтобы начать покупки
            </p>
            <Link 
              to="/" 
              className={`inline-block px-8 py-3 rounded-lg font-medium transition ${
                darkMode 
                  ? 'bg-blue-600 text-white hover:bg-blue-700' 
                  : 'bg-black text-white hover:bg-gray-800'
              }`}
            >
              Вернуться к покупкам
            </Link>
          </div>
        ) : (
          // Товары в корзине
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Список товаров */}
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item) => (
                <div 
                  key={item.id} 
                  className={`rounded-xl p-6 flex gap-6 ${
                    darkMode ? 'bg-gray-800' : 'bg-white'
                  } shadow-sm hover:shadow-md transition`}
                >
                  {/* Изображение */}
                  <Link to={`/product/${item.id}`} className="flex-shrink-0">
                    <div className={`w-32 h-32 rounded-lg overflow-hidden ${
                      darkMode ? 'bg-gray-700' : 'bg-gray-50'
                    }`}>
                      <img
                        src={item.main_image || item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </Link>

                  {/* Информация */}
                  <div className="flex-1">
                    <Link to={`/product/${item.id}`}>
                      <h3 className={`text-lg font-semibold mb-1 hover:underline ${
                        darkMode ? 'text-white' : 'text-black'
                      }`}>
                        {item.name}
                      </h3>
                    </Link>
                    <p className={`text-sm mb-4 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      {item.brand} • {item.category}
                    </p>

                    <div className="flex items-center justify-between">
                      {/* Количество */}
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className={`w-8 h-8 rounded-lg flex items-center justify-center transition ${
                            darkMode 
                              ? 'bg-gray-700 hover:bg-gray-600 text-white' 
                              : 'bg-gray-100 hover:bg-gray-200 text-black'
                          }`}
                        >
                          −
                        </button>
                        <span className={`w-12 text-center font-medium ${
                          darkMode ? 'text-white' : 'text-black'
                        }`}>
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className={`w-8 h-8 rounded-lg flex items-center justify-center transition ${
                            darkMode 
                              ? 'bg-gray-700 hover:bg-gray-600 text-white' 
                              : 'bg-gray-100 hover:bg-gray-200 text-black'
                          }`}
                        >
                          +
                        </button>
                      </div>

                      {/* Цена и удаление */}
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <div className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-black'}`}>
                            {(item.price * item.quantity).toLocaleString()} ₽
                          </div>
                          {item.quantity > 1 && (
                            <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                              {item.price.toLocaleString()} ₽ за шт.
                            </div>
                          )}
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className={`p-2 rounded-lg transition ${
                            darkMode 
                              ? 'text-gray-400 hover:text-red-400 hover:bg-gray-700' 
                              : 'text-gray-400 hover:text-red-600 hover:bg-gray-100'
                          }`}
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Итоговая сумма */}
            <div className="lg:col-span-1">
              <div className={`rounded-xl p-6 sticky top-4 ${
                darkMode ? 'bg-gray-800' : 'bg-white'
              } shadow-sm`}>
                <h2 className={`text-xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-black'}`}>
                  Итого
                </h2>

                <div className="space-y-3 mb-6">
                  <div className="flex justify-between">
                    <span className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                      Товары ({totalItems})
                    </span>
                    <span className={darkMode ? 'text-white' : 'text-black'}>
                      {totalPrice.toLocaleString()} ₽
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                      Доставка
                    </span>
                    <span className={`font-medium ${darkMode ? 'text-green-400' : 'text-green-600'}`}>
                      {totalPrice >= 5000 ? 'Бесплатно' : '500 ₽'}
                    </span>
                  </div>
                  
                  <div className={`border-t pt-3 ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                    <div className="flex justify-between text-lg font-bold">
                      <span className={darkMode ? 'text-white' : 'text-black'}>Всего</span>
                      <span className={darkMode ? 'text-white' : 'text-black'}>
                        {(totalPrice >= 5000 ? totalPrice : totalPrice + 500).toLocaleString()} ₽
                      </span>
                    </div>
                  </div>
                </div>

                {totalPrice < 5000 && (
                  <div className={`text-sm mb-4 p-3 rounded-lg ${
                    darkMode ? 'bg-gray-700 text-gray-300' : 'bg-blue-50 text-blue-700'
                  }`}>
                    💡 Добавьте товаров на {(5000 - totalPrice).toLocaleString()} ₽ для бесплатной доставки
                  </div>
                )}

                <Link 
  to="/checkout"
  className={`w-full block text-center py-4 rounded-lg font-medium transition ${
    darkMode 
      ? 'bg-blue-600 text-white hover:bg-blue-700' 
      : 'bg-black text-white hover:bg-gray-800'
  }`}
>
  Оформить заказ
</Link>

                <Link 
                  to="/" 
                  className={`block text-center mt-4 ${
                    darkMode ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-700'
                  }`}
                >
                  ← Продолжить покупки
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
     
  )
}