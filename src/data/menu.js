// Base de datos del menú de Bambú Restaurante
// Actualiza los precios y platos aquí

export const menuData = [
  // === MENÚ EJECUTIVO ===
  {
    id: 1,
    nombre: "Bandeja Paisa",
    descripcion: "Frijoles antioqueños, arroz, carne molida, chicharrón crujiente, huevo frito, tajada de plátano, arepa y aguacate.",
    precio: 30000,
    categoria: "Ejecutivo",
    imagen: "/images/bandeja-paisa.jpg",
    destacado: true
  },
  {
    id: 2,
    nombre: "Cazuela de Frijoles",
    descripcion: "Frijoles tradicionales con pezuña de cerdo, chicharrón, arroz blanco, aguacate y arepa.",
    precio: 25000,
    categoria: "Ejecutivo",
    imagen: "/images/cazuela-frijoles.jpg",
    destacado: false
  },
  {
    id: 3,
    nombre: "Sancocho de Gallina",
    descripcion: "Tradicional sancocho con presas de gallina criolla, yuca, papa, plátano y arroz. Especial de sábados.",
    precio: 28000,
    categoria: "Ejecutivo",
    imagen: "/images/sancocho.jpg",
    destacado: true
  },
  {
    id: 4,
    nombre: "Frijolada Completa",
    descripcion: "Frijoles campesinos con costilla ahumada, chicharrón, chorizo, morcilla, arroz y aguacate. Especial de sábados.",
    precio: 25000,
    categoria: "Ejecutivo",
    imagen: "/images/frijolada.jpg",
    destacado: true
  },

  // === PARRILLA Y ESPECIALES ===
  {
    id: 5,
    nombre: "Parrillada Bambú",
    descripcion: "Churrasco de res, costillas BBQ, pechuga a la plancha, papa cocida, yuca frita, ensalada fresca y bebida incluida.",
    precio: 39000,
    categoria: "Parrilla",
    imagen: "/images/parrillada.jpg",
    destacado: true
  },
  {
    id: 6,
    nombre: "Costillas BBQ",
    descripcion: "Costillas de cerdo bañadas en salsa BBQ casera, acompañadas de papas a la francesa y ensalada.",
    precio: 35000,
    categoria: "Parrilla",
    imagen: "/images/costillas-bbq.jpg",
    destacado: true
  },
  {
    id: 7,
    nombre: "Churrasco a la Plancha",
    descripcion: "300g de churrasco de res a la plancha con chimichurri, papas gratinadas y vegetales salteados.",
    precio: 38000,
    categoria: "Parrilla",
    imagen: "/images/churrasco.jpg",
    destacado: false
  },
  {
    id: 8,
    nombre: "Pechuga Gratinada",
    descripcion: "Pechuga de pollo gratinada con queso mozzarella y champiñones, acompañada de arroz y ensalada.",
    precio: 28000,
    categoria: "Parrilla",
    imagen: "/images/pechuga-gratinada.jpg",
    destacado: false
  },

  // === PESCADOS ===
  {
    id: 9,
    nombre: "Mojarra Frita",
    descripcion: "Mojarra roja frita de 500g, arroz con coco, patacones y ensalada tropical.",
    precio: 35000,
    categoria: "Pescados",
    imagen: "/images/mojarra.jpg",
    destacado: true
  },
  {
    id: 10,
    nombre: "Róbalo al Ajillo",
    descripcion: "Filete de róbalo en salsa de ajo y mantequilla, arroz blanco y vegetales al vapor.",
    precio: 42000,
    categoria: "Pescados",
    imagen: "/images/robalo.jpg",
    destacado: false
  },
  {
    id: 11,
    nombre: "Trucha a la Plancha",
    descripcion: "Trucha fresca a la plancha con limón, papas criollas y ensalada verde.",
    precio: 32000,
    categoria: "Pescados",
    imagen: "/images/trucha.jpg",
    destacado: false
  },

  // === COMIDA RÁPIDA ===
  {
    id: 12,
    nombre: "Hamburguesa Sencilla",
    descripcion: "Pan artesanal, carne de res 150g, queso americano, lechuga, tomate, salsas y papas a la francesa.",
    precio: 22000,
    categoria: "Rápida",
    imagen: "/images/hamburguesa-sencilla.jpg",
    destacado: false
  },
  {
    id: 13,
    nombre: "Hamburguesa Doble",
    descripcion: "Pan artesanal, doble carne de res 300g, doble queso, tocineta, lechuga, tomate, salsas y papas.",
    precio: 28000,
    categoria: "Rápida",
    imagen: "/images/hamburguesa-doble.jpg",
    destacado: true
  },
  {
    id: 14,
    nombre: "Perro Caliente Especial",
    descripcion: "Salchicha premium, queso fundido, salsas variadas, papitas crujientes y cebolla caramelizada.",
    precio: 15000,
    categoria: "Rápida",
    imagen: "/images/perro-caliente.jpg",
    destacado: false
  },
  {
    id: 15,
    nombre: "Salchipapa Sencilla",
    descripcion: "Papas a la francesa con salchichas, salsas rosada y de ajo.",
    precio: 11000,
    categoria: "Rápida",
    imagen: "/images/salchipapa.jpg",
    destacado: false
  },
  {
    id: 16,
    nombre: "Alitas BBQ (8 und)",
    descripcion: "8 alitas de pollo bañadas en salsa BBQ ahumada, acompañadas de papas y salsa ranch.",
    precio: 25000,
    categoria: "Rápida",
    imagen: "/images/alitas.jpg",
    destacado: true
  },

  // === PARA COMPARTIR / PICADAS ===
  {
    id: 17,
    nombre: "Picada para Dos",
    descripcion: "Costilla, churrasco, pechuga, chorizo, papas, yuca, patacones y salsas.",
    precio: 55000,
    categoria: "Compartir",
    imagen: "/images/picada-dos.jpg",
    destacado: false
  },
  {
    id: 18,
    nombre: "Picada para Tres",
    descripcion: "Costillas BBQ, churrasco, pechuga, alitas, chicharrón, papas, yuca y patacones.",
    precio: 75000,
    categoria: "Compartir",
    imagen: "/images/picada-tres.jpg",
    destacado: true
  },
  {
    id: 19,
    nombre: "Picada Familiar (4-5 personas)",
    descripcion: "Gran variedad de carnes, chorizo, morcilla, chicharrón con papas, yuca, patacones y guacamole.",
    precio: 95000,
    categoria: "Compartir",
    imagen: "/images/picada-familiar.jpg",
    destacado: true
  },

  // === COMBOS FAMILIARES ===
  {
    id: 20,
    nombre: "Combo Familiar 1",
    descripcion: "2 hamburguesas sencillas + papas familiares + gaseosa 1.5L.",
    precio: 50000,
    categoria: "Combos",
    imagen: "/images/combo-1.jpg",
    destacado: false
  },
  {
    id: 21,
    nombre: "Combo Familiar 2",
    descripcion: "2 hamburguesas dobles + 8 alitas BBQ + papas familiares + gaseosa 1.5L.",
    precio: 65000,
    categoria: "Combos",
    imagen: "/images/combo-2.jpg",
    destacado: true
  },
  {
    id: 22,
    nombre: "Combo Parrillero",
    descripcion: "Parrillada completa para 2 + 2 limonadas naturales.",
    precio: 85000,
    categoria: "Combos",
    imagen: "/images/combo-parrillero.jpg",
    destacado: false
  },

  // === BEBIDAS ===
  {
    id: 23,
    nombre: "Limonada Natural",
    descripcion: "Limonada fresca recién preparada.",
    precio: 7000,
    categoria: "Bebidas",
    imagen: "/images/limonada.jpg",
    destacado: false
  },
  {
    id: 24,
    nombre: "Limonada de Coco",
    descripcion: "Limonada cremosa con leche de coco.",
    precio: 9000,
    categoria: "Bebidas",
    imagen: "/images/limonada-coco.jpg",
    destacado: false
  },
  {
    id: 25,
    nombre: "Jugo Natural",
    descripcion: "Jugo de fruta fresca (mango, maracuyá, lulo, mora).",
    precio: 8000,
    categoria: "Bebidas",
    imagen: "/images/jugo.jpg",
    destacado: false
  },
  {
    id: 26,
    nombre: "Gaseosa Personal",
    descripcion: "Coca-Cola, Sprite, Colombiana o Quatro.",
    precio: 5000,
    categoria: "Bebidas",
    imagen: "/images/gaseosa.jpg",
    destacado: false
  },
  {
    id: 27,
    nombre: "Cerveza Nacional",
    descripcion: "Águila, Póker, Club Colombia o Costeña.",
    precio: 7000,
    categoria: "Bebidas",
    imagen: "/images/cerveza.jpg",
    destacado: false
  },

  // === ADICIONALES ===
  {
    id: 28,
    nombre: "Porción de Arroz",
    descripcion: "Arroz blanco adicional.",
    precio: 4000,
    categoria: "Adicionales",
    imagen: "/images/arroz.jpg",
    destacado: false
  },
  {
    id: 29,
    nombre: "Porción de Papas",
    descripcion: "Papas a la francesa adicionales.",
    precio: 6000,
    categoria: "Adicionales",
    imagen: "/images/papas.jpg",
    destacado: false
  },
  {
    id: 30,
    nombre: "Patacones (4 und)",
    descripcion: "Patacones crujientes con hogao.",
    precio: 5000,
    categoria: "Adicionales",
    imagen: "/images/patacones.jpg",
    destacado: false
  },
  {
    id: 31,
    nombre: "Aguacate",
    descripcion: "Medio aguacate fresco.",
    precio: 4000,
    categoria: "Adicionales",
    imagen: "/images/aguacate.jpg",
    destacado: false
  }
];

