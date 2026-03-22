import React from 'react';
import { Phone, MapPin, Clock } from 'lucide-react';
import { restauranteInfo } from '../data/menu';

const Footer = () => {
  return (
    <footer id="contacto" className="bg-[#1B211A] text-white">
      <div className="max-w-4xl mx-auto px-6 py-10">
        {/* Logo y nombre */}
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold">
            <span className="text-[#8BAE66]">BAMBÚ</span>
            <span className="text-white ml-2">RESTAURANTE</span>
          </h3>
          <p className="text-gray-400 text-sm mt-2">Comida colombiana casera</p>
        </div>

        {/* Info en grid simple */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center mb-8">
          {/* Teléfono */}
          <div>
            <div className="flex items-center justify-center gap-2 text-[#8BAE66] mb-2">
              <Phone size={18} />
              <span className="font-semibold">Teléfono</span>
            </div>
            <a href={`tel:+${restauranteInfo.telefono}`} className="text-white hover:text-[#8BAE66] transition-colors">
              {restauranteInfo.telefono.replace('57', '+57 ')}
            </a>
          </div>

          {/* Horario */}
          <div>
            <div className="flex items-center justify-center gap-2 text-[#8BAE66] mb-2">
              <Clock size={18} />
              <span className="font-semibold">Horario</span>
            </div>
            <p className="text-white">12:00 PM - 10:00 PM</p>
          </div>

          {/* Ubicación */}
          <div>
            <div className="flex items-center justify-center gap-2 text-[#8BAE66] mb-2">
              <MapPin size={18} />
              <span className="font-semibold">Ubicación</span>
            </div>
            <p className="text-white text-sm">{restauranteInfo.direccion}</p>
          </div>
        </div>

        {/* Métodos de pago */}
        <div className="text-center mb-8">
          <p className="text-gray-400 text-sm mb-3">Métodos de pago:</p>
          <div className="flex justify-center gap-3">
            {restauranteInfo.metodosPago.map((metodo) => (
              <span key={metodo} className="px-4 py-2 bg-white/10 text-white text-sm rounded-lg">
                {metodo}
              </span>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/10 pt-6 text-center">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Bambú Restaurante
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
