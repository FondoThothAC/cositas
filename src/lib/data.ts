
export type Product = {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
  imageHint: string;
};

export type TextPost = {
  text: string;
  bgColor: string;
  textColor?: string;
}

export type MenuItem = {
    id: string;
    name: string;
    description: string;
    price: number;
    imageUrl?: string;
    imageHint?: string;
    isAvailable: boolean;
};

export type MenuCategory = {
    title: string;
    items: MenuItem[];
};

export type RestaurantMenu = MenuCategory[];

// --- NEW: Cinema-related types ---
export type Movie = {
  id: string;
  title: string;
  posterUrl: string;
  rating: string; // e.g., "PG-13"
  duration: string; // e.g., "2h 15m"
  synopsis: string;
  price: number; // Price per ticket
  showtimes: Showtime[];
};

export type Showtime = {
  id: string;
  time: string; // e.g., "17:30"
  format: '2D' | '3D' | 'IMAX';
  isAvailable: boolean;
};

export type CinemaShowtimes = Movie[];
// --- END NEW ---

export type Seller = {
  id: string;
  name: string;
  tagline: string;
  logoUrl: string;
  giro: string;
  status: 'abierto' | 'cerrado';
  schedule: Record<string, string>;
  products: Product[];
  textPost?: TextPost;
  terminos_busqueda: string[];
  restaurantMenu?: RestaurantMenu;
  cinemaShowtimes?: CinemaShowtimes; // NEW: Added cinema data property
  sellerType: 'standard' | 'restaurant' | 'cinema' | 'service'; // NEW: Explicit seller type
};

export type Transaction = {
  id: string;
  type: 'deposit' | 'payment' | 'withdrawal';
  amount: number;
  date: string;
  description: string;
  status: 'Completed' | 'Pending';
};

export const mockUser = {
  name: "Maria G.",
  avatarUrl: "https://images.builderservices.io/s/cdn/v1.0/i/m?url=https%3A%2F%2Fstorage.googleapis.com%2Fproduction-hostgator-mexico-v1-0-2%2F812%2F1491812%2Fv7vGQz9r%2Ff3dff5dd32a543db8aed2dd213791993&methods=resize%2C500%2C5000",
  curp: "GOHM850101HMLN",
  balance: 50.00,
};

const defaultSchedule = {
    Lunes: '9:00 AM - 6:00 PM',
    Martes: '9:00 AM - 6:00 PM',
    Miércoles: '9:00 AM - 6:00 PM',
    Jueves: '9:00 AM - 6:00 PM',
    Viernes: '9:00 AM - 8:00 PM',
    Sábado: '10:00 AM - 8:00 PM',
    Domingo: 'Cerrado',
};

const taqueriaMenu: RestaurantMenu = [
  {
    title: "Entradas",
    items: [
      { id: "menu-queso-fundido", name: "Queso Fundido", description: "Queso Oaxaca derretido, servido con tortillas de harina.", price: 95, isAvailable: true, imageUrl: "https://picsum.photos/seed/queso-fundido/600/800", imageHint: "melted cheese" },
      { id: "menu-guacamole", name: "Guacamole", description: "Aguacate fresco preparado al momento con cilantro, cebolla y un toque de limón.", price: 85, isAvailable: true, imageUrl: "https://picsum.photos/seed/guacamole-dip/600/800", imageHint: "guacamole dip" },
    ],
  },
  {
    title: "Tacos (Orden de 3)",
    items: [
      { id: "menu-taco-pastor", name: "Tacos al Pastor", description: "Carne de cerdo marinada en achiote, cocinada en trompo, con piña, cilantro y cebolla.", price: 75, isAvailable: true, imageUrl: "https://picsum.photos/seed/taco-pastor-img/600/800", imageHint: "tacos al pastor" },
      { id: "menu-taco-asada", name: "Tacos de Asada", description: "Bistec de res a la parrilla, finamente picado.", price: 80, isAvailable: true, imageUrl: "https://picsum.photos/seed/taco-asada-img/600/800", imageHint: "carne asada tacos" },
      { id: "menu-taco-camaron", name: "Tacos de Camarón", description: "Camarones salteados con pimiento y cebolla, en tortilla de maíz.", price: 95, isAvailable: false, imageUrl: "https://picsum.photos/seed/taco-shrimp/600/800", imageHint: "shrimp tacos" },
    ],
  },
  {
    title: "Bebidas",
    items: [
      { id: "menu-horchata", name: "Agua de Horchata (1L)", description: "Agua fresca de arroz con canela.", price: 40, isAvailable: true },
      { id: "menu-jamaica", name: "Agua de Jamaica (1L)", description: "Infusión fría de flor de jamaica.", price: 40, isAvailable: true },
      { id: "menu-coca", name: "Coca-Cola (600ml)", description: "Refresco de cola.", price: 25, isAvailable: true },
    ],
  }
];

