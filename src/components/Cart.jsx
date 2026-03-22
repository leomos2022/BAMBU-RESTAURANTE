import React, { useState } from 'react';
import { X, Minus, Plus, Trash2, Package, MapPin, CreditCard } from 'lucide-react';
import { restauranteInfo } from '../data/menu';

// Mapeo de iconos de métodos de pago
const iconosPago = {
  'Nequi': '/icons/nequi.png',
  'Daviplata': '/icons/daviplata.png',
  'Efectivo': '/icons/efectivo.png'
};

const Cart = ({ isOpen, onClose, cartItems, setCartItems }) => {
  const [customerInfo, setCustomerInfo] = useState({
    nombre: '',
    direccion: '',
    metodoPago: 'Nequi'
  });

  // Calcular subtotal
  const subtotal = cartItems.reduce((acc, item) => acc + item.precio, 0);
  
  // Agrupar items para mostrar cantidad
  const groupedItems = cartItems.reduce((acc, item) => {
    const existing = acc.find(i => i.id === item.id);
    if (existing) {
      existing.cantidad += 1;
    } else {
      acc.push({ ...item, cantidad: 1 });
    }
    return acc;
  }, []);

  // Calcular total con empaque
  const total = subtotal + (cartItems.length > 0 ? restauranteInfo.costoEmpaque : 0);

  // Formatear precio
  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price);
  };

  // Quitar un item del carrito
  const removeItem = (itemId) => {
    const index = cartItems.findIndex(item => item.id === itemId);
    if (index > -1) {
      const newCart = [...cartItems];
      newCart.splice(index, 1);
      setCartItems(newCart);
    }
  };

  // Quitar todos los items de un producto
  const removeAllOfItem = (itemId) => {
    setCartItems(cartItems.filter(item => item.id !== itemId));
  };

  // Añadir un item más
  const addOneMore = (item) => {
    setCartItems([...cartItems, item]);
  };

  // Limpiar carrito
  const clearCart = () => {
    setCartItems([]);
  };

  // Enviar pedido por WhatsApp
  const sendWhatsApp = () => {
    if (cartItems.length === 0) return;
    
    const itemsTexto = groupedItems
      .map(item => `• ${item.cantidad}x ${item.nombre} (${formatPrice(item.precio * item.cantidad)})`)
      .join('\n');
    
    const mensaje = `*🎋 PEDIDO BAMBÚ RESTAURANTE*\n\n` +
      `*👤 Cliente:* ${customerInfo.nombre || 'No especificado'}\n` +
      `*📍 Dirección:* ${customerInfo.direccion || 'Por confirmar'}\n` +
      `*💳 Método de pago:* ${customerInfo.metodoPago}\n\n` +
      `*📋 PEDIDO:*\n${itemsTexto}\n\n` +
      `━━━━━━━━━━━━━━━━\n` +
      `*Subtotal:* ${formatPrice(subtotal)}\n` +
      `*Empaque:* ${formatPrice(restauranteInfo.costoEmpaque)}\n` +
      `*💰 TOTAL A PAGAR:* ${formatPrice(total)}\n` +
      `━━━━━━━━━━━━━━━━\n\n` +
      `¡Gracias por tu pedido! 🙏`;
    
    const url = `https://wa.me/${restauranteInfo.telefono}?text=${encodeURIComponent(mensaje)}`;
    window.open(url, '_blank');
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
        onClick={onClose}
      />
      
      {/* Panel del carrito */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-50 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#628141] rounded-full flex items-center justify-center">
              <Package size={20} className="text-white" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#1B211A]">Tu Pedido</h2>
              <p className="text-xs text-gray-500">{cartItems.length} productos</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-all"
          >
            <X size={24} />
          </button>
        </div>

        {/* Contenido */}
        <div className="flex-1 overflow-y-auto">
          {cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full px-6 text-center">
              <span className="text-6xl mb-4">🛒</span>
              <h3 className="text-xl font-bold text-[#1B211A] mb-2">Carrito vacío</h3>
              <p className="text-gray-500 text-sm">
                Añade platos deliciosos desde nuestro menú
              </p>
            </div>
          ) : (
            <div className="p-4 space-y-3">
              {/* Items del carrito */}
              {groupedItems.map((item, index) => (
                <div 
                  key={`${item.id}-${index}`}
                  className="flex items-center gap-3 bg-gray-50 rounded-xl p-3 border border-gray-100"
                >
                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-[#1B211A] text-sm truncate">{item.nombre}</h4>
                    <p className="text-[#628141] font-bold text-sm">{formatPrice(item.precio)}</p>
                  </div>
                  
                  {/* Controles de cantidad */}
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => removeItem(item.id)}
                      className="p-1.5 bg-white border border-gray-200 hover:bg-gray-100 text-gray-500 rounded-lg transition-all"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="text-[#1B211A] font-bold w-6 text-center">{item.cantidad}</span>
                    <button 
                      onClick={() => addOneMore(item)}
                      className="p-1.5 bg-white border border-gray-200 hover:bg-gray-100 text-gray-500 rounded-lg transition-all"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                  
                  {/* Eliminar todo */}
                  <button 
                    onClick={() => removeAllOfItem(item.id)}
                    className="p-1.5 text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}

              {/* Limpiar carrito */}
              <button 
                onClick={clearCart}
                className="w-full text-center text-sm text-gray-400 hover:text-red-500 py-2 transition-colors"
              >
                Vaciar carrito
              </button>

              {/* Información del cliente */}
              <div className="mt-6 space-y-4 border-t border-gray-200 pt-4">
                <h3 className="text-[#1B211A] font-semibold flex items-center gap-2">
                  <MapPin size={16} className="text-[#628141]" />
                  Información de entrega
                </h3>
                
                <input
                  type="text"
                  placeholder="Tu nombre"
                  value={customerInfo.nombre}
                  onChange={(e) => setCustomerInfo({...customerInfo, nombre: e.target.value})}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-[#1B211A] placeholder-gray-400 focus:border-[#628141] focus:outline-none transition-colors"
                />
                
                <input
                  type="text"
                  placeholder="Dirección de entrega"
                  value={customerInfo.direccion}
                  onChange={(e) => setCustomerInfo({...customerInfo, direccion: e.target.value})}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-[#1B211A] placeholder-gray-400 focus:border-[#628141] focus:outline-none transition-colors"
                />

                {/* Método de pago */}
                <div>
                  <h4 className="text-[#1B211A] font-semibold flex items-center gap-2 mb-3">
                    <CreditCard size={16} className="text-[#628141]" />
                    Método de pago
                  </h4>
                  <div className="grid grid-cols-3 gap-2">
                    {restauranteInfo.metodosPago.map((metodo) => (
                      <button
                        key={metodo}
                        onClick={() => setCustomerInfo({...customerInfo, metodoPago: metodo})}
                        className={`flex flex-col items-center gap-1 p-3 rounded-xl border transition-all ${
                          customerInfo.metodoPago === metodo
                            ? 'bg-[#628141]/10 border-[#628141] text-[#628141]'
                            : 'bg-gray-50 border-gray-200 text-gray-500 hover:border-gray-300'
                        }`}
                      >
                        <img 
                          src={iconosPago[metodo]} 
                          alt={metodo} 
                          className="w-8 h-8 object-contain"
                        />
                        <span className="text-xs font-medium">{metodo}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer con resumen */}
        {cartItems.length > 0 && (
          <div className="border-t border-gray-200 p-4 bg-white">
            {/* Resumen de precios */}
            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Subtotal</span>
                <span className="text-[#1B211A]">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Empaque</span>
                <span className="text-[#1B211A]">{formatPrice(restauranteInfo.costoEmpaque)}</span>
              </div>
              <div className="flex justify-between text-lg font-bold border-t border-gray-200 pt-2">
                <span className="text-[#1B211A]">Total</span>
                <span className="text-[#628141]">{formatPrice(total)}</span>
              </div>
            </div>

            {/* Botón de WhatsApp */}
            <button 
              onClick={sendWhatsApp}
              className="w-full bg-[#628141] hover:bg-[#4a6832] text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-3 transition-all duration-200"
            >
              <img src="/icons/whatsapp.png" alt="WhatsApp" className="w-6 h-6 object-contain" />
              Confirmar Pedido por WhatsApp
            </button>
            
            <p className="text-center text-xs text-gray-400 mt-3">
              📞 Tel: {restauranteInfo.telefono.replace('57', '')}
            </p>
          </div>
        )}
      </div>
    </>
  );
};

export default Cart;
