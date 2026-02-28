import React, { useState, useEffect } from 'react';

const ProductList = () => {
  const [items, setItems] = useState([]); 
  const [isLoaded, setIsLoaded] = useState(false);
  const [page, setPage] = useState(1);
  const limit = 8; 

  useEffect(() => {
    fetch('https://dummyjson.com/products?limit=100')
      .then(res => res.json())
      .then(data => {
        setItems(data.products);
        setIsLoaded(true);
      })
      .catch(err => console.log("Xato:", err));
  }, []);

  const oxirgiIndex = page * limit;
  const birinchiIndex = oxirgiIndex - limit;
  const hozirgiMahsulotlar = items.slice(birinchiIndex, oxirgiIndex);
  
  const jamiSahifalar = Math.ceil(items.length / limit);
  const sahifaRaqamlari = [];
  for (let i = 1; i <= jamiSahifalar; i++) {
    sahifaRaqamlari.push(i);
  }

  if (!isLoaded) {
    return <div className="text-center mt-20 font-bold">Yuklanmoqda...</div>;
  }

  return (
    <div className="max-w-7xl mx-auto p-4 bg-[#f8f9fa]">
      <h1 className="text-2xl font-bold text-center mb-10 text-[#333]">Bizning Mahsulotlar</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {hozirgiMahsulotlar.map((item) => (
          <div 
            key={item.id} 
            className="bg-white p-3 rounded-2xl shadow-sm border border-gray-100 transition-all duration-300 hover:shadow-xl hover:border-blue-500 group"
          >
            <div className="relative overflow-hidden rounded-xl bg-gray-100 h-[200px]">
              <img 
                src={item.thumbnail} 
                className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-110" 
                alt="product"
              />
            </div>

            <div className="mt-4">
              <p className="text-xs text-gray-400 uppercase tracking-widest">{item.category}</p>
              <h3 className="font-semibold text-gray-800 truncate leading-7">{item.title}</h3>
              
              <div className="flex justify-between items-center mt-3">
                <span className="text-lg font-bold text-blue-600">${item.price}</span>
                <button className="bg-blue-500 text-white text-sm px-4 py-2 rounded-lg active:scale-90 hover:bg-blue-600 transition-all">
                  Sotib olish
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-center mt-12 gap-2 pb-10">
        <button 
          onClick={() => setPage(page - 1)}
          disabled={page === 1}
          className="px-4 py-2 border rounded-md disabled:bg-gray-200 hover:bg-gray-50 transition-all"
        >
          Ortga
        </button>

        {sahifaRaqamlari.map(num => (
          <button
            key={num}
            onClick={() => setPage(num)}
            className={`w-10 h-10 rounded-md border font-medium transition-all ${
              page === num 
              ? 'bg-blue-500 text-white border-blue-500 shadow-md' 
              : 'bg-white text-gray-600 hover:border-blue-500 hover:text-blue-500'
            }`}
          >
            {num}
          </button>
        ))}

        <button 
          onClick={() => setPage(page + 1)}
          disabled={page === jamiSahifalar}
          className="px-4 py-2 border rounded-md disabled:bg-gray-200 hover:bg-gray-50 transition-all"
        >
          Oldinga
        </button>
      </div>
    </div>
  );
};

export default ProductList;