const pizzaMenu: RestaurantMenu = [
    {
        title: "Pizzas Tradicionales",
        items: [
            { id: "pizza-pep", name: "Pizza de Pepperoni", description: "Salsa de tomate, mozzarella y pepperoni.", price: 180, isAvailable: true, imageUrl: "https://picsum.photos/seed/pizza-pepperoni/600/800", imageHint: "pepperoni pizza" },
            { id: "pizza-haw", name: "Pizza Hawaiana", description: "Salsa de tomate, mozzarella, jamón y piña.", price: 190, isAvailable: true, imageUrl: "https://picsum.photos/seed/pizza-hawaiian/600/800", imageHint: "hawaiian pizza" },
        ]
    },
    {
        title: "Bebidas",
        items: [
             { id: "pizza-coca-2l", name: "Coca-Cola (2L)", description: "Refresco de cola familiar.", price: 35, isAvailable: true },
        ]
    }
];

const sushiMenu: RestaurantMenu = [
    {
        title: "Rollos Clásicos",
        items: [
            { id: "sushi-california", name: "Rollo California", description: "Surimi, pepino, aguacate y queso crema por dentro, ajonjolí por fuera.", price: 120, isAvailable: true, imageUrl: "https://picsum.photos/seed/sushi-california/600/800", imageHint: "california roll" },
            { id: "sushi-philly", name: "Rollo Philadelphia", description: "Salmón, pepino y queso crema.", price: 140, isAvailable: true, imageUrl: "https://picsum.photos/seed/sushi-philadelphia/600/800", imageHint: "philadelphia roll" },
        ]
    }
];


const cinemaShowtimes: CinemaShowtimes = [
    {
        id: 'movie-01',
        title: 'El Planeta de los Simios: Nuevo Reino',
        posterUrl: 'https://picsum.photos/seed/apes-movie/400/600',
        rating: 'PG-13',
        duration: '2h 25m',
        price: 80,
        synopsis: 'Muchos años después del reinado de César, un joven simio emprende un viaje que le llevará a cuestionar todo lo que le han enseñado sobre el pasado.',
        showtimes: [
            { id: 'st-01-1', time: '16:00', format: '2D', isAvailable: true },
            { id: 'st-01-2', time: '18:45', format: '2D', isAvailable: true },
            { id: 'st-01-3', time: '21:30', format: '3D', isAvailable: false },
        ]
    },
    {
        id: 'movie-02',
        title: 'Garfield: Fuera de Casa',
        posterUrl: 'https://picsum.photos/seed/garfield-movie/400/600',
        rating: 'PG',
        duration: '1h 41m',
        price: 75,
        synopsis: 'Después de un reencuentro inesperado con su padre, Garfield y su amigo canino Odie se ven forzados a abandonar su vida de mimos para unirse a un divertido atraco.',
        showtimes: [
            { id: 'st-02-1', time: '15:30', format: '2D', isAvailable: true },
            { id: 'st-02-2', time: '17:45', format: '2D', isAvailable: true },
            { id: 'st-02-3', time: '20:00', format: '2D', isAvailable: true },
        ]
    }
];

