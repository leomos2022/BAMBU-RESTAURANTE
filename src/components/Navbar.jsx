import React from 'react';
import { ShoppingCart, Menu, X, Phone } from 'lucide-react';

const Navbar = ({ cartCount, onCartClick, isMenuOpen, setIsMenuOpen }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#1B211A]/95 backdrop-blur-lg border-b border-[#628141]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <span className="text-2xl">🎋</span>
            <div className="flex flex-col">
              <h1 className="text-xl md:text-2xl font-bold tracking-tight">
                <span className="text-[#8BAE66]">BAMBÚ</span>
                <span className="text-white ml-2">RESTAURANTE</span>
              </h1>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <a href="#menu" className="text-[#EBD5AB]/80 hover:text-white transition-colors text-sm font-medium">
              Menú
            </a>
            <a href="#contacto" className="text-[#EBD5AB]/80 hover:text-white transition-colors text-sm font-medium">
              Contacto
            </a>
            <a 
              href="tel:+573053698030" 
              className="flex items-center gap-2 text-[#8BAE66] hover:text-[#EBD5AB] transition-colors text-sm font-medium"
            >
              <Phone size={16} />
              305 369 8030
            </a>
          </div>

          {/* Cart Button */}
          <div className="flex items-center gap-3">
            <button 
              onClick={onCartClick}
              className="relative p-3 bg-[#628141] hover:bg-[#8BAE66] rounded-full transition-all duration-200"
            >
              <ShoppingCart size={20} className="text-white" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#EBD5AB] text-[#1B211A] text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-white"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-[#1B211A] border-t border-[#628141]/20 py-4">
          <div className="flex flex-col gap-4 px-6">
            <a href="#menu" className="text-[#EBD5AB]/80 hover:text-white transition-colors text-sm font-medium py-2">
              Menú
            </a>
            <a href="#contacto" className="text-[#EBD5AB]/80 hover:text-white transition-colors text-sm font-medium py-2">
              Contacto
            </a>
            <a 
              href="tel:+573053698030" 
              className="flex items-center gap-2 text-[#8BAE66] hover:text-[#EBD5AB] transition-colors text-sm font-medium py-2"
            >
              <Phone size={16} />
              305 369 8030
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
