import React, { useState } from 'react';
import { PlusCircle, Minus, Plus, Flame } from 'lucide-react';

const MenuCard = ({ plato, onAdd, cartItems }) => {
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);
  
  const itemInCart = cartItems?.filter(item => item.id === plato.id).length || 0;

  const handleAdd = () => {
    setIsAdding(true);
    for (let i = 0; i < quantity; i++) {
      onAdd(plato);
    }
    setTimeout(() => {
      setIsAdding(false);
      setQuantity(1);
    }, 300);
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price);
  };

  // Emoji según categoría para placeholder
  const getCategoryEmoji = () => {
    switch(plato.categoria) {
      case 'Parrilla': return '🥩';
      case 'Pescados': return '🐟';
      case 'Rápida': return '🍔';
      case 'Bebidas': return '🥤';
      case 'Combos': return '🍱';
      case 'Compartir': return '🍖';
      case 'Adicionales': return '🍚';
      default: return '🍽️';
    }
  };

  return (
    <div className={`bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col ${isAdding ? 'scale-[0.98]' : ''}`}>
      {/* Imagen del plato */}
      <div className="relative h-44 bg-gradient-to-br from-[#f5f5f0] to-[#e8e8e0] overflow-hidden">
        {plato.imagen ? (
          <img 
            src={plato.imagen} 
            alt={plato.nombre}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-7xl opacity-40">{getCategoryEmoji()}</span>
          </div>
        )}
        
        {/* Badge destacado */}
        {plato.destacado && (
          <div className="absolute top-3 left-3 flex items-center gap-1 bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full">
            <Flame size={12} />
            Popular
          </div>
        )}
        
        {/* Cantidad en carrito */}
        {itemInCart > 0 && (
          <div className="absolute top-3 right-3 bg-[#628141] text-white text-xs font-bold w-7 h-7 rounded-full flex items-center justify-center shadow-lg">
            {itemInCart}
          </div>
        )}

        {/* Precio sobre la imagen */}
        <div className="absolute bottom-3 right-3 bg-[#1B211A] text-white font-bold px-3 py-1.5 rounded-xl text-lg shadow-lg">
          {formatPrice(plato.precio)}
        </div>
      </div>

      {/* Información del plato */}
      <div className="p-4 flex-1 flex flex-col">
        {/* Categoría */}
        <span className="text-xs text-[#628141] font-semibold uppercase tracking-wide mb-1">
          {plato.categoria}
        </span>
        
        {/* Nombre */}
        <h3 className="font-bold text-lg text-[#1B211A] mb-2 leading-tight">
          {plato.nombre}
        </h3>
        
        {/* Descripción */}
        <p className="text-gray-500 text-sm leading-relaxed line-clamp-2 mb-4 flex-1">
          {plato.descripcion}
        </p>

        {/* Controles de cantidad y botón */}
        <div className="flex items-center gap-3">
          {/* Selector de cantidad */}
          <div className="flex items-center gap-1 bg-gray-100 rounded-xl p-1">
            <button 
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="p-2 text-gray-400 hover:text-[#1B211A] transition-colors disabled:opacity-30 rounded-lg hover:bg-white"
              disabled={quantity <= 1}
            >
              <Minus size={16} />
            </button>
            <span className="text-[#1B211A] font-bold w-8 text-center">{quantity}</span>
            <button 
              onClick={() => setQuantity(Math.min(10, quantity + 1))}
              className="p-2 text-gray-400 hover:text-[#1B211A] transition-colors rounded-lg hover:bg-white"
            >
              <Plus size={16} />
            </button>
          </div>

          {/* Botón de añadir */}
          <button 
            onClick={handleAdd}
            className={`flex-1 flex items-center justify-center gap-2 font-bold py-3 rounded-xl transition-all duration-200 ${
              isAdding 
                ? 'bg-[#8BAE66] text-white' 
                : 'bg-[#628141] text-white hover:bg-[#4a6832]'
            }`}
          >
            <PlusCircle size={18} />
            {isAdding ? '¡Listo!' : 'Agregar'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default MenuCard;
