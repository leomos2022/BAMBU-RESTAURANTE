import React, { useRef, useEffect } from 'react';
import { categorias } from '../data/menu';

const CategoryFilter = ({ activeCategory, setActiveCategory }) => {
  const scrollRef = useRef(null);
  const activeRef = useRef(null);

  // Auto-scroll para mostrar la categoría activa en móvil
  useEffect(() => {
    if (activeRef.current && scrollRef.current) {
      const container = scrollRef.current;
      const activeButton = activeRef.current;
      const containerWidth = container.offsetWidth;
      const buttonLeft = activeButton.offsetLeft;
      const buttonWidth = activeButton.offsetWidth;
      
      container.scrollTo({
        left: buttonLeft - (containerWidth / 2) + (buttonWidth / 2),
        behavior: 'smooth'
      });
    }
  }, [activeCategory]);

  return (
    <div className="sticky top-16 md:top-20 z-40 bg-white/95 backdrop-blur-lg border-b border-gray-200 py-4">
      <div className="max-w-7xl mx-auto px-4">
        {/* Título de sección */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl md:text-2xl font-bold text-[#1B211A]" id="menu">
            Menú
          </h2>
          <span className="text-sm text-gray-500">
            {categorias.length - 1} categorías
          </span>
        </div>
        
        {/* Filtros con scroll horizontal */}
        <div 
          ref={scrollRef}
          className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0 md:flex-wrap md:justify-start"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {categorias.map((cat) => (
            <button
              key={cat.id}
              ref={activeCategory === cat.id ? activeRef : null}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex-shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium transition-all duration-200 ${
                activeCategory === cat.id
                  ? 'bg-[#628141] text-white shadow-sm'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <span className="text-base">{cat.icono}</span>
              <span>{cat.nombre}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoryFilter;
