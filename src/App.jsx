import React, { useState } from 'react';
import {
  Coffee,
  MapPin,
  Clock,
  Phone,
  Camera,
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  Sparkles,
  Star,
  ArrowRight,
  CheckCircle2,
  Calendar,
  Flame,
  MessageCircle,
  Package,
  Truck,
  Store,
  Quote,
} from 'lucide-react';

// ============================================================
// PANEL DE PERSONALIZACIÓN RÁPIDA (EDITA AQUÍ PARA CADA CLIENTE)
// ============================================================
const CAFE_CONFIG = {
  nombre: 'AURA CAFÉ',
  subtitulo: 'Tostaduría & Panadería Artesanal',
  eslogan:
    'Café de especialidad tostado cada semana, panadería de masa madre recién horneada y un espacio diseñado para disfrutar sin prisa.',
  whatsapp: '5216641234567', // Código de país + número sin "+" ni espacios
  telefonoVisible: '+52 (664) 123-4567',
  instagram: '@auracafe.tostaduria',
  direccion: 'Av. Revolución 1420, Zona Centro',
  horarioSemana: 'Lun – Vie: 7:00 AM – 9:00 PM',
  horarioFinde: 'Sáb – Dom: 8:00 AM – 10:00 PM',
  promoBanner: 'Envío gratis en pedidos mayores a $250 MXN • Grano 100% Arábica de Altura',
  mapaEmbedUrl:
    'https://www.openstreetmap.org/export/embed.html?bbox=-117.0425%2C32.5255%2C-117.0285%2C32.5345&layer=mapnik',
};

const MENU_ITEMS = [
  {
    id: 1,
    nombre: 'Flat White de la Casa',
    categoria: 'Café de Especialidad',
    precio: 68,
    etiqueta: 'Más pedido',
    diet: 'Opción vegana',
    descripcion: 'Doble ristretto de grano chiapaneco con microespuma sedosa y notas a cacao y avellana.',
    imagen: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 2,
    nombre: 'Cappuccino Cremoso',
    categoria: 'Café de Especialidad',
    precio: 65,
    etiqueta: 'Clásico',
    diet: 'Leche a elegir',
    descripcion: 'Espresso intenso balanceado con leche vaporizada a temperatura perfecta y arte latte.',
    imagen: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 3,
    nombre: 'Cold Brew Vainilla & Caramelo',
    categoria: 'Bebidas Frías',
    precio: 78,
    etiqueta: 'Refrescante',
    diet: '18h extracción',
    descripcion: 'Extracción en frío por 18 horas servido sobre hielo cristalino con crema dulce de vainilla.',
    imagen: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 4,
    nombre: 'Iced Matcha Ceremonial',
    categoria: 'Bebidas Frías',
    precio: 82,
    etiqueta: 'Favorito',
    diet: 'Sin gluten',
    descripcion: 'Matcha grado ceremonial batido al momento con leche de avena o entera y toque de miel.',
    imagen: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 5,
    nombre: 'Croissant de Mantequilla Francesa',
    categoria: 'Panadería & Dulce',
    precio: 58,
    etiqueta: 'Recién horneado',
    diet: '27 capas',
    descripcion: 'Hojaldre dorado y crujiente con mantequilla pura, horneado cada mañana al amanecer.',
    imagen: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 6,
    nombre: 'Rol de Canela Glaseado',
    categoria: 'Panadería & Dulce',
    precio: 64,
    etiqueta: 'Irresistible',
    diet: 'Masa brioche',
    descripcion: 'Masa brioche esponjosa con canela de Ceilán y glaseado ligero de queso crema y vainilla.',
    imagen: 'https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 7,
    nombre: 'Avocado Toast & Huevo Pochado',
    categoria: 'Brunch Salado',
    precio: 135,
    etiqueta: 'Brunch',
    diet: 'Masa madre',
    descripcion: 'Pan artesanal tostado, aguacate machacado con limón, huevo pochado, feta y semillas.',
    imagen: 'https://images.unsplash.com/photo-1525351484163-7529414342d8?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 8,
    nombre: 'Desayuno Campestre Especial',
    categoria: 'Brunch Salado',
    precio: 148,
    etiqueta: 'Completo',
    diet: 'Incluye café',
    descripcion: 'Huevos al gusto, pan rústico artesanal, papas rostizadas con romero y ensalada fresca.',
    imagen: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=800&q=80',
  },
];

