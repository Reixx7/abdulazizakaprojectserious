import { Moon, Sun } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'

export default function ProductPage() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [selectedImage, setSelectedImage] = useState(0)
  const [darkMode, setDarkMode] = useState(false)

  const getProduct = async () => {
    try {
      setLoading(true)
      const request = await fetch('https://69822692c9a606f5d449399c.mockapi.io/api/products')
      const response = await request.json()
      
      // Находим продукт по ID (сравниваем как строки)
      const foundProduct = response.find(item => String(item.id) === String(id))
      console.log('All products:', response)
      console.log('Looking for ID:', id)
      console.log('Found product:', foundProduct)
      setProduct(foundProduct)
    } catch (error) {
      console.error('Error fetching product:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getProduct()
  }, [id])

  // Загружаем dark mode из localStorage
  useEffect(() => {
    const savedMode = localStorage.getItem('darkMode') === 'true'
    setDarkMode(savedMode)
  }, [])

  // Сохраняем dark mode в localStorage
  const toggleDarkMode = () => {
    const newMode = !darkMode
    setDarkMode(newMode)
    localStorage.setItem('darkMode', newMode)
  }

  if (loading) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>
        <p className={`text-xl ${darkMode ? 'text-white' : 'text-black'}`}>Загрузка...</p>
      </div>
    )
  }

  if (!product) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>
        <div className="text-center">
          <p className={`text-xl mb-4 ${darkMode ? 'text-white' : 'text-black'}`}>Продукт не найден</p>
          <p className={`text-gray-500 mb-4 ${darkMode ? 'text-gray-400' : ''}`}>ID: {id}</p>
          <Link to="/productsmain" className="text-blue-600 hover:underline">
            Вернуться на главную
          </Link>
        </div>
      </div>
    )
  }

  // Создаем массив всех изображений: main_image + additional_images
  const allImages = [
    product.main_image,
    ...(product.additional_images || [])
  ].filter(Boolean) // Убираем пустые значения

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-white'} transition-colors duration-300`}>
      {/* Header / Breadcrumbs */}
      <div className={`border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm">
              <Link to="/" className={`${darkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-black'}`}>
                Главная
              </Link>
              <span className={darkMode ? 'text-gray-600' : 'text-gray-400'}>/</span>
              <span className={darkMode ? 'text-gray-400' : 'text-gray-600'}>Каталог</span>
              <span className={darkMode ? 'text-gray-600' : 'text-gray-400'}>/</span>
              <span className={darkMode ? 'text-gray-400' : 'text-gray-600'}>Обувь</span>
              <span className={darkMode ? 'text-gray-600' : 'text-gray-400'}>/</span>
              <span className={darkMode ? 'text-white' : 'text-black'}>Кроссовки</span>
            </div>

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              className={`p-2 rounded-lg transition ${
                darkMode 
                  ? 'bg-gray-800 text-yellow-400 hover:bg-gray-700' 
                  : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
              }`}
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <Link 
          to="/" 
          className={`inline-block mb-6 ${darkMode ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-700'}`}
        >
          ← Вернуться к товарам
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* LEFT SIDE - Images */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className={`rounded-lg p-8 flex items-center justify-center aspect-square ${
              darkMode ? 'bg-gray-800' : 'bg-gray-50'
            }`}>
              <img
                src={allImages[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover rounded-lg"
              />
            </div>

            {/* Thumbnail Images */}
            {allImages.length > 1 && (
              <div className="grid grid-cols-6 gap-2">
                {allImages.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`aspect-square rounded-lg p-2 border-2 transition ${
                      darkMode ? 'bg-gray-800' : 'bg-gray-50'
                    } ${
                      selectedImage === index 
                        ? darkMode ? 'border-blue-500' : 'border-black'
                        : darkMode ? 'border-transparent hover:border-gray-600' : 'border-transparent hover:border-gray-300'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-cover rounded"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT SIDE - Product Info */}
          <div className="space-y-6">
            {/* Title */}
            <div>
              <h1 className={`text-3xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-black'}`}>
                Кроссовки {product.name}
              </h1>
              <h2 className={`text-xl font-bold mb-2 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                Бренд: {product.brand}
              </h2>
              <h2 className={`text-xl font-bold mb-2 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                Тип: {product.type}
              </h2>
              <h2 className={`text-xl font-bold mb-2 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                Категория: {product.category}
              </h2>
              
              <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-black'}`}>
                Цена: {product.price?.toLocaleString()} ₽
              </div>
            </div>

            {/* Color Selection */}
            <div>
              <div className={`text-sm font-medium mb-3 ${darkMode ? 'text-gray-300' : 'text-black'}`}>
                Цвет
              </div>
              <div className="flex gap-2">
                {product.color_palette && product.color_palette.map((color, index) => (
                  <button 
                    key={index}
                    className={`w-8 h-8 rounded-full border-2 hover:scale-110 transition ${
                      darkMode ? 'border-gray-600' : 'border-black'
                    }`}
                    style={{ backgroundColor: color }}
                  ></button>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
           {/* Action Buttons */}
<div className="flex gap-3">
  <button 
    onClick={() => {
      // Получаем текущую корзину
      const cart = JSON.parse(localStorage.getItem('cart')) || []
      
      // Проверяем, есть ли уже товар в корзине
      const existingItem = cart.find(item => item.id === product.id)
      
      if (existingItem) {
        // Увеличиваем количество
        existingItem.quantity += 1
        localStorage.setItem('cart', JSON.stringify(cart))
        alert('Количество товара увеличено!')
      } else {
        // Добавляем новый товар
        const newItem = {
          id: product.id,
          name: product.name,
          price: product.price,
          brand: product.brand,
          category: product.category,
          main_image: product.main_image,
          quantity: 1
        }
        cart.push(newItem)
        localStorage.setItem('cart', JSON.stringify(cart))
       
      }
    }}
    className={`flex-1 py-4 px-6 rounded-lg font-medium transition ${
      darkMode 
        ? 'bg-blue-600 text-white hover:bg-blue-700' 
        : 'bg-black text-white hover:bg-gray-800'
    }`}
  >
    Добавить в корзину
  </button>
  
  <button className={`w-14 border-2 rounded-lg flex items-center justify-center transition ${
    darkMode 
      ? 'border-gray-600 text-gray-300 hover:border-blue-500 hover:text-blue-500' 
      : 'border-gray-300 hover:border-black'
  }`}>
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
    </svg>
  </button>
</div>

            {/* Expandable Sections */}
            <div className="space-y-4 pt-6">
              {/* Guarantee Section */}
              <details className={`border-t pt-4 ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                <summary className={`cursor-pointer font-medium flex items-center justify-between ${
                  darkMode ? 'text-white' : 'text-black'
                }`}>
                  <span>Гарантия лучшей цены</span>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className={`mt-4 text-sm leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  Если вы нашли данную модель где-либо в наличии по более низкой цене — мы снизим цену на данную модель и в дополнение окажем скидку на другие модели. Отправите нам информацию через форму обратной связи. Мы будем рады предложить вам скидку на другие модели. Сообщите нам, что нашли более низкую цену.
                </div>
              </details>

              {/* Delivery Section */}
              <details className={`border-t pt-4 ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                <summary className={`cursor-pointer font-medium flex items-center justify-between ${
                  darkMode ? 'text-white' : 'text-black'
                }`}>
                  <span>Доставка и оплата</span>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className={`mt-4 text-sm leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  Доставка по всей России. Бесплатная доставка при заказе от 5000 ₽. Оплата при получении, онлайн-оплата картой, оплата через мобильные приложения.
                </div>
              </details>

              {/* Return Section */}
              <details className={`border-t pt-4 ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                <summary className={`cursor-pointer font-medium flex items-center justify-between ${
                  darkMode ? 'text-white' : 'text-black'
                }`}>
                  <span>Возврат и обмен</span>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className={`mt-4 text-sm leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  Вы можете вернуть или обменять товар в течение 14 дней с момента получения. Товар должен быть в оригинальной упаковке и не иметь следов использования. Для оформления возврата свяжитесь с нашей службой поддержки.
                </div>
              </details>

              {/* Description Section */}
              <details className={`border-t border-b pt-4 pb-4 ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                <summary className={`cursor-pointer font-medium flex items-center justify-between ${
                  darkMode ? 'text-white' : 'text-black'
                }`}>
                  <span>Описание товара</span>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className={`mt-4 text-sm leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  {product.description || 'Описание отсутствует.'}
                </div>
              </details>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}