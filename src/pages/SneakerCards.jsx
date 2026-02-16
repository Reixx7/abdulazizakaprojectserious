import React, { useState, useEffect } from 'react';

const SneakerCards = () => {
  const [sneakers, setSneakers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('default');

  // Замените на вашу реальную ссылку API
  const API_URL = 'https://69822692c9a606f5d449399c.mockapi.io/api/products';

  useEffect(() => {
    fetchSneakers();
  }, []);

  const fetchSneakers = async () => {
    try {
      setLoading(true);
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error('Ошибка загрузки данных');
      }
      const data = await response.json();
      // Если API возвращает массив напрямую
      setSneakers(Array.isArray(data) ? data : data.products || []);
    } catch (err) {
      setError(err.message);
      console.error('Ошибка загрузки:', err);
    } finally {
      setLoading(false);
    }
  };

  const filteredSneakers = sneakers.filter(sneaker => {
    if (filter === 'all') return true;
    if (filter === 'discount') return sneaker.discount !== null;
    return sneaker.brand === filter;
  });

  const sortedSneakers = [...filteredSneakers].sort((a, b) => {
    if (sortBy === 'price-low') return a.final_price - b.final_price;
    if (sortBy === 'price-high') return b.final_price - a.final_price;
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    return 0;
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-2xl font-bold text-gray-600">Загрузка...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-2xl font-bold text-red-600">Ошибка: {error}</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Заголовок */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Кроссовки</h1>
          <p className="text-gray-600">Всего товаров: {sortedSneakers.length}</p>
        </div>

        {/* Фильтры и сортировка */}
        <div className="mb-8 flex flex-wrap gap-4">
          <div className="flex gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                filter === 'all'
                  ? 'bg-black text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              Все
            </button>
            <button
              onClick={() => setFilter('Nike')}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                filter === 'Nike'
                  ? 'bg-black text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              Nike
            </button>
            <button
              onClick={() => setFilter('Adidas')}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                filter === 'Adidas'
                  ? 'bg-black text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              Adidas
            </button>
            <button
              onClick={() => setFilter('Yeezy')}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                filter === 'Yeezy'
                  ? 'bg-black text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              Yeezy
            </button>
            <button
              onClick={() => setFilter('Off-White')}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                filter === 'Off-White'
                  ? 'bg-black text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              Off-White
            </button>
            <button
              onClick={() => setFilter('discount')}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                filter === 'discount'
                  ? 'bg-red-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              🔥 Скидки
            </button>
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 rounded-lg bg-white text-gray-700 font-medium border border-gray-300 hover:border-gray-400 transition"
          >
            <option value="default">По умолчанию</option>
            <option value="price-low">Цена: по возрастанию</option>
            <option value="price-high">Цена: по убыванию</option>
            <option value="name">По названию</option>
          </select>
        </div>

        {/* Сетка карточек */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {sortedSneakers.map((sneaker) => (
            <div
              key={sneaker.id}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 cursor-pointer"
            >
              {/* Изображение */}
              <div className="relative bg-gray-100 aspect-square">
                <img
                  src={sneaker.main_image}
                  alt={sneaker.name}
                  className="w-full h-full object-cover"
                />
                {sneaker.discount && (
                  <div className="absolute top-3 right-3 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                    -{sneaker.discount}%
                  </div>
                )}
                <div className="absolute top-3 left-3 bg-white px-3 py-1 rounded-full text-xs font-semibold text-gray-700">
                  {sneaker.brand}
                </div>
              </div>

              {/* Информация */}
              <div className="p-4">
                <h3 className="font-bold text-lg text-gray-900 mb-1 truncate">
                  {sneaker.name}
                </h3>
                <p className="text-sm text-gray-600 mb-3 h-10 overflow-hidden">
                  {sneaker.subtitle}
                </p>

                {/* Цвета */}
                <div className="mb-3">
                  <p className="text-xs text-gray-500 mb-1">{sneaker.color_name}</p>
                  <div className="flex gap-1">
                    {sneaker.color_palette.map((color, index) => (
                      <div
                        key={index}
                        className="w-6 h-6 rounded-full border-2 border-gray-200"
                        style={{ backgroundColor: color }}
                        title={color}
                      />
                    ))}
                  </div>
                </div>

                {/* Категория и тип */}
                <div className="flex gap-2 mb-3">
                  <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                    {sneaker.category}
                  </span>
                  <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                    {sneaker.type}
                  </span>
                </div>

                {/* Цена */}
                <div className="flex items-baseline gap-2">
                  {sneaker.discount ? (
                    <>
                      <span className="text-2xl font-bold text-gray-900">
                        {sneaker.final_price.toLocaleString('ru-RU')} ₽
                      </span>
                      <span className="text-sm text-gray-500 line-through">
                        {sneaker.price.toLocaleString('ru-RU')} ₽
                      </span>
                    </>
                  ) : (
                    <span className="text-2xl font-bold text-gray-900">
                      {sneaker.price.toLocaleString('ru-RU')} ₽
                    </span>
                  )}
                </div>

                {/* Кнопка */}
                <button className="w-full mt-4 bg-black text-white py-2 rounded-lg font-medium hover:bg-gray-800 transition">
                  Подробнее
                </button>
              </div>
            </div>
          ))}
        </div>

        {sortedSneakers.length === 0 && (
          <div className="text-center py-20">
            <p className="text-xl text-gray-600">Товары не найдены</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SneakerCards;
