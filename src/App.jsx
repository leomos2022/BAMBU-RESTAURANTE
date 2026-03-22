import { useState, useMemo } from 'react';
import './index.css';
import { menuData } from './data/menu';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategoryFilter from './components/CategoryFilter';
import MenuCard from './components/MenuCard';
import Cart from './components/Cart';
import Footer from './components/Footer';

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('todos');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Filtrar platos por categoría
  const filteredPlatos = useMemo(() => {
    if (activeCategory === 'todos') {
      return menuData;
    }
    return menuData.filter(plato => plato.categoria === activeCategory);
  }, [activeCategory]);

  // Platos destacados
  const platosDestacados = useMemo(() => {
    return menuData.filter(plato => plato.destacado);
  }, []);

  // Añadir al carrito
  const addToCart = (plato) => {
    setCartItems([...cartItems, plato]);
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#1B211A]">
      {/* Navbar */}
      <Navbar 
        cartCount={cartItems.length}
        onCartClick={() => setIsCartOpen(true)}
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
      />

      {/* Hero Section */}
      <Hero />

      {/* Sección Destacados */}
      <section id="destacados" className="py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <span className="text-[#628141] text-sm font-semibold uppercase tracking-wider">Lo más pedido</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1B211A] mt-2">
              Platos Destacados
            </h2>
            <p className="text-gray-500 mt-3 max-w-xl mx-auto">
              Los favoritos de nuestros clientes
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {platosDestacados.slice(0, 4).map((plato) => (
              <MenuCard 
                key={plato.id} 
                plato={plato} 
                onAdd={addToCart}
                cartItems={cartItems}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Filtro de Categorías */}
      <CategoryFilter 
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
      />

      {/* Grid de Menú */}
      <section className="py-8 md:py-12 bg-[#FDFBF7]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredPlatos.map((plato) => (
              <MenuCard 
                key={plato.id} 
                plato={plato} 
                onAdd={addToCart}
                cartItems={cartItems}
              />
            ))}
          </div>

          {/* Mensaje si no hay platos */}
          {filteredPlatos.length === 0 && (
            <div className="text-center py-12">
              <span className="text-6xl mb-4 block">🍽️</span>
              <p className="text-gray-500">No hay platos en esta categoría</p>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <Footer />

      {/* Carrito */}
      <Cart 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        setCartItems={setCartItems}
      />

      {/* Botón flotante de WhatsApp */}
      <a
        href="https://wa.me/573053698030?text=¡Hola!%20Quiero%20hacer%20un%20pedido"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 bg-[#628141] hover:bg-[#8BAE66] text-white p-4 rounded-full shadow-2xl shadow-[#628141]/40 transition-all duration-300 hover:scale-110 md:hidden"
      >
        <img src="/icons/whatsapp.png" alt="WhatsApp" className="w-7 h-7 object-contain" />
      </a>
    </div>
  );
}

export default App;