const CAFE_EN_GRANO = [
  {
    id: 101,
    nombre: 'Bolsa Chiapas Altura (250g)',
    perfil: 'Tueste Medio • Notas a chocolate oscuro, nuez y panela',
    precio: 220,
    imagen: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 102,
    nombre: 'Bolsa Oaxaca Honey (250g)',
    perfil: 'Tueste Medio-Claro • Notas a caramelo, naranja dulce y almendra',
    precio: 245,
    imagen: 'https://images.unsplash.com/photo-1587734195503-904fca47e0e9?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 103,
    nombre: 'Blend Espresso de la Casa (500g)',
    perfil: 'Tueste Oscuro • Cuerpo intenso, crema densa y baja acidez',
    precio: 390,
    imagen: 'https://images.unsplash.com/photo-1611854779393-1b2da9d400fe?auto=format&fit=crop&w=800&q=80',
  },
];

const RESENAS = [
  {
    nombre: 'Sofía Martínez',
    detalle: 'Cliente frecuente • Google Reviews',
    texto: 'El mejor flat white de la zona y los croissants siempre están tibios. Excelente lugar para venir a trabajar con laptop.',
  },
  {
    nombre: 'Carlos Mendoza',
    detalle: 'Amante del café • Google Reviews',
    texto: 'Compro su bolsa de Chiapas cada quincena. Te lo muelen al momento según tu cafetera y el trato es impecable.',
  },
  {
    nombre: 'Valeria Ruiz',
    detalle: 'Brunch de fin de semana • Google Reviews',
    texto: 'Pedimos por WhatsApp antes de salir y al llegar ya estaba listo sin hacer fila. El avocado toast es obligatorio.',
  },
];

const CATEGORIAS = [
  'Todos',
  'Café de Especialidad',
  'Bebidas Frías',
  'Panadería & Dulce',
  'Brunch Salado',
];