export const mockSellers: Seller[] = [
  {
    id: "taqueria-el-chino",
    sellerType: "restaurant",
    name: "Taquería 'El Chino'",
    tagline: "¡Hoy 2x1 en tacos al pastor!",
    logoUrl: "https://picsum.photos/seed/taqueria-logo/640/640",
    giro: "Puesto de comida",
    status: "abierto",
    schedule: { ...defaultSchedule, Viernes: '7:00 PM - 1:00 AM', Sábado: '7:00 PM - 1:00 AM', Domingo: '7:00 PM - 12:00 AM', Lunes: 'Cerrado', Martes: 'Cerrado', Miércoles: 'Cerrado', Jueves: 'Cerrado' },
    products: [],
    restaurantMenu: taqueriaMenu,
    terminos_busqueda: ['tacos', 'carne asada', 'pastor', 'comida mexicana', 'cena']
  },
  {
    id: "pizzeria-bella-italia",
    sellerType: "restaurant",
    name: "Pizzeria 'Bella Italia'",
    tagline: "La auténtica pizza a la leña.",
    logoUrl: "https://picsum.photos/seed/pizza-logo/640/640",
    giro: "Restaurante",
    status: "abierto",
    schedule: { ...defaultSchedule, Domingo: '1:00 PM - 10:00 PM' },
    products: [],
    restaurantMenu: pizzaMenu,
    terminos_busqueda: ['pizza', 'restaurante', 'italiana', 'cena', 'comida a domicilio']
  },
  {
    id: "sushi-ko",
    sellerType: "restaurant",
    name: "Sushi Kō",
    tagline: "Rollos frescos, sabor intenso.",
    logoUrl: "https://picsum.photos/seed/sushi-logo/640/640",
    giro: "Restaurante",
    status: "cerrado",
    schedule: { ...defaultSchedule, Lunes: 'Cerrado' },
    products: [],
    restaurantMenu: sushiMenu,
    terminos_busqueda: ['sushi', 'japonesa', 'rollos', 'restaurante', 'comida asiática']
  },
  {
    id: "cine-del-barrio",
    sellerType: "cinema",
    name: "Cine del Barrio",
    tagline: "La magia del cine, cerca de ti.",
    logoUrl: "https://picsum.photos/seed/cinema-logo/640/640",
    giro: "Entretenimiento",
    status: "abierto",
    schedule: { ...defaultSchedule, Lunes: '3:00 PM - 11:00 PM', Martes: '3:00 PM - 11:00 PM', Miércoles: '3:00 PM - 11:00 PM', Jueves: '3:00 PM - 11:00 PM', Viernes: '3:00 PM - 12:00 AM', Sábado: '1:00 PM - 12:00 AM', Domingo: '1:00 PM - 11:00 PM' },
    products: [],
    cinemaShowtimes: cinemaShowtimes,
    terminos_busqueda: ['cine', 'películas', 'cartelera', 'estrenos', 'entretenimiento']
  },
  {
    id: "juan-perez-ayudante",
    sellerType: "service",
    name: "Juan Pérez - Ayudante",
    tagline: "Manitas a domicilio. Disponible hoy.",
    logoUrl: "https://picsum.photos/seed/juan-perez-logo/640/640",
    giro: "Servicios Personales",
    status: "abierto",
    schedule: { ...defaultSchedule, Sábado: '8:00 AM - 1:00 PM', Domingo: '8:00 AM - 1:00 PM' },
    products: [],
    textPost: {
      text: '¿Necesitas ayuda con algo? Ofrezco mis servicios de plomería, pintura y pequeñas reparaciones eléctricas. ¡Contáctame!',
      bgColor: '#3498DB',
    },
    terminos_busqueda: ['plomero', 'pintor', 'electricista', 'reparaciones', 'ayudante', 'mandados']
  },
  {
    id: "elotes-dona-gaby",
    sellerType: "standard",
    name: "Elotes 'Doña Gaby'",
    tagline: "¡Ya nos pusimos en el parque!",
    logoUrl: "https://picsum.photos/seed/elotes-logo/640/640",
    giro: "Comida preparada",
    status: "abierto",
    schedule: { ...defaultSchedule, Lunes: '4:00 PM - 9:00 PM', Martes: '4:00 PM - 9:00 PM', Miércoles: '4:00 PM - 9:00 PM', Jueves: '4:00 PM - 9:00 PM', Viernes: '4:00 PM - 10:00 PM', Sábado: '4:00 PM - 10:00 PM', Domingo: '4:00 PM - 10:00 PM' },
    products: [
      { id: "prod-elote", name: "Elote entero", price: 40, imageUrl: "https://picsum.photos/seed/elote-entero/640/640", imageHint: "corn on the cob" },
      { id: "prod-esquite", name: "Esquite en vaso", price: 45, imageUrl: "https://picsum.photos/seed/esquite-vaso/640/640", imageHint: "corn in a cup" },
    ],
    terminos_busqueda: ['elote', 'esquite', 'antojo', 'parque', 'maiz']
  },
  {
    id: "abarrotes-la-sorpresita",
    sellerType: "standard",
    name: "Abarrotes 'La Sorpresita'",
    tagline: "Refrescos familiares a $20 hoy.",
    logoUrl: "https://picsum.photos/seed/abarrotes-logo/640/640",
    giro: "Tienda de conveniencia",
    status: "abierto",
    schedule: defaultSchedule,
    products: [
      { id: "prod-soda", name: "Coca-Cola 2L", price: 20, imageUrl: "https://picsum.photos/seed/soda-bottle/640/640", imageHint: "soda bottle" },
    ],
    terminos_busqueda: ['abarrotes', 'tiendita', 'refresco', 'soda', 'papitas']
  },
   { 
    id: "burros-el-panzon", 
    sellerType: "standard",
    name: "Burros Percherones 'El Panzón'", 
    tagline: 'Los más grandes de la ciudad', 
    logoUrl: 'https://picsum.photos/seed/burros-logo/640/640', 
    giro: 'Puesto de comida', 
    status: 'abierto', 
    schedule: defaultSchedule, 
    products: [{ id: "prod-burro", name: "Burro Percherón", price: 120, imageUrl: "https://picsum.photos/seed/burro-percheron/640/640", imageHint: "large burrito" }],
    textPost: {
      text: '¡HOY! Burro percherón de 1/2 metro al 2x1.',
      bgColor: '#4A90E2',
    },
    terminos_busqueda: ['burros', 'percheron', 'comida rapida', 'antojo']
  },
  {
    id: "cel-fix",
    sellerType: "service",
    name: "Reparaciones 'Cel-Fix'",
    tagline: "Cambio de pantalla para iPhone X en 30 min.",
    logoUrl: "https://picsum.photos/seed/celfix-logo/640/640",
    giro: "Servicio técnico",
    status: "cerrado",
    schedule: {...defaultSchedule, Sábado: '10:00 AM - 2:00 PM', Domingo: 'Cerrado' },
    products: [
      { id: "prod-screen", name: "Reparación pantalla", price: 800, imageUrl: "https://picsum.photos/seed/cracked-phone/640/640", imageHint: "cracked phone screen" },
    ],
    terminos_busqueda: ['celular', 'reparacion', 'pantalla', 'iphone', 'samsung']
  },
  { 
    id: "coyotas-dona-cuca", 
    sellerType: "standard",
    name: "Coyotas 'Doña Cuca'", 
    tagline: 'La receta tradicional', 
    logoUrl: 'https://picsum.photos/seed/coyotas-logo/640/640', 
    giro: 'Postres', 
    status: 'abierto', 
    schedule: defaultSchedule, 
    products: [{ id: "prod-coyota", name: "Caja de Coyotas", price: 150, imageUrl: "https://picsum.photos/seed/coyotas-box/640/640", imageHint: "coyotas box" }],
    textPost: {
      text: '¿Ya probaste nuestras coyotas de piloncillo? ¡Las originales!',
      bgColor: '#D0A98F',
      textColor: '#3E3228'
    },
    terminos_busqueda: ['coyotas', 'postre', 'dulce', 'sonora', 'tradicional']
  },
  {
    id: "dulce-capricho",
    sellerType: "standard",
    name: "Postres 'Dulce Capricho'",
    tagline: "Pastel de chocolate recién hecho.",
    logoUrl: "https://picsum.photos/seed/dulce-capricho-logo/640/640",
    giro: "Repostería casera",
    status: "abierto",
    schedule: {...defaultSchedule, Domingo: '11:00 AM - 5:00 PM'},
    products: [
      { id: "prod-cake", name: "Rebanada de Pastel", price: 65, imageUrl: "https://picsum.photos/seed/cake-slice/640/640", imageHint: "chocolate cake slice" },
    ],
    terminos_busqueda: ['postre', 'pastel', 'chocolate', 'reposteria', 'casero']
  },
  {
    id: "bazar-tu-estilo",
    sellerType: "standard",
    name: "Bazar 'Tu Estilo'",
    tagline: "¡Acaba de llegar esta chamarra de mezclilla!",
    logoUrl: "https://picsum.photos/seed/bazar-logo/640/640",
    giro: "Venta de segunda mano",
    status: "cerrado",
    schedule: {...defaultSchedule, Lunes: 'Cerrado', Martes: 'Cerrado'},
    products: [
      { id: "prod-jacket", name: "Chamarra de mezclilla", price: 250, imageUrl: "https://picsum.photos/seed/denim-jacket/640/640", imageHint: "denim jacket" },
    ],
    terminos_busqueda: ['ropa', 'segunda mano', 'bazar', 'chamarra', 'moda']
  },
  { 
    id: "neveria-la-polar", 
    sellerType: "standard",
    name: "Nevería 'La Polar'", 
    tagline: 'Nieves de garrafa artesanales', 
    logoUrl: 'https://picsum.photos/seed/neveria-logo/640/640', 
    giro: 'Postres', 
    status: 'abierto', 
    schedule: defaultSchedule, 
    products: [{ id: "prod-icecream", name: "Nieve de Garrafa", price: 50, imageUrl: "https://picsum.photos/seed/ice-cream-garrafa/640/640", imageHint: "artisanal ice cream" }],
    textPost: {
      text: 'Refresca tu tarde con una nieve de garrafa. ¡Sabor del día: Pitahaya!',
      bgColor: '#EC4899',
    },
    terminos_busqueda: ['nieve', 'garrafa', 'postre', 'artesanal', 'pitahaya']
  },
  {
    id: "artesanias-corazon-sonorense",
    sellerType: "standard",
    name: "Artesanías 'Corazón Sonorense'",
    tagline: "El regalo perfecto hecho a mano.",
    logoUrl: 'https://picsum.photos/seed/artesanias-logo/640/640',
    giro: "Artesanías",
    status: "abierto",
    schedule: defaultSchedule,
    products: [
      { id: "prod-ojodedios", name: "Ojo de Dios mediano", price: 150, imageUrl: "https://picsum.photos/seed/ojodedios/640/640", imageHint: "gods eye craft" },
    ],
    terminos_busqueda: ['artesania', 'regalo', 'sonora', 'hecho a mano', 'decoracion', 'ojo de dios']
  },
  {
    id: "dogos-de-la-uni",
    sellerType: "standard",
    name: "Dogos de la Uni",
    tagline: "Los mejores dogos de Hermosillo.",
    logoUrl: "https://picsum.photos/seed/dogos-logo/640/640",
    giro: "Puesto de comida",
    status: "abierto",
    schedule: { ...defaultSchedule, Viernes: '6:00 PM - 12:00 AM', Sábado: '6:00 PM - 12:00 AM', Domingo: 'Cerrado' },
    products: [
      { id: "prod-dogo", name: "Dogo Sonorense", price: 70, imageUrl: "https://picsum.photos/seed/sonoran-hotdog/640/640", imageHint: "sonoran hot dog" },
    ],
    terminos_busqueda: ['hot dog', 'dogo', 'sonorense', 'comida rapida', 'cena']
  },
  {
    id: "fantasy-nails",
    sellerType: "service",
    name: "Uñas 'Fantasy Nails'",
    tagline: "Tus uñas, tu fantasía.",
    logoUrl: "https://picsum.photos/seed/nails-logo/640/640",
    giro: "Servicios de belleza",
    status: "abierto",
    schedule: {...defaultSchedule, Domingo: 'Cerrado'},
    products: [
      { id: "prod-nails", name: "Aplicación de acrílico", price: 350, imageUrl: "https://picsum.photos/seed/acrylic-nails/640/640", imageHint: "acrylic nails" },
    ],
    terminos_busqueda: ['uñas', 'manicura', 'pedicura', 'belleza', 'acrilico']
  },
  {
    id: "verduras-el-fresco",
    sellerType: "standard",
    name: "Verdulería 'El Fresco'",
    tagline: "¡Llegaron los mangos frescos!",
    logoUrl: "https://picsum.photos/seed/verduras-logo/640/640",
    giro: "Venta de productos frescos",
    status: "cerrado",
    schedule: {...defaultSchedule, Domingo: 'Cerrado'},
    products: [
      { id: "prod-mango", name: "Kilo de Mango", price: 25, imageUrl: "https://picsum.photos/seed/fresh-mangoes/640/640", imageHint: "fresh mangoes" },
    ],
    terminos_busqueda: ['frutas', 'verduras', 'fresco', 'mandado', 'mango']
  },
  { 
    id: "mariscos-el-costenito", 
    sellerType: "standard", 
    name: "Mariscos 'El Costeñito'", 
    tagline: 'Ceviche fresco todos los días', 
    logoUrl: 'https://picsum.photos/seed/mariscos-logo/640/640', 
    giro: 'Puesto de comida', 
    status: 'abierto', 
    schedule: defaultSchedule, 
    products: [{ id: "prod-ceviche", name: "Tostada de Ceviche", price: 80, imageUrl: "https://picsum.photos/seed/ceviche-tostada/640/640", imageHint: "ceviche tostada" }], 
    terminos_busqueda: ['mariscos', 'ceviche', 'pescado', 'fresco', 'comida del mar'] 
  },
  { 
    id: "cafe-el-tostado", 
    sellerType: "standard", 
    name: "Café 'El Tostado'", 
    tagline: 'Café de especialidad recién tostado', 
    logoUrl: 'https://picsum.photos/seed/cafe-logo/640/640', 
    giro: 'Cafetería', 
    status: 'cerrado', 
    schedule: defaultSchedule, 
    products: [{ id: "prod-coffee", name: "Café Americano", price: 45, imageUrl: "https://picsum.photos/seed/americano-coffee/640/640", imageHint: "black coffee" }], 
    terminos_busqueda: ['cafe', 'cafeteria', 'espresso', 'bebidas', 'postres'] 
  },
  {
    id: 'floreria-el-jardin',
    sellerType: 'standard',
    name: 'Florería "El Jardín Secreto"',
    tagline: 'Arreglos florales para toda ocasión.',
    logoUrl: 'https://picsum.photos/seed/floreria-logo/640/640',
    giro: 'Florería',
    status: 'abierto',
    schedule: { ...defaultSchedule, Domingo: '10:00 AM - 3:00 PM' },
    products: [
      { id: 'prod-ramo', name: 'Ramo de 12 Rosas', price: 450, imageUrl: 'https://picsum.photos/seed/ramo-rosas/640/640', imageHint: 'rose bouquet' }
    ],
    textPost: {
      text: '💐 Día de las Madres 💐 ¡Agenda tu pedido con anticipación!',
      bgColor: '#f472b6',
      textColor: '#ffffff',
    },
    terminos_busqueda: ['flores', 'florería', 'rosas', 'arreglos', 'regalos', '10 de mayo']
  },
  {
    id: 'libros-el-saber',
    sellerType: 'standard',
    name: 'Librería "El Saber"',
    tagline: 'Un universo en cada página.',
    logoUrl: 'https://picsum.photos/seed/libreria-logo/640/640',
    giro: 'Librería',
    status: 'abierto',
    schedule: { ...defaultSchedule, Domingo: 'Cerrado' },
    products: [
      { id: 'prod-libro-100', name: 'Cien Años de Soledad', price: 250, imageUrl: 'https://picsum.photos/seed/libro-soledad/640/640', imageHint: 'old book' }
    ],
    terminos_busqueda: ['libros', 'librería', 'novelas', 'lectura', 'cultura']
  },
  {
    id: 'jugos-vitalidad',
    sellerType: 'restaurant',
    name: 'Jugos y Smoothies "Vitalidad"',
    tagline: 'Tu dosis diaria de energía saludable.',
    logoUrl: 'https://picsum.photos/seed/jugos-logo/640/640',
    giro: 'Juguería',
    status: 'abierto',
    schedule: { ...defaultSchedule, Lunes: '7:00 AM - 3:00 PM', Martes: '7:00 AM - 3:00 PM', Miércoles: '7:00 AM - 3:00 PM', Jueves: '7:00 AM - 3:00 PM', Viernes: '7:00 AM - 3:00 PM', Sábado: '8:00 AM - 2:00 PM', Domingo: 'Cerrado' },
    products: [],
    restaurantMenu: [
        {
            title: 'Jugos (500ml)',
            items: [
                { id: 'menu-jugo-verde', name: 'Jugo Verde Detox', description: 'Piña, nopal, apio, perejil y jugo de naranja.', price: 55, isAvailable: true, imageUrl: 'https://picsum.photos/seed/jugo-verde/600/800', imageHint: 'green juice' },
                { id: 'menu-jugo-energia', name: 'Energía Naranja', description: 'Naranja, zanahoria y un toque de jengibre.', price: 50, isAvailable: true }
            ]
        },
        {
            title: 'Smoothies (500ml)',
            items: [
                { id: 'menu-smoothie-fresa', name: 'Smoothie de Fresa y Plátano', description: 'Fresa, plátano, leche de almendras y avena.', price: 65, isAvailable: true, imageUrl: 'https://picsum.photos/seed/fresa-smoothie/600/800', imageHint: 'strawberry smoothie' }
            ]
        }
    ],
    terminos_busqueda: ['jugos', 'smoothies', 'saludable', 'desayuno', 'bebidas', 'fresco']
  },
  {
    id: 'bicis-el-pedal',
    sellerType: 'service',
    name: 'Taller de Bicis "El Pedal"',
    tagline: 'Reparación y mantenimiento para tu bicicleta.',
    logoUrl: 'https://picsum.photos/seed/bicis-logo/640/640',
    giro: 'Taller Mecánico',
    status: 'cerrado',
    schedule: { ...defaultSchedule, Domingo: 'Cerrado' },
    products: [
        { id: 'prod-servicio-bici', name: 'Servicio Básico de Ajuste', price: 250, imageUrl: 'https://picsum.photos/seed/bici-reparacion/640/640', imageHint: 'bike repair' }
    ],
    terminos_busqueda: ['bicicleta', 'taller', 'reparación', 'mantenimiento', 'ciclismo']
  },
  {
    id: "velas-aromaticas-luz",
    sellerType: "standard",
    name: "Velas Aromáticas 'Luz'",
    tagline: "Aromas que transforman tu espacio.",
    logoUrl: "https://picsum.photos/seed/velas-luz-logo/640/640",
    giro: "Artículos para el hogar",
    status: "abierto",
    schedule: defaultSchedule,
    products: [
      { id: "prod-vela-lavanda", name: "Vela de Lavanda", price: 250, imageUrl: "https://picsum.photos/seed/vela-lavanda/640/640", imageHint: "lavender candle" },
    ],
    terminos_busqueda: ['velas', 'aromaterapia', 'decoracion', 'regalos']
  },
  {
    id: "limpieza-eco-hogar",
    sellerType: "standard",
    name: "Limpieza 'Eco Hogar'",
    tagline: "Productos de limpieza a granel y ecológicos.",
    logoUrl: "https://picsum.photos/seed/eco-limpieza-logo/640/640",
    giro: "Productos de limpieza",
    status: "abierto",
    schedule: defaultSchedule,
    products: [
      { id: "prod-multiusos", name: "Limpiador Multiusos (Litro)", price: 80, imageUrl: "https://picsum.photos/seed/limpiador-botella/640/640", imageHint: "cleaning bottle" },
    ],
    terminos_busqueda: ['limpieza', 'ecologico', 'granel', 'hogar', 'sustentable']
  },
  {
    id: "telas-la-moderna",
    sellerType: "standard",
    name: "Telas 'La Moderna'",
    tagline: "El inicio de tu próxima creación.",
    logoUrl: "https://picsum.photos/seed/telas-logo/640/640",
    giro: "Mercería",
    status: "cerrado",
    schedule: {...defaultSchedule, Domingo: 'Cerrado'},
    products: [
      { id: "prod-tela-lino", name: "Metro de Tela de Lino", price: 180, imageUrl: "https://picsum.photos/seed/tela-lino/640/640", imageHint: "linen fabric" },
    ],
    terminos_busqueda: ['telas', 'merceria', 'costura', 'diseño', 'manualidades']
  },
];


export const mockTransactions: Transaction[] = [
    { id: 'txn1', type: 'deposit', amount: 1500.00, date: '2024-07-20', description: 'Depósito bancario', status: 'Completed' },
    { id: 'txn2', type: 'payment', amount: -70.00, date: '2024-07-21', description: 'Pago a Dogos de la Uni', status: 'Completed' },
    { id: 'txn3', type: 'payment', amount: -350.00, date: '2024-07-22', description: 'Pago a Fantasy Nails', status: 'Completed' },
    { id: 'txn4', type: 'deposit', amount: 2000.00, date: '2024-07-23', description: 'Depósito bancario', status: 'Pending' },
    { id: 'txn5', type: 'payment', amount: -65.00, date: '2024-07-24', description: 'Pago a Dulce Capricho', status: 'Completed' },
];

export const mockSellerData = {
  balance: 12450.75,
  totalSales: 25,
  totalProducts: 6,
  salesByMonth: [
    { month: 'Enero', ventas: 1800 },
    { month: 'Febrero', ventas: 2200 },
    { month: 'Marzo', ventas: 1900 },
    { month: 'Abril', ventas: 2500 },
    { month: 'Mayo', ventas: 2300 },
    { month: 'Junio', ventas: 3100 },
  ],
}

    