// Categorías disponibles en el menú
export const categorias = [
  { id: "todos", nombre: "Todos", icono: "🍽️" },
  { id: "Ejecutivo", nombre: "Ejecutivo", icono: "🥘" },
  { id: "Parrilla", nombre: "Parrilla", icono: "🥩" },
  { id: "Pescados", nombre: "Pescados", icono: "🐟" },
  { id: "Rápida", nombre: "Rápida", icono: "🍔" },
  { id: "Compartir", nombre: "Compartir", icono: "🍖" },
  { id: "Combos", nombre: "Combos", icono: "🎁" },
  { id: "Bebidas", nombre: "Bebidas", icono: "🥤" },
  { id: "Adicionales", nombre: "Adicionales", icono: "➕" }
];

// Información del restaurante
export const restauranteInfo = {
  nombre: "Bambú Restaurante",
  telefono: "573053698030",
  direccion: "Tu dirección aquí",
  horario: {
    semana: "12:00 PM - 10:00 PM",
    finDeSemana: "11:00 AM - 11:00 PM"
  },
  redes: {
    instagram: "@bambu_restaurante",
    facebook: "Bambú Restaurante"
  },
  costoEmpaque: 2000,
  metodosPago: ["Nequi", "Daviplata", "Efectivo"]
};
