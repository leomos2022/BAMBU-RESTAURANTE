import React from 'react';
import { ChevronDown } from 'lucide-react';

const Hero = () => {
  const scrollToMenu = () => {
    document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen bg-[#1B211A] flex items-center justify-center relative">
      {/* Contenido principal */}
      <div className="text-center px-6 max-w-4xl mx-auto py-20">
        {/* Badge de estado */}
        <div className="inline-flex items-center gap-2 bg-[#628141]/20 border border-[#628141]/40 rounded-full px-5 py-2 mb-8">
          <span className="w-2 h-2 bg-[#8BAE66] rounded-full animate-pulse"></span>
          <span className="text-[#EBD5AB] text-sm">Abierto ahora • Pedidos por WhatsApp</span>
        </div>

        {/* Logo emoji */}
        <div className="text-7xl mb-6">🎋</div>

        {/* Título principal grande */}
        <h1 className="text-6xl md:text-8xl font-black mb-4 tracking-tight">
          <span className="text-[#8BAE66]">BAMBÚ</span>
        </h1>
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          RESTAURANTE
        </h2>

        {/* Subtítulo */}
        <p className="text-xl md:text-2xl text-[#EBD5AB]/80 mb-10 max-w-xl mx-auto">
          El sabor auténtico de Colombia, a un clic de tu mesa
        </p>

        {/* Info cards */}
        <div className="flex flex-wrap justify-center gap-6 mb-12 text-[#EBD5AB]">
          <div className="flex items-center gap-2">
            <span className="text-2xl">📍</span>
            <span>Entrega a domicilio</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-2xl">⏰</span>
            <span>12:00 PM - 10:00 PM</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-2xl">💳</span>
            <div className="flex items-center gap-2">
              <img src="/icons/nequi.png" alt="Nequi" className="w-5 h-5 object-contain" />
              <img src="/icons/daviplata.png" alt="Daviplata" className="w-5 h-5 object-contain" />
              <img src="/icons/efectivo.png" alt="Efectivo" className="w-5 h-5 object-contain" />
            </div>
          </div>
        </div>

        {/* Botones de acción */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-lg mx-auto">
          <button 
            onClick={scrollToMenu}
            className="w-full sm:w-auto bg-[#EBD5AB] text-[#1B211A] font-bold text-lg px-10 py-4 rounded-2xl hover:bg-white transition-all duration-300 flex items-center justify-center gap-2"
          >
            Ver Menú
            <span>👇</span>
          </button>
          
          <a 
            href="https://wa.me/573053698030?text=¡Hola!%20Quiero%20hacer%20un%20pedido"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto bg-[#628141] hover:bg-[#8BAE66] text-white font-bold text-lg px-10 py-4 rounded-2xl transition-all duration-300 flex items-center justify-center gap-2"
          >
            <img src="/icons/whatsapp.png" alt="WhatsApp" className="w-6 h-6 object-contain" />
            Pedir por WhatsApp
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown size={32} className="text-[#628141]" />
      </div>
    </section>
  );
};

export default Hero;