export default function App() {
  const [categoriaActiva, setCategoriaActiva] = useState('Todos');
  const [carrito, setCarrito] = useState([
    { ...MENU_ITEMS[0], cantidad: 1 },
    { ...MENU_ITEMS[4], cantidad: 1 },
  ]);
  const [modoFormulario, setModoFormulario] = useState('pedido'); // 'pedido' | 'reserva'
  const [tipoEntrega, setTipoEntrega] = useState('recoger'); // 'recoger' | 'domicilio'
  const [clienteNombre, setClienteNombre] = useState('');
  const [direccionEntrega, setDireccionEntrega] = useState('');
  const [detalleExtra, setDetalleExtra] = useState('');
  const [horaReserva, setHoraReserva] = useState('10:30 AM');
  const [personasReserva, setPersonasReserva] = useState('2 personas');

  const itemsFiltrados =
    categoriaActiva === 'Todos'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.categoria === categoriaActiva);

  const agregarAlCarrito = (producto) => {
    setCarrito((prev) => {
      const existe = prev.find((item) => item.id === producto.id);
      if (existe) {
        return prev.map((item) =>
          item.id === producto.id ? { ...item, cantidad: item.cantidad + 1 } : item
        );
      }
      return [...prev, { ...producto, cantidad: 1 }];
    });
  };

  const cambiarCantidad = (id, delta) => {
    setCarrito((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, cantidad: item.cantidad + delta } : item))
        .filter((item) => item.cantidad > 0)
    );
  };

  const eliminarItem = (id) => {
    setCarrito((prev) => prev.filter((item) => item.id !== id));
  };

  const totalCarrito = carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);
  const totalArticulos = carrito.reduce((acc, item) => acc + item.cantidad, 0);

  const enviarPorWhatsApp = (e) => {
    e.preventDefault();
    const nombre = clienteNombre.trim() || 'Cliente';

    let mensaje = '';
    if (modoFormulario === 'pedido') {
      const lista =
        carrito.length > 0
          ? carrito
              .map((i) => `• ${i.cantidad}x ${i.nombre} ($${i.precio * i.cantidad})`)
              .join('\n')
          : '• Me gustaría consultar el menú disponible';
      const modalidad =
        tipoEntrega === 'domicilio'
          ? `*Entrega:* A domicilio (${direccionEntrega || 'Por confirmar'})`
          : '*Entrega:* Paso a recoger en sucursal';

      mensaje = `Hola *${CAFE_CONFIG.nombre}*, soy *${nombre}*. Quisiera hacer el siguiente pedido:\n\n${lista}\n\n${modalidad}\n*Total estimado:* $${totalCarrito} MXN${
        detalleExtra ? `\n*Notas:* ${detalleExtra}` : ''
      }`;
    } else {
      mensaje = `Hola *${CAFE_CONFIG.nombre}*, soy *${nombre}*. Me gustaría reservar una mesa:\n\n• *Personas:* ${personasReserva}\n• *Hora:* ${horaReserva}${
        detalleExtra ? `\n• *Comentarios:* ${detalleExtra}` : ''
      }`;
    }

    const url = `https://wa.me/${CAFE_CONFIG.whatsapp}?text=${encodeURIComponent(mensaje)}`;
    window.open(url, '_blank');
  };

  const abrirWhatsAppDirecto = () => {
    const texto = `Hola *${CAFE_CONFIG.nombre}*, vengo de su página web y me gustaría más información.`;
    window.open(`https://wa.me/${CAFE_CONFIG.whatsapp}?text=${encodeURIComponent(texto)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#231710] font-sans selection:bg-amber-700 selection:text-white">
      {/* Barra superior promocional */}
      <div className="bg-[#231710] text-amber-100 text-xs sm:text-sm py-2 px-4 text-center tracking-wide">
        <span className="inline-flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          {CAFE_CONFIG.promoBanner}
        </span>
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-40 bg-[#FAF6F0]/90 backdrop-blur-md border-b border-stone-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-[#231710] text-amber-300 flex items-center justify-center shadow-sm">
              <Coffee className="w-5 h-5" />
            </div>
            <div>
              <span className="font-serif font-bold text-lg tracking-wider block leading-none">
                {CAFE_CONFIG.nombre}
              </span>
              <span className="text-[11px] text-stone-500 tracking-widest uppercase">
                Specialty Coffee
              </span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-700">
            <a href="#menu" className="hover:text-amber-800 transition-colors">
              Menú
            </a>
            <a href="#grano" className="hover:text-amber-800 transition-colors">
              Café en Grano
            </a>
            <a href="#galeria" className="hover:text-amber-800 transition-colors">
              Ambiente
            </a>
            <a href="#ubicacion" className="hover:text-amber-800 transition-colors">
              Ubicación
            </a>
          </nav>

          <a
            href="#pedido"
            className="inline-flex items-center gap-2 bg-[#231710] hover:bg-amber-900 text-white text-sm font-medium px-4 py-2.5 rounded-full transition-all shadow-sm"
          >
            <ShoppingBag className="w-4 h-4 text-amber-300" />
            <span>Pedido</span>
            {totalArticulos > 0 && (
              <span className="bg-amber-500 text-[#231710] text-xs font-bold px-2 py-0.5 rounded-full">
                {totalArticulos}
              </span>
            )}
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-12 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-900/10 text-amber-900 text-xs font-semibold uppercase tracking-wider">
              <Flame className="w-3.5 h-3.5 text-amber-700" />
              {CAFE_CONFIG.subtitulo}
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-[#1C120C] leading-[1.1]">
              El ritual perfecto empieza con una{' '}
              <span className="text-amber-800 italic">gran taza.</span>
            </h1>

            <p className="text-stone-600 text-base sm:text-lg leading-relaxed max-w-xl">
              {CAFE_CONFIG.eslogan}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#menu"
                className="inline-flex items-center gap-2 bg-amber-800 hover:bg-amber-900 text-white font-medium px-6 py-3.5 rounded-full transition-all shadow-md hover:shadow-lg"
              >
                Explorar Menú
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#pedido"
                onClick={() => setModoFormulario('reserva')}
                className="inline-flex items-center gap-2 bg-white hover:bg-stone-100 text-[#231710] border border-stone-300 font-medium px-6 py-3.5 rounded-full transition-all"
              >
                <Calendar className="w-4 h-4 text-amber-800" />
                Reservar Mesa
              </a>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-stone-200/80">
              <div>
                <p className="font-serif text-2xl font-bold text-[#231710]">100%</p>
                <p className="text-xs text-stone-500">Grano Arábica de Altura</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-bold text-[#231710]">4.9 ★</p>
                <p className="text-xs text-stone-500">+650 Reseñas locales</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-bold text-[#231710]">Diario</p>
                <p className="text-xs text-stone-500">Panadería recién salida</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3] bg-stone-200">
              <img
                src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1400&q=80"
                alt="Café de especialidad y arte latte"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-lg flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                    <Star className="w-5 h-5 fill-amber-600 text-amber-600" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#231710]">Tostado de Temporada</p>
                    <p className="text-xs text-stone-500">Notas a chocolate oscuro, nuez y panela</p>
                  </div>
                </div>
                <span className="text-xs font-bold bg-amber-800 text-white px-3 py-1 rounded-full shrink-0">
                  Disponible hoy
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sección Menú Interactivo */}
      <section id="menu" className="py-16 bg-white border-y border-stone-200/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-800">
              Carta Artesanal
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1C120C]">
              Nuestro Menú Destacado
            </h2>
            <p className="text-stone-600 text-sm sm:text-base">
              Filtra por categoría y arma tu pedido para recoger sin fila o recibir a domicilio.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {CATEGORIAS.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoriaActiva(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all cursor-pointer ${
                  categoriaActiva === cat
                    ? 'bg-[#231710] text-white shadow-sm'
                    : 'bg-[#FAF6F0] text-stone-700 hover:bg-amber-100/70'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {itemsFiltrados.map((item) => (
              <div
                key={item.id}
                className="group bg-[#FAF6F0] rounded-2xl overflow-hidden border border-stone-200/70 flex flex-col justify-between hover:shadow-xl transition-all duration-300"
              >
                <div>
                  <div className="relative h-48 overflow-hidden bg-stone-200">
                    <img
                      src={item.imagen}
                      alt={item.nombre}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm text-[#231710] text-[11px] font-bold px-2.5 py-1 rounded-full shadow-sm">
                      {item.etiqueta}
                    </span>
                    <span className="absolute bottom-3 right-3 bg-[#231710]/85 text-amber-200 text-[10px] font-medium px-2.5 py-0.5 rounded-full">
                      {item.diet}
                    </span>
                  </div>
                  <div className="p-4">
                    <div className="flex justify-between items-start gap-2 mb-1.5">
                      <h3 className="font-serif font-bold text-lg text-[#1C120C] leading-snug">
                        {item.nombre}
                      </h3>
                      <span className="font-bold text-amber-800 whitespace-nowrap">
                        ${item.precio}
                      </span>
                    </div>
                    <p className="text-xs text-stone-600 leading-relaxed">{item.descripcion}</p>
                  </div>
                </div>

                <div className="px-4 pb-4 pt-2">
                  <button
                    onClick={() => agregarAlCarrito(item)}
                    className="w-full inline-flex items-center justify-center gap-2 bg-white hover:bg-[#231710] text-[#231710] hover:text-white border border-stone-300 hover:border-[#231710] text-sm font-semibold py-2.5 rounded-xl transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    Agregar al pedido
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sección Tienda de Café en Grano */}
      <section id="grano" className="py-16 bg-[#FAF6F0]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-amber-800 mb-2">
                <Package className="w-3.5 h-3.5" />
                Lleva Aura a Casa
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1C120C]">
                Café en Grano Recién Tostado
              </h2>
            </div>
            <p className="text-sm text-stone-600 max-w-md">
              Lo enviamos en grano entero o molido al momento para espresso, prensa francesa o V60.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {CAFE_EN_GRANO.map((bolsa) => (
              <div
                key={bolsa.id}
                className="bg-white rounded-2xl p-5 border border-stone-200/80 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="h-52 rounded-xl overflow-hidden mb-4 bg-stone-100">
                    <img
                      src={bolsa.imagen}
                      alt={bolsa.nombre}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="flex justify-between items-start gap-2 mb-2">
                    <h3 className="font-serif font-bold text-lg text-[#1C120C]">{bolsa.nombre}</h3>
                    <span className="font-bold text-amber-800">${bolsa.precio}</span>
                  </div>
                  <p className="text-xs text-stone-600 mb-4">{bolsa.perfil}</p>
                </div>

                <button
                  onClick={() => agregarAlCarrito(bolsa)}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#FAF6F0] hover:bg-amber-800 text-[#231710] hover:text-white border border-stone-200 text-sm font-semibold py-2.5 rounded-xl transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  Agregar Bolsa
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Galería Visual & Reseñas */}
      <section id="galeria" className="py-16 bg-white border-t border-stone-200/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-16">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=900&q=80"
                alt="Interior acogedor de la cafetería"
                className="rounded-2xl h-64 w-full object-cover shadow-md"
              />
              <img
                src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=900&q=80"
                alt="Preparación artesanal de café filtrado"
                className="rounded-2xl h-64 w-full object-cover shadow-md mt-6"
              />
            </div>

            <div className="space-y-5">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-800">
                Nuestra Esencia
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1C120C]">
                Un rincón cálido para trabajar, charlar o desconectar
              </h2>
              <p className="text-stone-600 leading-relaxed">
                Seleccionamos microlotes de productores mexicanos y los tostamos cada semana en
                pequeños lotes para conservar cada nota aromática. Acompaña tu bebida con nuestra
                panadería de masa madre horneada al amanecer.
              </p>
              <ul className="space-y-2.5 text-sm text-stone-700">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-amber-700 shrink-0" />
                  Wi-Fi de alta velocidad y enchufes en mesas laterales
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-amber-700 shrink-0" />
                  Leches vegetales disponibles (avena, almendra y coco)
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-amber-700 shrink-0" />
                  Terraza pet-friendly con agua fresca para tu mascota
                </li>
              </ul>
            </div>
          </div>

          {/* Testimonios */}
          <div>
            <div className="text-center mb-8">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-800">
                Lo que dicen nuestros clientes
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#1C120C] mt-1">
                Calificación 4.9 ★ en Google
              </h3>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {RESENAS.map((resena, idx) => (
                <div
                  key={idx}
                  className="bg-[#FAF6F0] p-6 rounded-2xl border border-stone-200/80 space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex text-amber-500 gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-500" />
                      ))}
                    </div>
                    <Quote className="w-5 h-5 text-amber-800/30" />
                  </div>
                  <p className="text-sm text-stone-700 leading-relaxed">"{resena.texto}"</p>
                  <div>
                    <p className="text-sm font-bold text-[#1C120C]">{resena.nombre}</p>
                    <p className="text-xs text-stone-500">{resena.detalle}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Sección Interactiva: Pedido Rápido / Reserva por WhatsApp */}
      <section id="pedido" className="py-16 bg-[#F3ECE1] border-t border-stone-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-3xl shadow-xl border border-stone-200/80 overflow-hidden grid lg:grid-cols-12">
            {/* Columna izquierda: Resumen de carrito */}
            <div className="lg:col-span-6 p-6 sm:p-8 bg-[#231710] text-stone-100 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-serif text-2xl font-bold text-white flex items-center gap-2">
                    <ShoppingBag className="w-5 h-5 text-amber-400" />
                    Tu Selección
                  </h3>
                  <span className="text-xs bg-amber-400/20 text-amber-300 px-3 py-1 rounded-full">
                    {totalArticulos} {totalArticulos === 1 ? 'artículo' : 'artículos'}
                  </span>
                </div>

                {carrito.length === 0 ? (
                  <div className="py-12 text-center text-stone-400 text-sm border border-dashed border-stone-700 rounded-2xl">
                    Aún no has agregado productos del menú.
                    <br />
                    Selecciona bebidas, panadería o café en grano arriba.
                  </div>
                ) : (
                  <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
                    {carrito.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-3 bg-white/5 p-3 rounded-xl border border-white/10"
                      >
                        <div>
                          <p className="text-sm font-semibold text-white">{item.nombre}</p>
                          <p className="text-xs text-amber-300">
                            ${item.precio * item.cantidad} MXN
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => cambiarCantidad(item.id, -1)}
                            className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="text-sm font-bold w-5 text-center">{item.cantidad}</span>
                          <button
                            onClick={() => cambiarCantidad(item.id, 1)}
                            className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => eliminarItem(item.id)}
                            className="text-stone-400 hover:text-red-400 ml-1 cursor-pointer"
                            title="Quitar"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="pt-6 mt-6 border-t border-white/15 flex items-center justify-between">
                <span className="text-stone-300 text-sm">Total estimado</span>
                <span className="font-serif text-3xl font-bold text-amber-400">
                  ${totalCarrito} <span className="text-xs font-sans text-stone-400">MXN</span>
                </span>
              </div>
            </div>

            {/* Columna derecha: Formulario WhatsApp */}
            <div className="lg:col-span-6 p-6 sm:p-8">
              <div className="flex gap-2 p-1 bg-[#FAF6F0] rounded-xl mb-6">
                <button
                  type="button"
                  onClick={() => setModoFormulario('pedido')}
                  className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all cursor-pointer ${
                    modoFormulario === 'pedido'
                      ? 'bg-white text-[#231710] shadow-sm'
                      : 'text-stone-500 hover:text-stone-800'
                  }`}
                >
                  Hacer Pedido
                </button>
                <button
                  type="button"
                  onClick={() => setModoFormulario('reserva')}
                  className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all cursor-pointer ${
                    modoFormulario === 'reserva'
                      ? 'bg-white text-[#231710] shadow-sm'
                      : 'text-stone-500 hover:text-stone-800'
                  }`}
                >
                  Reservar Mesa
                </button>
              </div>

              <form onSubmit={enviarPorWhatsApp} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-1.5">
                    Tu Nombre
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. Andrea López"
                    value={clienteNombre}
                    onChange={(e) => setClienteNombre(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:border-amber-800 text-sm"
                  />
                </div>

                {modoFormulario === 'pedido' ? (
                  <>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setTipoEntrega('recoger')}
                        className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border text-xs font-semibold cursor-pointer transition-all ${
                          tipoEntrega === 'recoger'
                            ? 'border-amber-800 bg-amber-50 text-amber-900'
                            : 'border-stone-200 text-stone-600'
                        }`}
                      >
                        <Store className="w-4 h-4" />
                        Recoger en tienda
                      </button>
                      <button
                        type="button"
                        onClick={() => setTipoEntrega('domicilio')}
                        className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border text-xs font-semibold cursor-pointer transition-all ${
                          tipoEntrega === 'domicilio'
                            ? 'border-amber-800 bg-amber-50 text-amber-900'
                            : 'border-stone-200 text-stone-600'
                        }`}
                      >
                        <Truck className="w-4 h-4" />
                        Envío a domicilio
                      </button>
                    </div>

                    {tipoEntrega === 'domicilio' && (
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-1.5">
                          Dirección de entrega
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Calle, número y colonia"
                          value={direccionEntrega}
                          onChange={(e) => setDireccionEntrega(e.target.value)}
                          className="w-full px-4 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:border-amber-800 text-sm"
                        />
                      </div>
                    )}
                  </>
                ) : (
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-1.5">
                        Personas
                      </label>
                      <select
                        value={personasReserva}
                        onChange={(e) => setPersonasReserva(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:border-amber-800 text-sm bg-white"
                      >
                        <option>1 persona</option>
                        <option>2 personas</option>
                        <option>4 personas</option>
                        <option>6+ personas</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-1.5">
                        Hora deseada
                      </label>
                      <input
                        type="text"
                        value={horaReserva}
                        onChange={(e) => setHoraReserva(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:border-amber-800 text-sm"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-1.5">
                    {modoFormulario === 'pedido'
                      ? 'Tipo de leche, molienda o notas'
                      : 'Preferencia (Terraza, interior, ocasión)'}
                  </label>
                  <textarea
                    rows="2"
                    placeholder={
                      modoFormulario === 'pedido'
                        ? 'Ej. Flat white con leche de avena, paso en 15 mins...'
                        : 'Ej. Mesa cerca de contacto eléctrico o en terraza...'
                    }
                    value={detalleExtra}
                    onChange={(e) => setDetalleExtra(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:border-amber-800 text-sm"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-semibold py-3.5 rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Phone className="w-4 h-4" />
                  {modoFormulario === 'pedido'
                    ? 'Enviar Pedido por WhatsApp'
                    : 'Confirmar Reserva por WhatsApp'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer / Ubicación, Mapa y Horarios */}
      <footer id="ubicacion" className="bg-[#1C120C] text-stone-300 py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4 space-y-3">
            <div className="flex items-center gap-2.5 text-white">
              <Coffee className="w-6 h-6 text-amber-400" />
              <span className="font-serif font-bold text-xl tracking-wider">
                {CAFE_CONFIG.nombre}
              </span>
            </div>
            <p className="text-sm text-stone-400 leading-relaxed">{CAFE_CONFIG.eslogan}</p>
            <p className="text-sm flex items-center gap-2 text-amber-300 pt-2">
              <Camera className="w-4 h-4 shrink-0" />
              {CAFE_CONFIG.instagram}
            </p>
          </div>

          <div className="lg:col-span-4 space-y-3">
            <h4 className="font-serif font-bold text-white text-lg">Horarios y Contacto</h4>
            <p className="text-sm flex items-center gap-2 text-stone-300">
              <Clock className="w-4 h-4 text-amber-400 shrink-0" />
              {CAFE_CONFIG.horarioSemana}
            </p>
            <p className="text-sm flex items-center gap-2 text-stone-300">
              <Clock className="w-4 h-4 text-amber-400 shrink-0" />
              {CAFE_CONFIG.horarioFinde}
            </p>
            <p className="text-sm flex items-center gap-2 text-stone-300">
              <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
              {CAFE_CONFIG.direccion}
            </p>
            <p className="text-sm flex items-center gap-2 text-stone-300">
              <Phone className="w-4 h-4 text-amber-400 shrink-0" />
              {CAFE_CONFIG.telefonoVisible}
            </p>
          </div>

          <div className="lg:col-span-4">
            <div className="rounded-2xl overflow-hidden border border-white/10 h-44 bg-stone-800">
              <iframe
                title="Mapa de ubicación"
                src={CAFE_CONFIG.mapaEmbedUrl}
                className="w-full h-full border-0 opacity-90"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </footer>

      {/* Botón Flotante de WhatsApp */}
      <button
        onClick={abrirWhatsAppDirecto}
        aria-label="Contactar por WhatsApp"
        className="fixed bottom-6 right-6 z-50 bg-emerald-600 hover:bg-emerald-700 text-white p-4 rounded-full shadow-2xl transition-transform hover:scale-105 flex items-center gap-2 cursor-pointer"
      >
        <MessageCircle className="w-6 h-6" />
        <span className="hidden sm:inline text-sm font-semibold pr-1">WhatsApp</span>
      </button>
    </div>
  );
}