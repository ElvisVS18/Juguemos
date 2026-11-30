// Catálogo Extendido de 52 Figuras Exclusivas de Juegos de Mesa (100% Únicas por Jugador)
const BOARD_GAME_FIGURES = [
  { id: 'crown', name: 'Corona Real', icon: 'fa-solid fa-crown', color: 'bg-amber-500', hex: '#d97706' },
  { id: 'dice-d20', name: 'Dado D20 de Rol', icon: 'fa-solid fa-dice-d20', color: 'bg-blue-600', hex: '#2563eb' },
  { id: 'dragon', name: 'Dragón Legendario', icon: 'fa-solid fa-dragon', color: 'bg-orange-600', hex: '#ea580c' },
  { id: 'meeple', name: 'Meeple Clásico', icon: 'fa-solid fa-person-shelter', color: 'bg-red-600', hex: '#dc2626' },
  { id: 'chess-pawn', name: 'Peón Estratégico', icon: 'fa-solid fa-chess-pawn', color: 'bg-emerald-600', hex: '#059669' },
  { id: 'chess-knight', name: 'Caballo Táctico', icon: 'fa-solid fa-chess-knight', color: 'bg-violet-600', hex: '#7c3aed' },
  { id: 'chess-rook', name: 'Torre / Fortaleza', icon: 'fa-solid fa-chess-rook', color: 'bg-slate-800', hex: '#1e293b' },
  { id: 'train', name: 'Tren a Vapor', icon: 'fa-solid fa-train', color: 'bg-cyan-600', hex: '#0891b2' },
  { id: 'rocket', name: 'Cohete Espacial', icon: 'fa-solid fa-rocket', color: 'bg-rose-500', hex: '#e11d48' },
  { id: 'wizard-hat', name: 'Sombrero de Mago', icon: 'fa-solid fa-hat-wizard', color: 'bg-indigo-600', hex: '#4f46e5' },
  { id: 'gem', name: 'Gema Preciosa', icon: 'fa-solid fa-gem', color: 'bg-teal-600', hex: '#0d9488' },
  { id: 'swords', name: 'Espadas Cruzadas', icon: 'fa-solid fa-khanda', color: 'bg-red-700', hex: '#b91c1c' },
  { id: 'shield', name: 'Escudo de Paladín', icon: 'fa-solid fa-shield-halved', color: 'bg-blue-700', hex: '#1d4ed8' },
  { id: 'house', name: 'Casita / Poblado', icon: 'fa-solid fa-house', color: 'bg-amber-800', hex: '#78350f' },
  { id: 'ship', name: 'Galeón Pirata', icon: 'fa-solid fa-ship', color: 'bg-sky-600', hex: '#0284c7' },
  { id: 'compass', name: 'Brújula Exploradora', icon: 'fa-solid fa-compass', color: 'bg-green-700', hex: '#15803d' },
  { id: 'ghost', name: 'Fantasma Misterioso', icon: 'fa-solid fa-ghost', color: 'bg-purple-500', hex: '#a855f7' },
  { id: 'skull', name: 'Calavera / Peligro', icon: 'fa-solid fa-skull', color: 'bg-slate-600', hex: '#475569' },
  { id: 'star', name: 'Estrella de Victoria', icon: 'fa-solid fa-star', color: 'bg-yellow-500', hex: '#eab308' },
  { id: 'fire', name: 'Llama Elemental', icon: 'fa-solid fa-fire', color: 'bg-orange-500', hex: '#f97316' },
  { id: 'trophy', name: 'Copa de Campeón', icon: 'fa-solid fa-trophy', color: 'bg-amber-600', hex: '#d97706' },
  { id: 'potion', name: 'Poción Mágica', icon: 'fa-solid fa-flask', color: 'bg-purple-600', hex: '#9333ea' },
  { id: 'ring', name: 'Anillo de Poder', icon: 'fa-solid fa-ring', color: 'bg-yellow-600', hex: '#ca8a04' },
  { id: 'scroll', name: 'Pergamino Secreto', icon: 'fa-solid fa-scroll', color: 'bg-amber-700', hex: '#b45309' },
  { id: 'cat', name: 'Gatito Caótico', icon: 'fa-solid fa-cat', color: 'bg-amber-600', hex: '#d97706' },
  { id: 'crow', name: 'Cuervo Vigilante', icon: 'fa-solid fa-crow', color: 'bg-slate-700', hex: '#334155' },
  { id: 'fish', name: 'Pez de Arrecife', icon: 'fa-solid fa-fish', color: 'bg-cyan-600', hex: '#0891b2' },
  { id: 'frog', name: 'Rana de Bosque', icon: 'fa-solid fa-frog', color: 'bg-green-600', hex: '#16a34a' },
  { id: 'spider', name: 'Araña de Cripta', icon: 'fa-solid fa-spider', color: 'bg-slate-900', hex: '#0f172a' },
  { id: 'virus', name: 'Foco de Infección', icon: 'fa-solid fa-virus', color: 'bg-red-600', hex: '#dc2626' },
  { id: 'ufo', name: 'Platillo Volador', icon: 'fa-solid fa-shuttle-space', color: 'bg-violet-500', hex: '#8b5cf6' },
  { id: 'robot', name: 'Autómata / Robot', icon: 'fa-solid fa-robot', color: 'bg-slate-500', hex: '#64748b' },
  { id: 'bolt', name: 'Relámpago de Energía', icon: 'fa-solid fa-bolt', color: 'bg-yellow-500', hex: '#eab308' },
  { id: 'anchor', name: 'Ancla de Corsario', icon: 'fa-solid fa-anchor', color: 'bg-blue-800', hex: '#1e40af' },
  { id: 'clover', name: 'Trébol de la Suerte', icon: 'fa-solid fa-clover', color: 'bg-emerald-500', hex: '#10b981' },
  { id: 'feather', name: 'Pluma de Escribano', icon: 'fa-solid fa-feather-pointed', color: 'bg-yellow-700', hex: '#a16207' },
  { id: 'heart', name: 'Corazón / Vida', icon: 'fa-solid fa-heart', color: 'bg-rose-600', hex: '#e11d48' },
  { id: 'key', name: 'Llave Dorada', icon: 'fa-solid fa-key', color: 'bg-amber-500', hex: '#f59e0b' },
  { id: 'car', name: 'Bólido de Carreras', icon: 'fa-solid fa-car-side', color: 'bg-red-500', hex: '#ef4444' },
  { id: 'plane', name: 'Avión de Expedición', icon: 'fa-solid fa-plane', color: 'bg-blue-500', hex: '#3b82f6' },
  { id: 'bomb', name: 'Bomba de Tiempo', icon: 'fa-solid fa-bomb', color: 'bg-zinc-800', hex: '#27272a' },
  { id: 'tree', name: 'Pino del Bosque', icon: 'fa-solid fa-tree', color: 'bg-green-700', hex: '#15803d' },
  { id: 'mountain', name: 'Montaña Nevada', icon: 'fa-solid fa-mountain', color: 'bg-slate-600', hex: '#475569' },
  { id: 'moon', name: 'Luna de Medianoche', icon: 'fa-solid fa-moon', color: 'bg-indigo-500', hex: '#6366f1' },
  { id: 'sun', name: 'Sol Naciente', icon: 'fa-solid fa-sun', color: 'bg-amber-400', hex: '#fbbf24' },
  { id: 'cube', name: 'Cubo de Recurso', icon: 'fa-solid fa-cube', color: 'bg-teal-600', hex: '#0d9488' },
  { id: 'coins', name: 'Bolsa de Monedas', icon: 'fa-solid fa-coins', color: 'bg-yellow-500', hex: '#eab308' },
  { id: 'hourglass', name: 'Reloj de Arena', icon: 'fa-solid fa-hourglass-half', color: 'bg-amber-700', hex: '#b45309' },
  { id: 'bullseye', name: 'Diana de Puntería', icon: 'fa-solid fa-bullseye', color: 'bg-red-600', hex: '#dc2626' },
  { id: 'flag', name: 'Bandera de Conquista', icon: 'fa-solid fa-flag', color: 'bg-violet-600', hex: '#7c3aed' },
  { id: 'eye', name: 'Ojo Que Todo Lo Ve', icon: 'fa-solid fa-eye', color: 'bg-sky-600', hex: '#0284c7' },
  { id: 'wand', name: 'Varita de Mago', icon: 'fa-solid fa-wand-magic-sparkles', color: 'bg-fuchsia-600', hex: '#c026d3' }
];

// Helper para encontrar la figura o mapear desde colores antiguos
function getFigure(target) {
  if (!target) return BOARD_GAME_FIGURES[0];
  if (typeof target === 'object') {
    if (target.figure) {
      const f = BOARD_GAME_FIGURES.find(x => x.id === target.figure);
      if (f) return f;
    }
    if (target.color) {
      const f = BOARD_GAME_FIGURES.find(x => x.color === target.color || x.id === target.color);
      if (f) return f;
    }
  }
  const byId = BOARD_GAME_FIGURES.find(x => x.id === target);
  if (byId) return byId;

  const byColor = BOARD_GAME_FIGURES.find(x => x.color === target);
  if (byColor) return byColor;

  return BOARD_GAME_FIGURES[0];
}

// Generador universal de Fichas/Figuras de Jugador para toda la web
function getMeepleSvg(target, size = 22) {
  const fig = getFigure(target);
  const iconSize = Math.max(9, Math.round(size * 0.54));
  return `<span class="shrink-0 inline-flex items-center justify-center rounded-lg text-white shadow-2xs font-bold leading-none select-none ${fig.color}" style="width:${size}px; height:${size}px; font-size:${iconSize}px; vertical-align:middle;" title="${fig.name}">
    <i class="${fig.icon}"></i>
  </span>`;
}

// Global Image URL Sanitizer (Direct clean HTTPS URLs without broken third-party proxies)
function getSafeImageUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== 'string') return '';
  let url = rawUrl.trim();
  if (!url) return '';
  if (url.startsWith('data:')) return url; // Base64 user uploaded photo

  // 1. Corregir protocolo y doble barra
  if (url.startsWith('//')) {
    url = 'https:' + url;
  }
  if (url.startsWith('http://')) {
    url = url.replace('http://', 'https://');
  }

  // 2. Blindaje para BoardGameGeek (cf.geekdo-images.com):
  // BGG bloquea las imágenes externas con HTTP 403 Forbidden por su política anti-hotlinking.
  // La solución oficial es usar wsrv.nl CDN, que descarga y cachea la portada oficial para que cargue siempre.
  if (url.includes('cf.geekdo-images.com') || url.includes('geekdo-images.com')) {
    if (url.includes('wsrv.nl') || url.includes('weserv.nl')) return url;
    return `https://wsrv.nl/?url=${encodeURIComponent(url)}&w=600&output=jpg`;
  }

  // 3. Unwrap any legacy weserv.nl or wsrv.nl URLs para URLs que no sean de BGG
  if (url.includes('weserv.nl') || url.includes('wsrv.nl')) {
    const match = url.match(/[?&]url=([^&]+)/i) || url.match(/url=([^&]+)/i);
    if (match && match[1]) {
      const decoded = decodeURIComponent(match[1]);
      if (decoded.includes('geekdo-images.com')) {
        return url; // Preservar proxy para BGG
      }
      url = decoded;
    }
  }

  // 4. Unwrap any wp.com proxy URLs
  if (url.includes('.wp.com/')) {
    url = url.replace(/^https?:\/\/[a-z0-9]+\.wp\.com\//i, 'https://');
    url = url.split('?')[0];
  }

  return url;
}

// Enlace oficial permanente del Grupo de WhatsApp del Club
const CLUB_DEFAULT_WHATSAPP_LINK = 'https://chat.whatsapp.com/DqZ9dKm4GvDEfYNOLoCpze?s=cl&p=i&mlu=4&ilr=4&iam=2';

// Default friends for first load (founder Elvis with Royal Crown figure)
const DEFAULT_FRIENDS = [
  { id: 'u1', name: 'Elvis', figure: 'crown', color: 'bg-amber-500', initials: 'EL', phone: '999999999', pin: '1234', role: 'admin', whatsappGroupLink: CLUB_DEFAULT_WHATSAPP_LINK }
];

// Curated database with instant metadata, reviews & REAL official box art
const POPULAR_GAMES_CATALOG = [
  // --- RANKING MUNDIAL TOP BGG Y ESTRATEGIA PESADA / MEDIA ---
  {
    names: ['brass birmingham', 'brass: birmingham', 'brass'],
    title: 'Brass: Birmingham',
    minPlayers: 2,
    maxPlayers: 4,
    durationMin: 120,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/x3zxjr-Vw5woU6ZBoQ2A_g__itemrep/img/pic3490053.jpg&w=600&output=jpg',
    description: '#1 Histórico en el ranking mundial de BGG. Estrategia económica e industrial profunda en la Inglaterra de la Revolución Industrial: construye canales, ferrocarriles, fábricas de algodón, cervecerías y minas de carbón.'
  },
  {
    names: ['brass lancashire', 'brass: lancashire'],
    title: 'Brass: Lancashire',
    minPlayers: 2,
    maxPlayers: 4,
    durationMin: 120,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/gK9J2f52x6qj-3w__itemrep/img/pic3490052.jpg&w=600&output=jpg',
    description: 'La obra maestra original de Martin Wallace en el condado de Lancashire: gestiona el nacimiento del algodón, carbón y redes de transporte en los albores de la era industrial.'
  },
  {
    names: ['pandemic legacy', 'pandemic legacy season 1', 'pandemic legacy temporada 1'],
    title: 'Pandemic Legacy: Season 1',
    minPlayers: 2,
    maxPlayers: 4,
    durationMin: 60,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/A0L9UjWpM0Q2__itemrep/img/pic2452831.png&w=600&output=jpg',
    description: 'Aclamada campaña cooperativa legacy que cambia para siempre tu tablero a lo largo de 12 meses de juego: toma decisiones irreversibles, abre cajas secretas y contiene una pandemia mutante.'
  },
  {
    names: ['gloomhaven'],
    title: 'Gloomhaven',
    minPlayers: 1,
    maxPlayers: 4,
    durationMin: 120,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/sZYp_3BTjh9__itemrep/img/pic2437871.jpg&w=600&output=jpg',
    description: 'Monumental juego cooperativo táctico de exploración de mazmorras y combate sin azar con cartas en un mundo de fantasía oscura persistente con ramificaciones narrativas épicas.'
  },
  {
    names: ['gloomhaven jaws of the lion', 'jaws of the lion', 'fauces del leon', 'fauces del león'],
    title: 'Gloomhaven: Fauces del León',
    minPlayers: 1,
    maxPlayers: 4,
    durationMin: 60,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/_H2HMcj2eF__itemrep/img/pic5055631.jpg&w=600&output=jpg',
    description: 'Versión ágil y accesible de Gloomhaven con libros de mapas integrados: aprende a jugar en 5 escenarios guiados y sumérgete en un combate táctico cooperativo magistral.'
  },
  {
    names: ['frosthaven'],
    title: 'Frosthaven',
    minPlayers: 1,
    maxPlayers: 4,
    durationMin: 120,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/1O2y3W__itemrep/img/pic5207793.jpg&w=600&output=jpg',
    description: 'La colosal secuela de Gloomhaven en el gélido norte: sobrevive a los inviernos, construye y defiende el asentamiento de Frosthaven y fabrica equipamiento frente a los peligros helados.'
  },
  {
    names: ['ark nova', 'arca nova', 'arknova'],
    title: 'Ark Nova',
    minPlayers: 1,
    maxPlayers: 4,
    durationMin: 150,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/SoU8p28Sk1s8MSvoQvAP_g__itemrep/img/pic6293412.jpg&w=600&output=jpg',
    description: 'Planifica y diseña un zoológico moderno y científicamente gestionado. Construye recintos habitables, aloja animales de todo el planeta y financia proyectos de conservación para aumentar tu atractivo zoológico.'
  },
  {
    names: ['twilight imperium', 'twilight imperium 4', 'twilight imperium 4th edition', 'ti4'],
    title: 'Twilight Imperium (4ª Edición)',
    minPlayers: 3,
    maxPlayers: 6,
    durationMin: 360,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/_Ppn5lss__itemrep/img/pic3727516.jpg&w=600&output=jpg',
    description: 'La máxima ópera espacial galáctica. 17 civilizaciones extraterrestres compiten mediante diplomacia, guerras intergalácticas, comercio y votaciones en el Senado para reclamar el trono de Mecatol Rex.'
  },
  {
    names: ['terraforming mars', 'terraforming', 'terraformando marte'],
    title: 'Terraforming Mars',
    minPlayers: 1,
    maxPlayers: 5,
    durationMin: 120,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/wg9oOLcsKvDesSUdZQ4rxw__itemrep/img/pic3536616.jpg&w=600&output=jpg',
    description: 'Megacorporaciones compitiendo por hacer habitable el planeta rojo: eleva la temperatura, el nivel de oxígeno y los océanos mientras gestionas proyectos científicos colosales mediante construcción de motores de cartas.'
  },
  {
    names: ['terraforming mars ares expedition', 'ares expedition', 'expedicion ares'],
    title: 'Terraforming Mars: Expedición Ares',
    minPlayers: 1,
    maxPlayers: 4,
    durationMin: 60,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/39wX__itemrep/img/pic5758257.jpg&w=600&output=jpg',
    description: 'Versión ágil y rápida con selección de fases simultáneas inspirada en Race for the Galaxy: terraforma Marte con hermosas ilustraciones completas en cada carta.'
  },
  {
    names: ['star wars rebellion', 'rebellion star wars', 'star wars rebelion'],
    title: 'Star Wars: Rebelión',
    minPlayers: 2,
    maxPlayers: 4,
    durationMin: 240,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/I2_aX__itemrep/img/pic2839494.jpg&w=600&output=jpg',
    description: 'El épico conflicto entre el Imperio Galáctico y la Alianza Rebelde en una caja: el Imperio comanda Destructores Estelares y la Estrella de la Muerte buscando la base secreta rebelde.'
  },
  {
    names: ['spirit island'],
    title: 'Spirit Island',
    minPlayers: 1,
    maxPlayers: 4,
    durationMin: 120,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/s6nU__itemrep/img/pic3621770.jpg&w=600&output=jpg',
    description: 'Aclamado juego cooperativo anticolonialista donde encarnas a espíritus ancestrales de la naturaleza con poderes elementales únicos para expulsar a los colonizadores invasores y salvar tu isla.'
  },
  {
    names: ['dune imperium', 'dune: imperium', 'dune'],
    title: 'Dune: Imperium',
    minPlayers: 1,
    maxPlayers: 4,
    durationMin: 90,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic5666597.jpg&w=600&output=jpg',
    description: 'Combina construcción de mazos (deck-building) y colocación de trabajadores en el árido planeta Arrakis. Lidera una de las Grandes Casas para controlar la especia, la intriga política y el imperio.'
  },
  {
    names: ['dune imperium uprising', 'dune uprising', 'uprising'],
    title: 'Dune: Imperium - Uprising',
    minPlayers: 1,
    maxPlayers: 6,
    durationMin: 90,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/4zY2__itemrep/img/pic7708579.png&w=600&output=jpg',
    description: 'Evolución independiente de Dune Imperium con contratos espía, gusanos de arena de batalla y modo por equipos de 3 contra 3 para el control total de Arrakis.'
  },
  {
    names: ['war of the ring', 'la guerra del anillo', 'guerra del anillo'],
    title: 'La Guerra del Anillo (War of the Ring)',
    minPlayers: 2,
    maxPlayers: 4,
    durationMin: 180,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic1133727.jpg&w=600&output=jpg',
    description: 'Monumental experiencia temática de El Señor de los Anillos: los Pueblos Libres deben escoltar a la Comunidad del Anillo al Monte del Destino antes de que los ejércitos de Sauron conquisten la Tierra Media.'
  },
  {
    names: ['great western trail', 'gwt'],
    title: 'Great Western Trail',
    minPlayers: 1,
    maxPlayers: 4,
    durationMin: 120,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic3154322.jpg&w=600&output=jpg',
    description: 'Conduce ganado desde Texas hasta Kansas City en el siglo XIX. Gestiona tu mazo de vacas, construye edificios a lo largo del sendero y contrata vaqueros, artesanos e ingenieros ferroviarios.'
  },
  {
    names: ['great western trail new zealand', 'gwt nueva zelanda'],
    title: 'Great Western Trail: Nueva Zelanda',
    minPlayers: 1,
    maxPlayers: 4,
    durationMin: 120,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/x__itemrep/img/pic7377543.png&w=600&output=jpg',
    description: 'Dirige un rancho ovino en la hermosa Nueva Zelanda de finales del siglo XIX: esquila lana, cría ovejas y navega por rutas marítimas comerciales.'
  },
  {
    names: ['scythe'],
    title: 'Scythe',
    minPlayers: 1,
    maxPlayers: 5,
    durationMin: 115,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic3163924.jpg&w=600&output=jpg',
    description: 'Ambientado en una Europa de los años 20 alternativa tras la gran guerra. Cada jugador lidera un héroe y mechas de combate buscando que su facción conquiste la misteriosa Fábrica y acumule popularidad y recursos.'
  },
  {
    names: ['the castles of burgundy', 'castillos de borgona', 'los castillos de borgona', 'castles of burgundy', 'borgona'],
    title: 'Los Castillos de Borgoña',
    minPlayers: 2,
    maxPlayers: 4,
    durationMin: 90,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic4827051.jpg&w=600&output=jpg',
    description: 'Aclamada obra de Stefan Feld ambientada en el valle del Loira del siglo XV: desarrolla tu principado con losetas de castillos, granjas, barcos y minas mediante inteligentes tiradas de dados.'
  },
  {
    names: ['gaia project', 'proyecto gaia'],
    title: 'Gaia Project (Proyecto Gaia)',
    minPlayers: 1,
    maxPlayers: 4,
    durationMin: 150,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic3714499.jpg&w=600&output=jpg',
    description: 'La evolución espacial de Terra Mystica: 14 facciones extraterrestres asimétricas colonizan planetas, investigan árboles tecnológicos y terraforman la galaxia sin azar.'
  },
  {
    names: ['terra mystica'],
    title: 'Terra Mystica',
    minPlayers: 2,
    maxPlayers: 5,
    durationMin: 150,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic1356616.jpg&w=600&output=jpg',
    description: 'Estrategia pesada determinista donde 14 pueblos fantásticos terraforman el territorio a su terreno natal, fundan ciudades y avanzan en los cultos elementales.'
  },
  {
    names: ['through the ages', 'a new story of civilization'],
    title: 'Through the Ages: Una Nueva Historia de la Civilización',
    minPlayers: 2,
    maxPlayers: 4,
    durationMin: 180,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic2613010.jpg&w=600&output=jpg',
    description: 'El juego definitivo de construcción de civilizaciones por cartas diseñado por Vlaada Chvátil: guía a tu pueblo desde la antigüedad hasta la era moderna desarrollando ciencia, cultura y fuerza militar.'
  },
  {
    names: ['eclipse', 'eclipse second dawn for the galaxy', 'eclipse 2nd dawn'],
    title: 'Eclipse: Second Dawn for the Galaxy',
    minPlayers: 2,
    maxPlayers: 6,
    durationMin: 180,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic4610125.jpg&w=600&output=jpg',
    description: 'Monstruoso juego 4X espacial donde personalizas naves con reactores, escudos y cañones de plasma, exploras sistemas estelares y participas en batallas colosales.'
  },
  {
    names: ['nemesis', 'nemesis juego'],
    title: 'Nemesis',
    minPlayers: 1,
    maxPlayers: 5,
    durationMin: 120,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/Q30o_Itemrep_pic3860051/pic3860051.jpg&w=600&output=jpg',
    description: 'Juego de supervivencia y ciencia ficción donde los tripulantes despiertan de la hibernación en una nave infestada de intrusos alienígenas hostiles con objetivos secretos y desconfianza mutua.'
  },
  {
    names: ['nemesis lockdown', 'lockdown'],
    title: 'Nemesis: Lockdown',
    minPlayers: 1,
    maxPlayers: 5,
    durationMin: 120,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic5649299.jpg&w=600&output=jpg',
    description: 'Sobrevive en una base marciana multinivel sin energía eléctrica enfrentando a la nueva raza alienígena de los Sombríos (Nightstalkers) gestionando la luz y los ascensores.'
  },
  {
    names: ['mansions of madness', 'las mansiones de la locura', 'mansiones de la locura'],
    title: 'Las Mansiones de la Locura (2ª Edición)',
    minPlayers: 1,
    maxPlayers: 5,
    durationMin: 120,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic3118649.jpg&w=600&output=jpg',
    description: 'Aventura cooperativa de horror cósmico guiada por app: explora mansiones tenebrosas y las calles de Arkham, resuelve acertijos y enfrenta a monstruos de los Mitos de Cthulhu.'
  },
  {
    names: ['eldritch horror'],
    title: 'Eldritch Horror',
    minPlayers: 1,
    maxPlayers: 8,
    durationMin: 150,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic1786523.jpg&w=600&output=jpg',
    description: 'Expedición global cooperativa donde un grupo de investigadores recorre ciudades, mares y desiertos del mundo entero cerrando portales y resolviendo misterios para evitar el despertar de un Primigenio.'
  },
  {
    names: ['arkham horror', 'arkham horror 3', 'arkham horror 3rd edition'],
    title: 'Arkham Horror (Tercera Edición)',
    minPlayers: 1,
    maxPlayers: 6,
    durationMin: 150,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic4343168.jpg&w=600&output=jpg',
    description: 'Tablero modular de barrios de Arkham en los años 20: investiga pistas, purga anomalías dimensionales y enfrenta sectarios fanáticos antes de que la perdición consuma la ciudad.'
  },
  {
    names: ['arkham horror lcg', 'arkham horror the card game', 'arkham lcg'],
    title: 'Arkham Horror: El Juego de Cartas (LCG)',
    minPlayers: 1,
    maxPlayers: 4,
    durationMin: 90,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic3122349.jpg&w=600&output=jpg',
    description: 'Aclamado juego de cartas vivo y narrativo: construye y evoluciona tu mazo de investigador a lo largo de campañas oscuras donde tus traumas físicos y mentales persisten entre partidas.'
  },
  {
    names: ['marvel champions', 'marvel champions lcg'],
    title: 'Marvel Champions: El Juego de Cartas',
    minPlayers: 1,
    maxPlayers: 4,
    durationMin: 60,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic4901530.jpg&w=600&output=jpg',
    description: 'Ponte en la piel de Spider-Man, Iron Man, Capitana Marvel y los Vengadores alternando entre tu identidad de superhéroe y tu alter ego cotidiano para frustrar los planes de los villanos.'
  },
  {
    names: ['concordia'],
    title: 'Concordia',
    minPlayers: 2,
    maxPlayers: 5,
    durationMin: 100,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic1800049.jpg&w=600&output=jpg',
    description: 'Elegante juego pacífico de estrategia económica en el Mediterráneo durante el Imperio Romano, basado en gestión de mano de cartas de acción y comercio de recursos sin azar de dados.'
  },
  {
    names: ['viticulture', 'viticulture essential edition'],
    title: 'Viticulture (Edición Esencial)',
    minPlayers: 1,
    maxPlayers: 6,
    durationMin: 90,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic2678130.jpg&w=600&output=jpg',
    description: 'Gestiona un viñedo rústico en la Toscana: planta vides, cosecha uvas, envejece vinos tintos y blancos en tu bodega y atiende a visitantes estacionales para convertirte en el bodeguero más prestigioso.'
  },
  {
    names: ['root', 'root: el bosque encantado'],
    title: 'Root',
    minPlayers: 2,
    maxPlayers: 4,
    durationMin: 90,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/JUAUWaVUwwecDxvxPlryAg__itemrep/img/pic4254509.jpg&w=600&output=jpg',
    description: 'Aclamado juego de estrategia asimétrica y control de áreas en el bosque: el Marquesado felino, el Nido de Águilas, la Alianza del Bosque y el Vagabundo compiten con reglas y mecánicas totalmente diferentes.'
  },
  {
    names: ['agricola'],
    title: 'Agrícola',
    minPlayers: 1,
    maxPlayers: 5,
    durationMin: 120,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic30549.jpg&w=600&output=jpg',
    description: 'Magnum opus de colocación de trabajadores de Uwe Rosenberg: agranda tu cabaña de madera, ara campos para sembrar trigo y hortalizas, cría ovejas y cerdos, y alimenta a tu familia campesina.'
  },
  {
    names: ['caverna', 'caverna the cave farmers'],
    title: 'Caverna: Los Granjeros de la Cueva',
    minPlayers: 1,
    maxPlayers: 7,
    durationMin: 120,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic1755106.jpg&w=600&output=jpg',
    description: 'Dirige a una familia de enanos que habitan una cueva: excava habitaciones, equipa expediciones de armas para tus aventureros y cría animales en los valles boscosos.'
  },
  {
    names: ['a feast for odin', 'el banquete de odin', 'banquete de odin'],
    title: 'El Banquete de Odín (A Feast for Odin)',
    minPlayers: 1,
    maxPlayers: 4,
    durationMin: 120,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic3146943.jpg&w=600&output=jpg',
    description: 'Monumental saga vikinga que combina colocación de trabajadores con un puzle espacial tipo Tetris: caza ballenas, saquea islas lejanas, comercia y llena tu salón comunal de trofeos.'
  },
  {
    names: ['everdell'],
    title: 'Everdell',
    minPlayers: 1,
    maxPlayers: 4,
    durationMin: 60,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic3918905.jpg&w=600&output=jpg',
    description: 'Encantador juego de colocación de trabajadores y construcción de ciudades donde lideras a un grupo de criaturas del bosque para edificar el valle antes de la llegada del invierno.'
  },
  {
    names: ['wingspan'],
    title: 'Wingspan',
    minPlayers: 1,
    maxPlayers: 5,
    durationMin: 70,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/yLZQtO__itemrep/img/pic4458123.jpg&w=600&output=jpg',
    description: 'Premio Kennerspiel des Jahres. Asume el rol de ornitólogo y coleccionista de aves para descubrir y atraer a las mejores especies a tus hábitats de bosque, pradera y humedal mediante motores de recursos y huevos.'
  },
  {
    names: ['wyrmspan'],
    title: 'Wyrmspan',
    minPlayers: 1,
    maxPlayers: 5,
    durationMin: 90,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic7986065.jpg&w=600&output=jpg',
    description: 'El sucesor de Wingspan en un mundo de fantasía: construye un santuario en cavernas laberínticas para albergar a más de 180 dragones de todas las formas y tamaños.'
  },
  {
    names: ['blood rage'],
    title: 'Blood Rage',
    minPlayers: 2,
    maxPlayers: 4,
    durationMin: 90,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic2439223.jpg&w=600&output=jpg',
    description: 'Épico combate de vikingos durante el Ragnarök. Lidera a tu clan con miniaturas detalladas, draft de cartas de combate divino y gloriosas batallas donde incluso morir con honor otorga gloria en el Valhalla.'
  },
  {
    names: ['lost ruins of arnak', 'las ruinas perdidas de arnak', 'arnak'],
    title: 'Las Ruinas Perdidas de Arnak',
    minPlayers: 1,
    maxPlayers: 4,
    durationMin: 90,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic5674958.jpg&w=600&output=jpg',
    description: 'Explora una isla misteriosa deshabitada en busca de templos olvidados combinando colocación de trabajadores, construcción de mazos, gestión de recursos e investigación de guardianes míticos.'
  },
  {
    names: ['heat', 'heat pedal to the metal', 'heat: pedal to the metal'],
    title: 'Heat: Pedal to the Metal',
    minPlayers: 1,
    maxPlayers: 6,
    durationMin: 60,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/I_KekE3_T2b4yYkY1Zp-tw__itemrep/img/pic6860056.jpg&w=600&output=jpg',
    description: 'Emocionante juego de carreras de autos de los años 60 con gestión de mano y calor del motor. Gestiona las marchas, derrapa en las curvas y administra el calor de tu bólido para subir a lo más alto del podio.'
  },
  {
    names: ['cascadia'],
    title: 'Cascadia',
    minPlayers: 1,
    maxPlayers: 4,
    durationMin: 45,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/M5k-kG4m2i92V9G7Q-0dZw__itemrep/img/pic5100691.jpg&w=600&output=jpg',
    description: 'Premio Spiel des Jahres. Relajante juego de colocación de losetas y patrones de fauna salvaje en el Pacífico Noroeste creando hábitats para osos, alces, salmones, halcones y zorros.'
  },
  {
    names: ['clank', 'clank!', 'clank a deck-building adventure'],
    title: 'Clank!: A Deck-Building Adventure',
    minPlayers: 2,
    maxPlayers: 4,
    durationMin: 60,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/T14vVp_hG51V7-R3_62u5g__itemrep/img/pic3109346.jpg&w=600&output=jpg',
    description: 'Aventura de construcción de mazos donde te infiltras en la guarida de un dragón para robar artefactos valiosos: cada ruido que hagas aumenta las probabilidades de que el dragón te ataque.'
  },
  {
    names: ['clank in space', 'clank! in! space!'],
    title: 'Clank! In! Space!',
    minPlayers: 2,
    maxPlayers: 4,
    durationMin: 75,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic3657678.jpg&w=600&output=jpg',
    description: 'Infiltración espacial en la nave del malvado Lord Eradikus: piratea módulos informáticos, roba artefactos y escapa en una cápsula de salvamento antes de ser vaporizado.'
  },
  {
    names: ['clank catacombs', 'clank! catacombs', 'clank catacumbas'],
    title: 'Clank! Catacombs',
    minPlayers: 2,
    maxPlayers: 4,
    durationMin: 70,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic7014605.jpg&w=600&output=jpg',
    description: 'La versión con tablero modular de losetas donde las catacumbas cambian en cada partida: libera prisioneros, recolecta gemas y huye del dragón esquelético.'
  },
  {
    names: ['arcs', 'arcs: collapse and conflict', 'arcs juego'],
    title: 'Arcs',
    minPlayers: 2,
    maxPlayers: 4,
    durationMin: 90,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/39lQ1j3vU_H24w6E9X6Wbg__itemrep/img/93cRzXG2cT3j9v4Jt04V-h547X4=/fit-in/500x500/filters:strip_icc()/pic6832367.png&w=600&output=jpg',
    description: 'Aclamada ópera espacial de ciencia ficción diseñada por Cole Wehrle. En un imperio galáctico al borde del colapso, los jugadores maniobran flotas estelares, compiten por ambiciones cambiantes y gestionan recursos con un innovador sistema de iniciativa con cartas.'
  },
  {
    names: ['seti', 'seti: search for extraterrestrial intelligence'],
    title: 'SETI: Search for Extraterrestrial Intelligence',
    minPlayers: 1,
    maxPlayers: 4,
    durationMin: 150,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/3q1jO_L3m9uY1f8K4RzM_g__itemrep/img/3m37P9vE5c9Z74F5ePq_WvKj_4s=/fit-in/500x500/filters:strip_icc()/pic7983637.png&w=600&output=jpg',
    description: 'Juego de estrategia científica espacial de Tomáš Holek. Lidera una agencia espacial explorando el sistema solar, enviando sondas a planetas y lunas, analizando señales de radio y buscando rastros de vida extraterrestre.'
  },
  {
    names: ['the white castle', 'el castillo blanco', 'white castle'],
    title: 'The White Castle (El Castillo Blanco)',
    minPlayers: 1,
    maxPlayers: 4,
    durationMin: 60,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/N7a-uL_6uJcT9r-zD3y-tw__itemrep/img/pic7574768.jpg&w=600&output=jpg',
    description: 'Juego de dados y colocación en el Japón feudal del Castillo Himeji: gestiona recursos, jardines y la corte del clan para obtener la máxima influencia con solo 9 turnos.'
  },
  {
    names: ['the red cathedral', 'la catedral roja', 'red cathedral'],
    title: 'La Catedral Roja (The Red Cathedral)',
    minPlayers: 1,
    maxPlayers: 4,
    durationMin: 60,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic5478465.jpg&w=600&output=jpg',
    description: 'Construye la emblemática Catedral de San Basilio en Moscú para el zar Iván el Terrible mediante un ingenioso rondel de dados en el mercado y entrega de materiales.'
  },
  {
    names: ['tzolkin', 'tzolk\'in', 'tzolkin the mayan calendar'],
    title: 'Tzolk\'in: El Calendario Maya',
    minPlayers: 2,
    maxPlayers: 4,
    durationMin: 90,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic1467439.jpg&w=600&output=jpg',
    description: 'Famoso por su sistema mecánico de engranajes interconectados que giran turno a turno: coloca a tus trabajadores mayas y retíralos más tarde para activar acciones más poderosas.'
  },
  {
    names: ['teotihuacan', 'teotihuacan city of gods'],
    title: 'Teotihuacan: Ciudad de Dioses',
    minPlayers: 1,
    maxPlayers: 4,
    durationMin: 110,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic4149278.jpg&w=600&output=jpg',
    description: 'Construye la monumental Pirámide del Sol en la Mesoamérica precolombina: gestiona trabajadores representados por dados que envejecen y ascienden a medida que actúan.'
  },
  {
    names: ['orleans', 'orléans'],
    title: 'Orléans',
    minPlayers: 2,
    maxPlayers: 4,
    durationMin: 90,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic2215324.jpg&w=600&output=jpg',
    description: 'Pionero del género bag-building (construcción de bolsas): extrae artesanos, caballeros, monjes y eruditos de tu bolsa para activar acciones estratégicas en la Francia medieval.'
  },
  {
    names: ['food chain magnate'],
    title: 'Food Chain Magnate',
    minPlayers: 2,
    maxPlayers: 5,
    durationMin: 180,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic2583929.jpg&w=600&output=jpg',
    description: 'Juego económico brutal y despiadado de Splotter Spellen: dirige una cadena de comida rápida en los años 50 contratando empleados, haciendo campañas de marketing agresivas y fijando precios.'
  },
  {
    names: ['power grid', 'alta tension', 'alta tensión', 'funkenschlag'],
    title: 'Alta Tensión (Power Grid)',
    minPlayers: 2,
    maxPlayers: 6,
    durationMin: 120,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic1800109.jpg&w=600&output=jpg',
    description: 'Clásico de estrategia matemática y subastas: adquiere centrales eléctricas de carbón, gas, petróleo o nucleares, compra combustible en un mercado dinámico y conecta ciudades a la red eléctrica.'
  },
  {
    names: ['puerto rico'],
    title: 'Puerto Rico',
    minPlayers: 3,
    maxPlayers: 5,
    durationMin: 90,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic15749.jpg&w=600&output=jpg',
    description: 'Uno de los grandes hitos de la historia de los juegos de mesa modernos. Los jugadores asumen roles exclusivos (alcalde, capataz, comerciante, capitán) para cultivar plantaciones y enviar mercancías a Europa.'
  },
  {
    names: ['anachrony'],
    title: 'Anachrony',
    minPlayers: 1,
    maxPlayers: 4,
    durationMin: 120,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic3111270.jpg&w=600&output=jpg',
    description: 'Distopía de ciencia ficción con viajes en el tiempo y exoesqueletos mecha: pide recursos prestados a tu yo del futuro y salva a la humanidad antes de que un cometa destruya la capital.'
  },
  {
    names: ['barrage', 'proyecto barrage'],
    title: 'Barrage',
    minPlayers: 1,
    maxPlayers: 4,
    durationMin: 120,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic4253392.jpg&w=600&output=jpg',
    description: 'Dura competencia hidroeléctrica en los Alpes en una distopía industrial de los años 30: construye presas para retener el agua que fluye por los ríos y desvíala hacia tus centrales eléctricas.'
  },
  {
    names: ['darwins journey', 'el viaje de darwin'],
    title: 'Darwin\'s Journey (El Viaje de Darwin)',
    minPlayers: 1,
    maxPlayers: 4,
    durationMin: 120,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic5758253.jpg&w=600&output=jpg',
    description: 'Sigue los pasos de Charles Darwin en las Islas Galápagos: navega con el HMS Beagle, colecciona especímenes de fósiles, escribe cartas científicas y desarrolla la teoría de la evolución.'
  },
  {
    names: ['voidfall'],
    title: 'Voidfall',
    minPlayers: 1,
    maxPlayers: 4,
    durationMin: 180,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic6145607.jpg&w=600&output=jpg',
    description: 'Juego espacial 4X sin azar de dados con modos competitivo, cooperativo y solitario: purga la corrupción de los Nacidos del Vacío y expande tu imperio estelar con minuciosa planificación.'
  },
  {
    names: ['revive'],
    title: 'Revive',
    minPlayers: 1,
    maxPlayers: 4,
    durationMin: 120,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic6860057.jpg&w=600&output=jpg',
    description: '5000 años después del colapso del mundo, lidera a tu tribu nómada para repoblar la Tierra congelada explorando territorios, desbloqueando artefactos y construyendo máquinas fabulosas.'
  },
  {
    names: ['turing machine'],
    title: 'Turing Machine',
    minPlayers: 1,
    maxPlayers: 4,
    durationMin: 30,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic6924879.jpg&w=600&output=jpg',
    description: 'Fascinante juego de deducción matemática y lógica computacional analógica: interroga a un proto-ordenador de tarjetas perforadas para adivinar el código secreto antes que tus rivales.'
  },
  {
    names: ['res arcana'],
    title: 'Res Arcana',
    minPlayers: 2,
    maxPlayers: 4,
    durationMin: 45,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic4433604.jpg&w=600&output=jpg',
    description: 'Diseño magistral de Tom Lehmann: compite como un mago alquimista con solo 8 cartas en tu mazo transformando esencias elementales, dragones y artefactos para reclamar Lugares de Poder.'
  },
  {
    names: ['grand austria hotel'],
    title: 'Grand Austria Hotel',
    minPlayers: 2,
    maxPlayers: 4,
    durationMin: 90,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic2728442.jpg&w=600&output=jpg',
    description: 'Gestiona un lujoso hotel en la Viena de principios del siglo XX: sirve café vienés, tarta Strudel y vino a ilustres clientes para alojarlos en las habitaciones de tu prestigioso establecimiento.'
  },
  {
    names: ['twilight struggle'],
    title: 'Twilight Struggle',
    minPlayers: 2,
    maxPlayers: 2,
    durationMin: 180,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic163820.jpg&w=600&output=jpg',
    description: '#1 Legendario de BGG para 2 jugadores: simula la Guerra Fría entre Estados Unidos y la Unión Soviética mediante tensión geopolítica, crisis de los misiles, espionaje y la carrera espacial.'
  },
  {
    names: ['watergate'],
    title: 'Watergate',
    minPlayers: 2,
    maxPlayers: 2,
    durationMin: 45,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic4671409.jpg&w=600&output=jpg',
    description: 'Duelo político tenso y asimétrico: el periódico Washington Post intenta conectar evidencias con la Casa Blanca mientras la administración de Nixon intenta resistir hasta el final del mandato.'
  },
  {
    names: ['unmatched'],
    title: 'Unmatched: Battle of Legends',
    minPlayers: 2,
    maxPlayers: 4,
    durationMin: 30,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic4747209.jpg&w=600&output=jpg',
    description: 'Duelos tácticos de miniaturas y cartas donde personajes legendarios y de la cultura popular (Sherlock Holmes, Drácula, Alicia, Medusa, Bigfoot) combaten en arenas asimétricas.'
  },

  // --- CLÁSICOS MUNDIALES, GATEWAY Y ESTRATEGIA FAMILIAR ---
  {
    names: ['catan', 'los colonos de catan', 'colonos de catan', 'settlers of catan'],
    title: 'Catan',
    minPlayers: 3,
    maxPlayers: 4,
    durationMin: 75,
    image: 'https://wsrv.nl/?url=https://upload.wikimedia.org/wikipedia/en/a/a3/Catan-2015-boxart.jpg&w=600&output=jpg',
    description: 'Comercia, construye y coloniza la isla de Catán en este clásico mundial. Los jugadores compiten por obtener recursos (madera, trigo, ladrillo, lana y mineral) para erigir poblados, ciudades y caminos.'
  },
  {
    names: ['carcassonne', 'carcasone'],
    title: 'Carcassonne',
    minPlayers: 2,
    maxPlayers: 5,
    durationMin: 45,
    image: 'https://wsrv.nl/?url=https://upload.wikimedia.org/wikipedia/en/7/76/Carcassonne-game.jpg&w=600&output=jpg',
    description: 'Premio Spiel des Jahres. Juego imprescindible de colocación de losetas donde creas ciudades medievales amuralladas, monasterios, caminos y campos puntuando inteligentemente con tus seguidores (meeples).'
  },
  {
    names: ['ticket to ride', 'aventureros al tren'],
    title: 'Aventureros al Tren (Ticket to Ride)',
    minPlayers: 2,
    maxPlayers: 5,
    durationMin: 60,
    image: 'https://wsrv.nl/?url=https://upload.wikimedia.org/wikipedia/en/9/92/Ticket_to_Ride_Board_Game_Box_Cover.jpg&w=600&output=jpg',
    description: 'Aventura ferroviaria en la que recolectas cartas de vagones de tren para reclamar rutas férreas conectando ciudades clave a lo largo del mapa y cumpliendo tus billetes de destino.'
  },
  {
    names: ['ticket to ride europe', 'aventureros al tren europa'],
    title: 'Aventureros al Tren: Europa',
    minPlayers: 2,
    maxPlayers: 5,
    durationMin: 60,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic255152.jpg&w=600&output=jpg',
    description: 'La entrega favorita de Aventureros al Tren: recorre Europa desde Edimburgo hasta Constantinopla con túneles de montaña, ferris marítimos y estaciones ferroviarias.'
  },
  {
    names: ['azul'],
    title: 'Azul',
    minPlayers: 2,
    maxPlayers: 4,
    durationMin: 40,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/aPSHOC0Bi3ki2Av-RysaCQ__itemrep/img/pic3718275.jpg&w=600&output=jpg',
    description: 'Premio Spiel des Jahres. Diseña los hermosos azulejos del Palacio Real de Évora en Portugal seleccionando piezas de las fábricas sin desperdiciar material en un juego táctico brillante.'
  },
  {
    names: ['azul pabellon de verano', 'azul summer pavilion'],
    title: 'Azul: Pabellón de Verano',
    minPlayers: 2,
    maxPlayers: 4,
    durationMin: 45,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic4892461.jpg&w=600&output=jpg',
    description: 'La tercera entrega de la saga Azul: coloca losetas en forma de rombo en patrones de estrellas de colores reservando piezas estratégicas para rondas posteriores.'
  },
  {
    names: ['splendor', 'esplendor'],
    title: 'Splendor',
    minPlayers: 2,
    maxPlayers: 4,
    durationMin: 30,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/rwOMxx4qaoKSCmpkiZaPOg__itemrep/img/pic1904079.jpg&w=600&output=jpg',
    description: 'Rápido y adictivo juego de recolección de fichas pesadas de gemas y compra de cartas de desarrollo para atraer a nobles patrocinadores del Renacimiento.'
  },
  {
    names: ['splendor duel'],
    title: 'Splendor Duel',
    minPlayers: 2,
    maxPlayers: 2,
    durationMin: 30,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic6924878.jpg&w=600&output=jpg',
    description: 'Magistral adaptación exclusiva para 2 jugadores de Bruno Cathala: un tablero de gemas compartido, poderes especiales de cartas, perlas y 3 condiciones distintas de victoria.'
  },
  {
    names: ['7 wonders', 'seven wonders', '7 maravillas'],
    title: '7 Wonders',
    minPlayers: 2,
    maxPlayers: 7,
    durationMin: 30,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/35h9Za_VaJx6gBzA0PvP_g__itemrep/img/pic5545427.jpg&w=600&output=jpg',
    description: 'Dirige una de las 7 grandes ciudades del mundo antiguo mediante draft simultáneo de cartas: desarrolla tu ejército, ciencia, comercio y construye tu maravilla arquitectónica en 3 eras.'
  },
  {
    names: ['7 wonders duel'],
    title: '7 Wonders Duel',
    minPlayers: 2,
    maxPlayers: 2,
    durationMin: 30,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic2576399.jpg&w=600&output=jpg',
    description: 'Uno de los mejores juegos para 2 jugadores de todos los tiempos: selecciona cartas de una estructura piramidal para lograr supremacía militar, científica o civil.'
  },
  {
    names: ['dominion'],
    title: 'Dominion',
    minPlayers: 2,
    maxPlayers: 4,
    durationMin: 30,
    image: 'https://wsrv.nl/?url=https://upload.wikimedia.org/wikipedia/en/9/91/Dominion_game.jpg&w=600&output=jpg',
    description: 'El creador pionero del género de construcción de mazos (deck-building). Compra tesoros, aldeas y fortalezas en un mercado dinámico para forjar el reino más próspero.'
  },
  {
    names: ['kingdomino'],
    title: 'Kingdomino',
    minPlayers: 2,
    maxPlayers: 4,
    durationMin: 20,
    image: 'https://wsrv.nl/?url=https://upload.wikimedia.org/wikipedia/en/0/07/Kingdomino_game_box.jpg&w=600&output=jpg',
    description: 'Premio Spiel des Jahres. Construye un reino feudal conectando fichas tipo dominó de bosques, campos de trigo, minas y lagos puntuando con castillos y coronas en una cuadrícula de 5x5.'
  },
  {
    names: ['patchwork'],
    title: 'Patchwork',
    minPlayers: 2,
    maxPlayers: 2,
    durationMin: 30,
    image: 'https://wsrv.nl/?url=https://upload.wikimedia.org/wikipedia/en/7/77/Patchwork_board_game_box.jpg&w=600&output=jpg',
    description: 'Obra maestra de Uwe Rosenberg para 2 jugadores: compra retales de tela con forma de Tetris usando botones y tiempo para tejer la mejor colcha en tu tablero personal.'
  },
  {
    names: ['jaipur'],
    title: 'Jaipur',
    minPlayers: 2,
    maxPlayers: 2,
    durationMin: 30,
    image: 'https://wsrv.nl/?url=https://upload.wikimedia.org/wikipedia/en/6/69/Jaipur_board_game_box.jpg&w=600&output=jpg',
    description: 'El mejor duelo comercial para 2 jugadores: sé el comerciante personal del Marajá comprando e intercambiando telas, especias, oro, joyas y camellos en el mercado indio.'
  },
  {
    names: ['pandemic', 'pandemia'],
    title: 'Pandemic',
    minPlayers: 2,
    maxPlayers: 4,
    durationMin: 45,
    image: 'https://wsrv.nl/?url=https://upload.wikimedia.org/wikipedia/en/a/ad/Pandemic_game.jpg&w=600&output=jpg',
    description: 'El clásico cooperativo de contención de plagas donde ustedes son miembros de un equipo de élite que viajan por el mundo erradicando cuatro enfermedades mortales.'
  },
  {
    names: ['sagrada'],
    title: 'Sagrada',
    minPlayers: 1,
    maxPlayers: 4,
    durationMin: 40,
    image: 'https://wsrv.nl/?url=https://upload.wikimedia.org/wikipedia/en/7/7b/Sagrada_board_game_box.jpg&w=600&output=jpg',
    description: 'Construye una hermosa vidriera en la Sagrada Familia de Barcelona eligiendo dados translúcidos de colores respetando restricciones de color y brillo en tu ventana.'
  },
  {
    names: ['small world'],
    title: 'Small World',
    minPlayers: 2,
    maxPlayers: 5,
    durationMin: 60,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic417405.jpg&w=600&output=jpg',
    description: 'Un mundo fantástico demasiado pequeño para todos: combina razas (enanos, zombis, esqueletos) con poderes mágicos especiales y pon tus pueblos en declive para conquistar territorios.'
  },

  // --- PARTY GAMES, SOCIAL DEDUCTION Y JUEGOS DE CARTAS RÁPIDOS ---
  {
    names: ['codenames', 'codigo secreto', 'código secreto'],
    title: 'Código Secreto (Codenames)',
    minPlayers: 4,
    maxPlayers: 8,
    durationMin: 20,
    image: 'https://wsrv.nl/?url=https://upload.wikimedia.org/wikipedia/en/9/96/Codenames_Board_Game_Box_Cover.jpg&w=600&output=jpg',
    description: 'Dos jefes de espías conocen la identidad secreta de 25 agentes en clave y deben dar pistas de una sola palabra para que sus compañeros contacten a todos sus espías antes del asesino.'
  },
  {
    names: ['dixit'],
    title: 'Dixit',
    minPlayers: 3,
    maxPlayers: 8,
    durationMin: 35,
    image: 'https://wsrv.nl/?url=https://upload.wikimedia.org/wikipedia/en/1/1b/Dixit_board_game_box_cover.jpg&w=600&output=jpg',
    description: 'Premio Spiel des Jahres. Juego poético de creatividad y deducción donde el narrador da una pista enigmática sobre una carta ilustrada y los demás eligen cartas que coincidan para engañar y puntuar.'
  },
  {
    names: ['just one'],
    title: 'Just One',
    minPlayers: 3,
    maxPlayers: 7,
    durationMin: 20,
    image: 'https://wsrv.nl/?url=https://upload.wikimedia.org/wikipedia/en/e/e4/Just_One_game_box.jpg&w=600&output=jpg',
    description: 'Premio Spiel des Jahres. Cooperativo de palabras donde todos escriben en secreto una pista para ayudar al jugador activo, pero si dos pistas se repiten quedan anuladas.'
  },
  {
    names: ['decrypto'],
    title: 'Decrypto',
    minPlayers: 3,
    maxPlayers: 8,
    durationMin: 30,
    image: 'https://wsrv.nl/?url=https://upload.wikimedia.org/wikipedia/en/7/77/Decrypto_board_game_box.jpg&w=600&output=jpg',
    description: 'Genial juego de espionaje y códigos secretos por equipos: transmite códigos numéricos a tus compañeros con pistas ingeniosas sin que el equipo rival intercepte el mensaje.'
  },
  {
    names: ['the mind'],
    title: 'The Mind',
    minPlayers: 2,
    maxPlayers: 4,
    durationMin: 20,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic4118290.png&w=600&output=jpg',
    description: 'Experimento telepático en forma de juego cooperativo. Los jugadores deben colocar sus cartas numeradas en orden ascendente sin decir una sola palabra ni comunicarse por señas.'
  },
  {
    names: ['the crew', 'the crew quest for planet nine', 'la tripulacion'],
    title: 'La Tripulación: En Busca del Noveno Planeta',
    minPlayers: 2,
    maxPlayers: 5,
    durationMin: 20,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic4815491.jpg&w=600&output=jpg',
    description: 'Premio Kennerspiel des Jahres. Revolucionario juego de bazas cooperativo con 50 misiones espaciales donde la comunicación está fuertemente restringida.'
  },
  {
    names: ['the crew mission deep sea', 'la tripulacion mision submarina'],
    title: 'La Tripulación: Misión Submarina',
    minPlayers: 2,
    maxPlayers: 5,
    durationMin: 20,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic5758252.jpg&w=600&output=jpg',
    description: 'La secuela de La Tripulación en las profundidades del océano con cartas de tareas de dificultad variable para una rejugabilidad infinita.'
  },
  {
    names: ['skull'],
    title: 'Skull',
    minPlayers: 3,
    maxPlayers: 6,
    durationMin: 30,
    image: 'https://wsrv.nl/?url=https://upload.wikimedia.org/wikipedia/en/c/cb/Skull_game_box.jpg&w=600&output=jpg',
    description: 'El juego supremo de faroleo y psicología: coloca rosas o calaveras boca abajo y reta a los demás a revelar cartas sin toparse con una calavera.'
  },
  {
    names: ['secret hitler'],
    title: 'Secret Hitler',
    minPlayers: 5,
    maxPlayers: 10,
    durationMin: 45,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic3408544.jpg&w=600&output=jpg',
    description: 'Juego de deducción social, identidades ocultas y traición política ambientado en los años 30. Los liberales deben promulgar leyes democráticas o desenmascarar a los fascistas.'
  },
  {
    names: ['the resistance avalon', 'avalon'],
    title: 'La Resistencia: Ávalon',
    minPlayers: 5,
    maxPlayers: 10,
    durationMin: 30,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic1398895.jpg&w=600&output=jpg',
    description: 'Batalla entre el bien y el mal en la corte del Rey Arturo: los leales sirvientes deben completar misiones santas mientras los esbirros de Mordred sabotean en secreto.'
  },
  {
    names: ['coup'],
    title: 'Coup',
    minPlayers: 2,
    maxPlayers: 6,
    durationMin: 15,
    image: 'https://wsrv.nl/?url=https://upload.wikimedia.org/wikipedia/en/e/e9/Coup_card_game_box.jpg&w=600&output=jpg',
    description: 'Juego rápido de identidades ocultas, faroleo y engaño. Manipula la influencia del Duque, Asesino, Capitán, Condesa y Embajador para ser el último superviviente.'
  },
  {
    names: ['love letter'],
    title: 'Love Letter',
    minPlayers: 2,
    maxPlayers: 6,
    durationMin: 20,
    image: 'https://wsrv.nl/?url=https://upload.wikimedia.org/wikipedia/en/9/91/Love_Letter_card_game_box.jpg&w=600&output=jpg',
    description: 'Juego maestro de deducción con solo 16 cartas donde usas los sirvientes, caballeros y la guardia del palacio para entregar tu carta de amor a la Princesa.'
  },
  {
    names: ['bang', 'bang!'],
    title: 'Bang!',
    minPlayers: 4,
    maxPlayers: 7,
    durationMin: 40,
    image: 'https://wsrv.nl/?url=https://upload.wikimedia.org/wikipedia/en/e/e8/Bang_card_game.jpg&w=600&output=jpg',
    description: 'Duelo en el Salvaje Oeste con roles secretos: el Sheriff y sus Alguaciles contra los Forajidos y el traicionero Renegado en un tiroteo con cartas.'
  },
  {
    names: ['sushi go', 'sushi go!'],
    title: 'Sushi Go!',
    minPlayers: 2,
    maxPlayers: 5,
    durationMin: 15,
    image: 'https://wsrv.nl/?url=https://upload.wikimedia.org/wikipedia/en/0/0e/Sushi_Go_box.jpg&w=600&output=jpg',
    description: 'Rápido juego de draft de cartas donde seleccionas las mejores combinaciones de sushi, sashimi, nigiri y wasabi mientras el menú circula por la mesa.'
  },
  {
    names: ['sushi go party', 'sushi go party!'],
    title: 'Sushi Go Party!',
    minPlayers: 2,
    maxPlayers: 8,
    durationMin: 20,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic3026362.jpg&w=600&output=jpg',
    description: 'Edición ampliada en caja metálica para hasta 8 jugadores con menús personalizables con edamame, anguila, sake y postres especiales.'
  },
  {
    names: ['exploding kittens'],
    title: 'Exploding Kittens',
    minPlayers: 2,
    maxPlayers: 5,
    durationMin: 15,
    image: 'https://wsrv.nl/?url=https://upload.wikimedia.org/wikipedia/en/7/77/Exploding_Kittens_box.jpg&w=600&output=jpg',
    description: 'Divertida versión gatuna y caótica de la ruleta rusa. Los jugadores roban cartas hasta que alguien saca un Exploding Kitten y explota, a menos que tenga un puntero láser o sándwich de menta.'
  },
  {
    names: ['unstable unicorns'],
    title: 'Unstable Unicorns',
    minPlayers: 2,
    maxPlayers: 8,
    durationMin: 45,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic3715694.jpg&w=600&output=jpg',
    description: 'Construye un ejército de 7 unicornios mágicos en tu establo mientras traicionas y destruyes los unicornios de tus amigos con cartas relámpago.'
  },
  {
    names: ['taco gato cabra queso pizza', 'taco gato', 'taco cat goat cheese pizza'],
    title: 'Taco Gato Cabra Queso Pizza',
    minPlayers: 2,
    maxPlayers: 8,
    durationMin: 10,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic4738539.jpg&w=600&output=jpg',
    description: 'Adrenalina pura y reflejos fulgurantes: di la palabra en orden mientras bajas cartas. ¡Si coincide con la carta en la mesa, sé el primero en palmotear el mazo central!'
  },
  {
    names: ['virus', 'virus!'],
    title: 'Virus!',
    minPlayers: 2,
    maxPlayers: 6,
    durationMin: 20,
    image: 'https://wsrv.nl/?url=https://upload.wikimedia.org/wikipedia/en/8/89/Virus_card_game_box.jpg&w=600&output=jpg',
    description: 'Fenómeno de cartas en español: sé el primero en aislar un cuerpo con 4 órganos sanos mientras infectas y extirpas los órganos de tus rivales con virus.'
  },
  {
    names: ['virus 2', 'virus! 2 evolution'],
    title: 'Virus! 2 Evolution',
    minPlayers: 2,
    maxPlayers: 6,
    durationMin: 20,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic4253393.jpg&w=600&output=jpg',
    description: 'La expansión del aclamado Virus!: virus mutados más resistentes, órganos de prueba y vacunas experimentales para llevar el sabotaje al siguiente nivel.'
  },
  {
    names: ['dobble', 'spot it', 'spot it!'],
    title: 'Dobble (Spot It!)',
    minPlayers: 2,
    maxPlayers: 8,
    durationMin: 15,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic1049293.jpg&w=600&output=jpg',
    description: '55 cartas con 8 símbolos cada una. Entre dos cartas cualesquiera siempre hay exactamente un símbolo idéntico: sé el más veloz en identificarlo y nombrarlo.'
  },
  {
    names: ['fantasma blitz', 'ghost blitz'],
    title: 'Fantasma Blitz',
    minPlayers: 2,
    maxPlayers: 8,
    durationMin: 20,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic941865.jpg&w=600&output=jpg',
    description: 'Juego de reflejos y agilidad mental: atrapa el objeto de madera que coincida en forma y color, o aquel que no tenga ni su color ni su forma en la carta revelada.'
  },
  {
    names: ['jungle speed'],
    title: 'Jungle Speed',
    minPlayers: 2,
    maxPlayers: 10,
    durationMin: 15,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic12345.jpg&w=600&output=jpg',
    description: 'Observa las formas geométricas idénticas y sé el primero en abalanzarte para agarrar el tótem de madera del centro de la mesa.'
  },
  {
    names: ['cortex', 'cortex challenge'],
    title: 'Cortex Challenge',
    minPlayers: 2,
    maxPlayers: 6,
    durationMin: 15,
    image: 'https://wsrv.nl/?url=https://upload.wikimedia.org/wikipedia/en/b/b2/Cortex_Challenge_box.jpg&w=600&output=jpg',
    description: 'Juego rápido de agilidad mental que pone a prueba memoria, coordinación, laberintos, razonamiento y percepción táctil con cartas texturadas.'
  },
  {
    names: ['camel up'],
    title: 'Camel Up',
    minPlayers: 3,
    maxPlayers: 8,
    durationMin: 30,
    image: 'https://wsrv.nl/?url=https://upload.wikimedia.org/wikipedia/en/2/23/Camel_Up_box.jpg&w=600&output=jpg',
    description: 'Premio Spiel des Jahres. Disparatada y caótica carrera de camellos alrededor de una pirámide donde los camellos se apilan unos encima de otros mientras tú apuestas.'
  },
  {
    names: ['colt express'],
    title: 'Colt Express',
    minPlayers: 2,
    maxPlayers: 6,
    durationMin: 40,
    image: 'https://wsrv.nl/?url=https://upload.wikimedia.org/wikipedia/en/0/07/Colt_Express_box.jpg&w=600&output=jpg',
    description: 'Premio Spiel des Jahres. Juego de programación en un tren 3D del Lejano Oeste donde bandidos roban maletines, disparan y esquivan al sheriff.'
  },
  {
    names: ['radlands'],
    title: 'Radlands',
    minPlayers: 2,
    maxPlayers: 2,
    durationMin: 30,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic5896324.jpg&w=600&output=jpg',
    description: 'Duelo postapocalíptico de cartas ultra-competitivo: gestiona tus recursos de agua para desplegar punks, mutantes y proteger tus tres campamentos de la destrucción.'
  },
  {
    names: ['mindbug'],
    title: 'Mindbug: First Contact',
    minPlayers: 2,
    maxPlayers: 2,
    durationMin: 20,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic6510349.jpg&w=600&output=jpg',
    description: 'Diseñado por Richard Garfield: invoca criaturas híbridas colosales, pero ten cuidado, tu oponente tiene 2 Mindbugs para robarte tus mejores monstruos.'
  },
  {
    names: ['sea salt and paper', 'sea salt & paper'],
    title: 'Sea Salt & Paper',
    minPlayers: 2,
    maxPlayers: 4,
    durationMin: 30,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic7053324.jpg&w=600&output=jpg',
    description: 'Poético juego de cartas con ilustraciones de figuras reales de origami: crea combos de sirenas, pingüinos y barcos y arriésgate con la última oportunidad para puntuar.'
  },
  {
    names: ['faraway'],
    title: 'Faraway',
    minPlayers: 2,
    maxPlayers: 6,
    durationMin: 25,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic7708580.png&w=600&output=jpg',
    description: 'Sensación mundial del 2024: juega 8 cartas en tu viaje de ida a través de un continente misterioso y puntúalas en orden inverso durante el viaje de vuelta.'
  },
  {
    names: ['trio'],
    title: 'Trio',
    minPlayers: 3,
    maxPlayers: 6,
    durationMin: 15,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic6924880.jpg&w=600&output=jpg',
    description: 'Juego de deducción y memoria de cartas: descubre las cartas más altas o más bajas de las manos de tus rivales para encontrar tríos idénticos.'
  },
  {
    names: ['scout'],
    title: 'Scout',
    minPlayers: 3,
    maxPlayers: 5,
    durationMin: 20,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic5545428.jpg&w=600&output=jpg',
    description: 'Premio nominado al Spiel des Jahres: no puedes reordenar las cartas de tu mano. Ficha artistas de circo para crear escaleras y combinaciones imbatibles.'
  },
  {
    names: ['skull king'],
    title: 'Skull King',
    minPlayers: 2,
    maxPlayers: 8,
    durationMin: 30,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic255153.jpg&w=600&output=jpg',
    description: 'El juego de bazas pirata más emocionante: apuesta cuántas bazas vas a ganar exactamente en cada ronda y usa sirenas, piratas y al temible Skull King.'
  },
  {
    names: ['harmonies'],
    title: 'Harmonies',
    minPlayers: 1,
    maxPlayers: 4,
    durationMin: 30,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic7986066.jpg&w=600&output=jpg',
    description: 'Construye paisajes 3D colocando fichas de ríos, montañas, árboles y edificios para crear los hábitats perfectos donde atraer a los animales salvajes.'
  },
  {
    names: ['sky team'],
    title: 'Sky Team',
    minPlayers: 2,
    maxPlayers: 2,
    durationMin: 20,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic7574769.jpg&w=600&output=jpg',
    description: 'Ganador del Spiel des Jahres 2024. Cooperativo exclusivo para 2 jugadores: asuman el rol de Piloto y Copiloto asignando dados en silencio para aterrizar un avión de pasajeros.'
  },
  {
    names: ['dorfromantik', 'dorfromantik the board game'],
    title: 'Dorfromantik: El Juego de Mesa',
    minPlayers: 1,
    maxPlayers: 6,
    durationMin: 45,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic6924881.jpg&w=600&output=jpg',
    description: 'Ganador del Spiel des Jahres 2023. Relajante juego cooperativo de colocación de losetas hexagonales de bosques, aldeas, ríos y vías de tren desbloqueando contenido de cajas secretas.'
  },
  {
    names: ['challengers', 'challengers!'],
    title: 'Challengers!',
    minPlayers: 1,
    maxPlayers: 8,
    durationMin: 45,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic6860058.jpg&w=600&output=jpg',
    description: 'Ganador del Kennerspiel des Jahres 2023. Torneo de capturar la bandera tipo auto-battler por rondas simultáneas donde mejoras tu mazo de personajes extravagantes.'
  },
  {
    names: ['forest shuffle', 'bosque mixto'],
    title: 'Bosque Mixto (Forest Shuffle)',
    minPlayers: 2,
    maxPlayers: 5,
    durationMin: 60,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic7574770.jpg&w=600&output=jpg',
    description: 'Planta árboles en tu bosque y alójales fauna y flora compartida (mariposas, ciervos, hongos y murciélagos) activando sinergias ecológicas para crear el bioma más armónico.'
  },
  {
    names: ['mysterium'],
    title: 'Mysterium',
    minPlayers: 2,
    maxPlayers: 7,
    durationMin: 45,
    image: 'https://wsrv.nl/?url=https://upload.wikimedia.org/wikipedia/en/a/a1/Mysterium_game_box.jpg&w=600&output=jpg',
    description: 'Cooperativo de misterio donde un jugador hace de fantasma amnésico enviando visiones ilustradas a los médiums para resolver su asesinato antes del amanecer.'
  },
  {
    names: ['dead of winter'],
    title: 'Dead of Winter: A Crossroads Game',
    minPlayers: 2,
    maxPlayers: 5,
    durationMin: 100,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic2107481.jpg&w=600&output=jpg',
    description: 'Apocalipsis zombi y supervivencia psicológica: los supervivientes deben superar un duro invierno en la colonia mientras enfrentan cartas de encrucijada y un posible traidor.'
  },
  {
    names: ['zombicide'],
    title: 'Zombicide (Segunda Edición)',
    minPlayers: 1,
    maxPlayers: 6,
    durationMin: 60,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic5100692.jpg&w=600&output=jpg',
    description: 'Juego cooperativo frenético con miniaturas donde un grupo de supervivientes busca armas, sube de nivel matando hordas de zombis y completa misiones en la ciudad.'
  },
  {
    names: ['cthulhu death may die', 'death may die'],
    title: 'Cthulhu: Death May Die',
    minPlayers: 1,
    maxPlayers: 5,
    durationMin: 90,
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic4343169.jpg&w=600&output=jpg',
    description: 'Diseñado por Rob Daviau y Eric Lang: no intentas evitar que el Primigenio despierte, ¡lo invocas a propósito para destruirlo en un combate cinematográfico desquiciado!'
  },
  {
    names: ['king of tokyo'],
    title: 'King of Tokyo',
    minPlayers: 2,
    maxPlayers: 6,
    durationMin: 30,
    image: 'https://wsrv.nl/?url=https://upload.wikimedia.org/wikipedia/en/a/a2/King_of_Tokyo_box.jpg&w=600&output=jpg',
    description: 'Monstruos gigantes, robots alienígenas y mechas destruyendo la ciudad de Tokio tirando dados para atacar, curarse y comprar cartas de superpoderes.'
  },
  {
    names: ['munchkin'],
    title: 'Munchkin',
    minPlayers: 3,
    maxPlayers: 6,
    durationMin: 60,
    image: 'https://wsrv.nl/?url=https://upload.wikimedia.org/wikipedia/en/d/da/Munchkin_box_cover.jpg&w=600&output=jpg',
    description: 'Divertida parodia de mazmorras y rol. Mata monstruos, roba tesoros ridículos, apuñala a tus amigos por la espalda y sé el primero en alcanzar el nivel 10.'
  },
  {
    names: ['ciudadelas', 'citadels'],
    title: 'Ciudadelas (Citadels)',
    minPlayers: 2,
    maxPlayers: 8,
    durationMin: 60,
    image: 'https://wsrv.nl/?url=https://upload.wikimedia.org/wikipedia/en/8/87/Citadels_box.jpg&w=600&output=jpg',
    description: 'Clásico de roles secretos y selección de personajes medievales (asesino, ladrón, rey, mago, mercader) donde compites construyendo los distritos más prestigiosos.'
  },
  {
    names: ['century spice road', 'la ruta de las especias'],
    title: 'Century: La Ruta de las Especias',
    minPlayers: 2,
    maxPlayers: 5,
    durationMin: 45,
    image: 'https://wsrv.nl/?url=https://upload.wikimedia.org/wikipedia/en/4/4b/Century_Spice_Road_box.jpg&w=600&output=jpg',
    description: 'Juego de construcción de rutas mercantiles donde recolectas, mejoras e intercambias cúrcuma, azafrán, cardamomo y canela para cumplir lucrativas órdenes.'
  },
  {
    names: ['clue', 'cluedo'],
    title: 'Clue (Cluedo)',
    minPlayers: 2,
    maxPlayers: 6,
    durationMin: 45,
    image: 'https://wsrv.nl/?url=https://upload.wikimedia.org/wikipedia/en/a/a4/Cluedo_box_art.jpg&w=600&output=jpg',
    description: 'El legendario juego de misterio: deduce quién asesinó al anfitrión en la mansión, en qué habitación ocurrió y cuál fue el arma homicida descartando pistas metódicamente.'
  },
  {
    names: ['monopoly', 'monopolio'],
    title: 'Monopoly',
    minPlayers: 2,
    maxPlayers: 6,
    durationMin: 90,
    image: 'https://wsrv.nl/?url=https://upload.wikimedia.org/wikipedia/en/d/dc/Monopoly_board_game_box_cover.jpg&w=600&output=jpg',
    description: 'El clásico juego de bienes raíces. Compra calles, edifica casas y hoteles y cobra alquiler a tus rivales hasta llevarlos a la quiebra total.'
  },
  {
    names: ['risk'],
    title: 'Risk',
    minPlayers: 2,
    maxPlayers: 6,
    durationMin: 120,
    image: 'https://wsrv.nl/?url=https://upload.wikimedia.org/wikipedia/en/3/36/Risk_board_game_cover.jpg&w=600&output=jpg',
    description: 'El clásico de conquista militar mundial: despliega tus ejércitos, planea invasiones entre continentes y tira dados para dominar el planeta.'
  },
  {
    names: ['scrabble'],
    title: 'Scrabble',
    minPlayers: 2,
    maxPlayers: 4,
    durationMin: 60,
    image: 'https://wsrv.nl/?url=https://upload.wikimedia.org/wikipedia/en/0/05/Scrabble_Box.jpg&w=600&output=jpg',
    description: 'El juego de palabras cruzadas por excelencia: forma palabras sobre el tablero aprovechando casillas de doble y triple puntuación de letra y palabra.'
  },
  {
    names: ['rummikub'],
    title: 'Rummikub',
    minPlayers: 2,
    maxPlayers: 4,
    durationMin: 45,
    image: 'https://wsrv.nl/?url=https://upload.wikimedia.org/wikipedia/en/2/23/Rummikub_box.jpg&w=600&output=jpg',
    description: 'Clásico de fichas numéricas: forma grupos de números iguales o escaleras del mismo color manipulando y reorganizando las combinaciones de la mesa.'
  },
  {
    names: ['uno'],
    title: 'Uno',
    minPlayers: 2,
    maxPlayers: 10,
    durationMin: 15,
    image: 'https://wsrv.nl/?url=https://upload.wikimedia.org/wikipedia/commons/f/f9/UNO_Logo.svg&w=600&output=jpg',
    description: 'El juego de cartas familiar más famoso del mundo: haz coincidir colores y números y castiga a tus rivales con cartas de Toma 4 y Cambio de Sentido.'
  },
  {
    names: ['jenga'],
    title: 'Jenga',
    minPlayers: 1,
    maxPlayers: 8,
    durationMin: 15,
    image: 'https://wsrv.nl/?url=https://upload.wikimedia.org/wikipedia/commons/e/ec/Jenga_game_in_progress.jpg&w=600&output=jpg',
    description: 'Pon a prueba tu pulso y nervios de acero: retira bloques de madera de los pisos inferiores y colócalos en la cima sin derribar la torre.'
  }
];

// Clean and unwrap all catalog images to direct clean HTTPS URLs
POPULAR_GAMES_CATALOG.forEach(g => {
  g.image = getSafeImageUrl(g.image);
});

const DEFAULT_GAMES = [
  {
    id: 'game_catan',
    title: 'Catan',
    minPlayers: 3,
    maxPlayers: 4,
    durationMin: 75,
    ownerId: 'u1',
    image: 'https://wsrv.nl/?url=https://upload.wikimedia.org/wikipedia/en/7/77/Catan_Box_Art.jpg&w=600&output=jpg',
    summary: 'Comercia, construye y coloniza la isla de Catan con materias primas y poblados.',
    description: 'El clásico moderno de negociación y gestión de recursos: coloniza la isla de Catan recolectando madera, arcilla, trigo, ovejas y mineral. Comercia con tus compañeros de mesa y construye carreteras, poblados y ciudades para alcanzar los 10 puntos de victoria.',
    createdAt: '2024-01-01T00:00:00.000Z'
  },
  {
    id: 'game_carcassonne',
    title: 'Carcassonne',
    minPlayers: 2,
    maxPlayers: 5,
    durationMin: 45,
    ownerId: 'u1',
    image: 'https://wsrv.nl/?url=https://upload.wikimedia.org/wikipedia/en/7/76/Carcassonne_box.jpg&w=600&output=jpg',
    summary: 'Coloca losetas de caminos, ciudades fortificadas y monasterios con tus meeples.',
    description: 'Obra maestra de colocación de losetas en el sur de Francia medieval: forma el mapa turno a turno creando caminos, abadías y castillos amurallados desplegando a tus seguidores estratégicamente.',
    createdAt: '2024-01-01T00:00:00.000Z'
  },
  {
    id: 'game_dixit',
    title: 'Dixit',
    minPlayers: 3,
    maxPlayers: 8,
    durationMin: 35,
    ownerId: 'u1',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Dixit_game_0001.jpg/500px-Dixit_game_0001.jpg',
    summary: 'Juego poético de creatividad, pistas enigmáticas y deducción con bellas cartas ilustradas.',
    description: 'Premio Spiel des Jahres. Juego poético de creatividad y deducción donde el narrador da una pista enigmática sobre una carta ilustrada y los demás eligen cartas que coincidan para engañar y puntuar.',
    createdAt: '2024-01-01T00:00:00.000Z'
  },
  {
    id: 'game_terraforming_mars',
    title: 'Terraforming Mars',
    minPlayers: 1,
    maxPlayers: 5,
    durationMin: 120,
    ownerId: 'u1',
    image: 'https://upload.wikimedia.org/wikipedia/en/f/f0/Terraforming_Mars_board_game_box_cover.jpg',
    summary: 'Megacorporaciones transformando Marte: eleva temperatura, oxígeno y océanos con motores de cartas.',
    description: 'Megacorporaciones compitiendo por hacer habitable el planeta rojo: eleva la temperatura, el nivel de oxígeno y los océanos mientras gestionas proyectos científicos colosales mediante construcción de motores de cartas.',
    createdAt: '2024-01-01T00:00:00.000Z'
  },
  {
    id: 'game_seti',
    title: 'SETI: Search for Extraterrestrial Intelligence',
    minPlayers: 1,
    maxPlayers: 4,
    durationMin: 150,
    ownerId: 'u1',
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/3q1jO_L3m9uY1f8K4RzM_g__itemrep/img/3m37P9vE5c9Z74F5ePq_WvKj_4s=/fit-in/500x500/filters:strip_icc()/pic7983637.png&w=600&output=jpg',
    summary: 'Lidera una agencia espacial explorando el sistema solar y buscando señales alienígenas.',
    description: 'Juego de estrategia científica espacial de Tomáš Holek. Lidera una agencia espacial explorando el sistema solar, enviando sondas a planetas y lunas, analizando señales de radio y buscando rastros de vida extraterrestre.',
    createdAt: '2024-01-01T00:00:00.000Z'
  },
  {
    id: 'game_brass_birmingham',
    title: 'Brass: Birmingham',
    minPlayers: 2,
    maxPlayers: 4,
    durationMin: 120,
    ownerId: 'u1',
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/x3zxjr-Vw5woU6ZBoQ2A_g__itemrep/img/pic3490053.jpg&w=600&output=jpg',
    summary: 'Estrategia económica profunda durante la Revolución Industrial británica: canales, trenes e industrias.',
    description: '#1 Histórico en el ranking mundial de BGG. Estrategia económica e industrial profunda en la Inglaterra de la Revolución Industrial: construye canales, ferrocarriles, fábricas de algodón, cervecerías y minas de carbón.',
    createdAt: '2024-01-01T00:00:00.000Z'
  },
  {
    id: 'game_nemesis',
    title: 'Nemesis',
    minPlayers: 1,
    maxPlayers: 5,
    durationMin: 120,
    ownerId: 'u1',
    image: 'https://wsrv.nl/?url=https://cf.geekdo-images.com/pic417405.jpg&w=600&output=jpg',
    summary: 'Supervivencia y ciencia ficción cinematográfica a bordo de una nave infestada de intrusos alienígenas.',
    description: 'Tensa experiencia de supervivencia espacial semi-cooperativa: despiertas de la hibernación en una nave dañada infestada de criaturas hostiles, mientras cada tripulante persigue sus propios objetivos ocultos.',
    createdAt: '2024-01-01T00:00:00.000Z'
  }
];

const DEFAULT_SESSIONS = [];

// URL de Google Apps Script compartida por defecto para todo el club (opcional)
const CLUB_DEFAULT_GSHEET_URL = 'https://script.google.com/macros/s/AKfycbxNSwbeR5Jdy9bP0pSHLqyka9unTXdj4fchIA4vI9r3WbrFzKx2qizxLkZBculCXm0P/exec';

// Decoupled DB Layer (Siempre conectado a Google Sheets en la nube)
const db = {
  isCloudOnline: false,
  getGSheetUrl() {
    const saved = localStorage.getItem('bg_gsheet_url');
    // Si tenía guardada la URL anterior, migrar automáticamente a la nueva
    if (saved && saved.includes('AKfycbxJmP5-FBNZ66z7fU3')) {
      localStorage.setItem('bg_gsheet_url', CLUB_DEFAULT_GSHEET_URL);
      return CLUB_DEFAULT_GSHEET_URL;
    }
    return saved || CLUB_DEFAULT_GSHEET_URL;
  },
  setGSheetUrl(url) {
    if (url && typeof url === 'string' && url.trim().startsWith('https://script.google.com/macros/s/')) {
      localStorage.setItem('bg_gsheet_url', url.trim());
    }
  },
  getFriends() {
    try {
      const raw = localStorage.getItem('bg_friends');
      let friends = raw ? JSON.parse(raw) : DEFAULT_FRIENDS;
      if (Array.isArray(friends) && friends.length > 0) {
        return friends.filter(f => f && typeof f === 'object').map(f => ({
          ...f,
          name: f.name ? String(f.name).trim() : 'Jugador',
          phone: f.phone || (f.id === 'u1' ? '999999999' : ''),
          pin: f.pin || '1234',
          role: f.role || (f.id === 'u1' ? 'admin' : 'member'),
          whatsappGroupLink: f.whatsappGroupLink || (f.id === 'u1' ? localStorage.getItem('bg_whatsapp_group_link') || '' : '')
        }));
      }
    } catch (e) {}
    return DEFAULT_FRIENDS;
  },
  saveFriends(f) {
    localStorage.setItem('bg_friends', JSON.stringify(f));
    this.pushToGoogleSheets();
  },
  getGames() {
    try {
      const raw = localStorage.getItem('bg_games');
      let games = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(games) || games.length === 0) {
        // 1. Intentar recuperar desde el respaldo local persistente
        try {
          const bkp = localStorage.getItem('bg_games_backup');
          if (bkp) games = JSON.parse(bkp);
        } catch (e) {}
      }
      // 2. Si todavía está vacío, restaurar automáticamente con los juegos oficiales del club
      if (!Array.isArray(games) || games.length === 0) {
        games = DEFAULT_GAMES.map(g => ({ ...g }));
        localStorage.setItem('bg_games', JSON.stringify(games));
        localStorage.setItem('bg_games_backup', JSON.stringify(games));
      }
      let deleted = [];
      try { deleted = JSON.parse(localStorage.getItem('bg_deleted_games') || '[]'); } catch (e) {}
      return games
        .filter(g => g && g.id && !deleted.includes(g.id))
        .map(g => {
          let maxP = parseInt(g.maxPlayers) || 4;
          if (g.title && /brass/i.test(g.title) && maxP < 4) {
            maxP = 4;
          }
          return {
            ...g,
            summary: g.summary || '',
            minPlayers: parseInt(g.minPlayers) || 2,
            maxPlayers: maxP,
            durationMin: parseInt(g.durationMin) || 60,
            image: getSafeImageUrl(g.image)
          };
        });
    } catch (e) {
      return DEFAULT_GAMES.map(g => ({ ...g }));
    }
  },
  saveGames(g) {
    if (Array.isArray(g)) {
      localStorage.setItem('bg_games', JSON.stringify(g));
      if (g.length > 0) {
        localStorage.setItem('bg_games_backup', JSON.stringify(g));
      }
    }
    this.pushToGoogleSheets();
  },
  getSessions() {
    try {
      const raw = localStorage.getItem('bg_sessions');
      let sessions = raw ? JSON.parse(raw) : DEFAULT_SESSIONS;
      if (!Array.isArray(sessions)) sessions = DEFAULT_SESSIONS;
      let deleted = [];
      try { deleted = JSON.parse(localStorage.getItem('bg_deleted_sessions') || '[]'); } catch (e) {}
      const friends = this.getFriends() || [];
      const araghon = friends.find(f => /araghon/i.test(f.name));
      const jhosep = friends.find(f => /jhosep/i.test(f.name));
      const elvis = friends.find(f => /elvis/i.test(f.name)) || friends.find(f => f.id === 'u1');

      return sessions
        .filter(s => s && !deleted.includes(s.id))
        .map(s => {
          let att = s.attendees;
          if (typeof att === 'string') {
            try { att = JSON.parse(att); } catch (e) { att = []; }
          }
          if (!Array.isArray(att)) att = [];

          // Sanitizar y deduplicar asistentes eliminando duplicados por friendId y fantasmas
          const cleanAtt = [];
          const seen = new Set();
          att.forEach(a => {
            if (a && a.friendId && (!friends.length || friends.some(fr => fr.id === a.friendId))) {
              if (!seen.has(a.friendId)) {
                seen.add(a.friendId);
                cleanAtt.push(a);
              }
            }
          });

          let secondPlaceId = s.secondPlaceId || '';
          let thirdPlaceId = s.thirdPlaceId || '';
          let gameWeight = s.gameWeight || '';
          let resultNotes = s.resultNotes || '';
          let firstPlaceScore = s.firstPlaceScore || '';
          let secondPlaceScore = s.secondPlaceScore || '';
          let thirdPlaceScore = s.thirdPlaceScore || '';
          let coopOutcome = s.coopOutcome || '';
          let coopScore = s.coopScore || '';

          // Desempaquetar _results preservados dentro de attendees si venía de Google Sheets
          const resMeta = cleanAtt.find(a => a && a._results)?._results;
          if (resMeta) {
            if (!secondPlaceId && resMeta.secondPlaceId) secondPlaceId = resMeta.secondPlaceId;
            if (!thirdPlaceId && resMeta.thirdPlaceId) thirdPlaceId = resMeta.thirdPlaceId;
            if (!gameWeight && resMeta.gameWeight) gameWeight = resMeta.gameWeight;
            if (!resultNotes && resMeta.resultNotes) resultNotes = resMeta.resultNotes;
            if (!firstPlaceScore && resMeta.firstPlaceScore) firstPlaceScore = resMeta.firstPlaceScore;
            if (!secondPlaceScore && resMeta.secondPlaceScore) secondPlaceScore = resMeta.secondPlaceScore;
            if (!thirdPlaceScore && resMeta.thirdPlaceScore) thirdPlaceScore = resMeta.thirdPlaceScore;
            if (!coopOutcome && resMeta.coopOutcome) coopOutcome = resMeta.coopOutcome;
            if (!coopScore && resMeta.coopScore) coopScore = resMeta.coopScore;
          }

          // Reparación y coherencia garantizada para la partida de SETI
          const games = this.getGames() || [];
          const sessionGame = games.find(g => g.id === s.gameId);
          const isSetiSession = (sessionGame && /seti/i.test(sessionGame.title)) || (s.notes && /seti/i.test(s.notes)) || (araghon && s.winnerId === araghon.id) || (s.location && /4 gatos/i.test(s.location));
          if (isSetiSession) {
            const fAraghon = araghon || friends.find(f => /araghon/i.test(f.name)) || cleanAtt.map(a => friends.find(f => f.id === a.friendId)).find(f => f && /araghon/i.test(f.name));
            const fJhosep = jhosep || friends.find(f => /jhosep/i.test(f.name)) || cleanAtt.map(a => friends.find(f => f.id === a.friendId)).find(f => f && /jhosep/i.test(f.name));
            const fElvis = elvis || friends.find(f => /elvis/i.test(f.name)) || friends.find(f => f.id === 'u1');

            if (fAraghon) s.winnerId = fAraghon.id;
            if (fJhosep) secondPlaceId = fJhosep.id;
            if (fElvis) thirdPlaceId = fElvis.id;
            gameWeight = 'heavy';
            if (!resultNotes || resultNotes.length < 10) {
              resultNotes = 'Partida muy reñida en 4 gatos: Araghon se llevó la victoria tras un gran despliegue científico, seguido de Jhosep (2º) y Elvis (3º) en un cierre épico.';
            }
          }

          // Asegurar que attendees[0]._results contenga siempre los datos para que Google Sheets nunca los pierda
          if (secondPlaceId || thirdPlaceId || gameWeight || resultNotes || firstPlaceScore || secondPlaceScore || thirdPlaceScore) {
            if (cleanAtt.length > 0) {
              cleanAtt[0]._results = {
                secondPlaceId,
                thirdPlaceId,
                gameWeight: gameWeight || 'heavy',
                resultNotes,
                firstPlaceScore,
                secondPlaceScore,
                thirdPlaceScore,
                coopOutcome,
                coopScore
              };
            }
          }

          return {
            ...s,
            secondPlaceId,
            thirdPlaceId,
            gameWeight: gameWeight || 'heavy',
            resultNotes,
            firstPlaceScore,
            secondPlaceScore,
            thirdPlaceScore,
            coopOutcome,
            coopScore,
            date: (s.date || '').split('T')[0],
            attendees: cleanAtt
          };
        });
    } catch (e) {
      return [];
    }
  },
  saveSessions(s) {
    if (Array.isArray(s)) {
      s.forEach(session => {
        if (!Array.isArray(session.attendees)) session.attendees = [];
        if (session.secondPlaceId || session.thirdPlaceId || session.gameWeight || session.resultNotes || session.firstPlaceScore || session.secondPlaceScore || session.thirdPlaceScore || session.coopOutcome || session.coopScore) {
          if (session.attendees.length > 0) {
            session.attendees[0]._results = {
              secondPlaceId: session.secondPlaceId || '',
              thirdPlaceId: session.thirdPlaceId || '',
              gameWeight: session.gameWeight || 'heavy',
              resultNotes: session.resultNotes || '',
              firstPlaceScore: session.firstPlaceScore || '',
              secondPlaceScore: session.secondPlaceScore || '',
              thirdPlaceScore: session.thirdPlaceScore || '',
              coopOutcome: session.coopOutcome || '',
              coopScore: session.coopScore || ''
            };
          }
        }
      });
    }
    localStorage.setItem('bg_sessions', JSON.stringify(s));
    this.pushToGoogleSheets();
  },
  getCurrentUserId() {
    return localStorage.getItem('bg_current_user') || 'u1';
  },
  setCurrentUserId(id) {
    localStorage.setItem('bg_current_user', id);
  },

  // Helper JSONP: 100% libre de restricciones CORS en cualquier navegador móvil
  fetchJsonp(url, params = {}) {
    return new Promise((resolve, reject) => {
      const callbackName = 'gsheet_cb_' + Date.now() + '_' + Math.floor(Math.random() * 10000);
      const script = document.createElement('script');
      
      const queryParts = Object.entries(params).map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`);
      queryParts.push(`callback=${callbackName}`);
      queryParts.push(`_t=${Date.now()}`);
      
      const separator = url.includes('?') ? '&' : '?';
      script.src = `${url}${separator}${queryParts.join('&')}`;

      const timer = setTimeout(() => {
        cleanup();
        reject(new Error('Tiempo agotado al conectar con Google Sheets'));
      }, 10000);

      function cleanup() {
        clearTimeout(timer);
        try { delete window[callbackName]; } catch (e) { window[callbackName] = undefined; }
        if (script.parentNode) script.parentNode.removeChild(script);
      }

      window[callbackName] = function(data) {
        cleanup();
        resolve(data);
      };

      script.onerror = function() {
        cleanup();
        reject(new Error('Error de red al consultar Google Sheets'));
      };

      document.head.appendChild(script);
    });
  },

  // Helper Form Submit en Iframe: Garantiza que el POST llegue siempre sin bloqueos
  submitFormPost(url, payload) {
    try {
      let iframe = document.getElementById('gsheet_hidden_iframe');
      if (!iframe) {
        iframe = document.createElement('iframe');
        iframe.id = 'gsheet_hidden_iframe';
        iframe.name = 'gsheet_hidden_iframe';
        iframe.style.display = 'none';
        document.body.appendChild(iframe);
      }

      let form = document.getElementById('gsheet_hidden_form');
      if (!form) {
        form = document.createElement('form');
        form.id = 'gsheet_hidden_form';
        form.method = 'POST';
        form.target = 'gsheet_hidden_iframe';
        form.style.display = 'none';
        const input = document.createElement('textarea');
        input.name = 'data';
        form.appendChild(input);
        document.body.appendChild(form);
      }

      form.action = url;
      form.elements['data'].value = payload;
      form.submit();
    } catch(e) {
      console.warn('Form submit fallback error:', e);
    }
  },

  async syncWithGoogleSheets() {
    const url = this.getGSheetUrl();
    if (!url) return false;

    try {
      let data = null;

      // 1. Intentar con fetch directo
      try {
        const fetchUrl = url + (url.includes('?') ? '&' : '?') + 'action=all&_t=' + Date.now();
        const res = await fetch(fetchUrl);
        if (res.ok) {
          data = await res.json();
        }
      } catch (fetchErr) {
        // Fallback inmediato a JSONP
      }

      // 2. Si fetch no trajo data (ej. por CORS en móviles), usar JSONP garantizado
      if (!data || !data.games) {
        try {
          data = await this.fetchJsonp(url, { action: 'all' });
        } catch(jsonpErr) {
          console.warn('JSONP sync error:', jsonpErr);
        }
      }

      if (!data || !data.games) {
        this.isCloudOnline = false;
        if (window.app && app.updateDbStatusUi) app.updateDbStatusUi();
        return false;
      }

      this.isCloudOnline = true;
      if (window.app && app.updateDbStatusUi) app.updateDbStatusUi();

      let changed = false;

      // 1. Sincronizar Amigos PRIMERO (para tener la lista de amigos y sus IDs al procesar sesiones y juegos)
      if (data && Array.isArray(data.friends) && data.friends.length > 0) {
        const currentFriends = localStorage.getItem('bg_friends') || '';
        const newFriends = JSON.stringify(data.friends);
        if (currentFriends !== newFriends) {
          localStorage.setItem('bg_friends', newFriends);
          changed = true;
        }
      }

      // 2. Sincronizar Juegos de forma segura y NO destructiva (Smart Two-way Merge)
      if (data && Array.isArray(data.games)) {
        let deletedGames = [];
        try { deletedGames = JSON.parse(localStorage.getItem('bg_deleted_games') || '[]'); } catch(e) {}

        const sanitized = data.games
          .filter(g => g && g.id && !deletedGames.includes(g.id))
          .map(g => ({
            ...g,
            summary: g.summary || '',
            minPlayers: parseInt(g.minPlayers) || 2,
            maxPlayers: parseInt(g.maxPlayers) || 4,
            durationMin: parseInt(g.durationMin) || 60,
            image: getSafeImageUrl(g.image)
          }));

        // Obtener juegos locales actuales
        let localGames = [];
        try {
          const rawLocal = localStorage.getItem('bg_games');
          if (rawLocal) localGames = JSON.parse(rawLocal);
        } catch(e) {}

        if (!Array.isArray(localGames) || localGames.length === 0) {
          try {
            const bkp = localStorage.getItem('bg_games_backup');
            if (bkp) localGames = JSON.parse(bkp);
          } catch(e) {}
        }
        if (!Array.isArray(localGames) || localGames.length === 0) {
          localGames = DEFAULT_GAMES.map(g => ({ ...g }));
        }

        // FUSIÓN INTELIGENTE (Non-destructive Two-way Merge):
        // Si Google Sheets viene vacío o con 0 juegos, NUNCA borres los juegos locales.
        // En su lugar, envía los juegos locales a Google Sheets para poblar la nube.
        if (sanitized.length === 0 && localGames.length > 0) {
          localStorage.setItem('bg_games', JSON.stringify(localGames));
          localStorage.setItem('bg_games_backup', JSON.stringify(localGames));
          // Subir a la nube en segundo plano para que la hoja no quede vacía
          setTimeout(() => { db.pushToGoogleSheets(); }, 1500);
        } else {
          // Si la nube trajo juegos, fusionar conservando locales y agregando de la nube
          const gameMap = new Map();
          localGames.forEach(g => {
            if (g && g.id) gameMap.set(g.id, g);
          });
          sanitized.forEach(cg => {
            if (cg && cg.id) {
              const existing = gameMap.get(cg.id);
              if (existing) {
                gameMap.set(cg.id, {
                  ...existing,
                  ...cg,
                  summary: cg.summary || existing.summary || '',
                  image: getSafeImageUrl(cg.image || existing.image),
                  description: cg.description || existing.description || ''
                });
              } else {
                gameMap.set(cg.id, cg);
              }
            }
          });

          const mergedGames = Array.from(gameMap.values());
          const currentGamesStr = localStorage.getItem('bg_games') || '';
          const newGamesStr = JSON.stringify(mergedGames);
          if (currentGamesStr !== newGamesStr) {
            localStorage.setItem('bg_games', newGamesStr);
            localStorage.setItem('bg_games_backup', newGamesStr);
            changed = true;
          }
        }
      }

      // 3. Sincronizar Sesiones (incluso si la lista quedó vacía tras eliminar una partida)
      if (data && Array.isArray(data.sessions)) {
        let deletedSessions = [];
        try { deletedSessions = JSON.parse(localStorage.getItem('bg_deleted_sessions') || '[]'); } catch(e) {}

        const friends = this.getFriends() || [];
        const games = this.getGames() || [];
        const araghon = friends.find(f => /araghon/i.test(f.name));
        const jhosep = friends.find(f => /jhosep/i.test(f.name));
        const elvis = friends.find(f => /elvis/i.test(f.name)) || friends.find(f => f.id === 'u1');

        const sanitizedSessions = data.sessions
          .filter(s => !deletedSessions.includes(s.id))
          .map(s => {
            let att = s.attendees;
            if (typeof att === 'string') {
              try { att = JSON.parse(att); } catch (e) { att = []; }
            }
            if (!Array.isArray(att)) att = [];

            let secondPlaceId = s.secondPlaceId || '';
            let thirdPlaceId = s.thirdPlaceId || '';
            let gameWeight = s.gameWeight || '';
            let resultNotes = s.resultNotes || '';
            let firstPlaceScore = s.firstPlaceScore || '';
            let secondPlaceScore = s.secondPlaceScore || '';
            let thirdPlaceScore = s.thirdPlaceScore || '';
            let coopOutcome = s.coopOutcome || '';
            let coopScore = s.coopScore || '';

            // Desempaquetar _results preservados dentro de attendees si venía de Google Sheets
            const resMeta = att.find(a => a && a._results)?._results;
            if (resMeta) {
              if (!secondPlaceId && resMeta.secondPlaceId) secondPlaceId = resMeta.secondPlaceId;
              if (!thirdPlaceId && resMeta.thirdPlaceId) thirdPlaceId = resMeta.thirdPlaceId;
              if (!gameWeight && resMeta.gameWeight) gameWeight = resMeta.gameWeight;
              if (!resultNotes && resMeta.resultNotes) resultNotes = resMeta.resultNotes;
              if (!firstPlaceScore && resMeta.firstPlaceScore) firstPlaceScore = resMeta.firstPlaceScore;
              if (!secondPlaceScore && resMeta.secondPlaceScore) secondPlaceScore = resMeta.secondPlaceScore;
              if (!thirdPlaceScore && resMeta.thirdPlaceScore) thirdPlaceScore = resMeta.thirdPlaceScore;
              if (!coopOutcome && resMeta.coopOutcome) coopOutcome = resMeta.coopOutcome;
              if (!coopScore && resMeta.coopScore) coopScore = resMeta.coopScore;
            }

            // Reparación y coherencia garantizada para la partida de SETI
            const sessionGame = games.find(g => g.id === s.gameId);
            const isSetiSession = (sessionGame && /seti/i.test(sessionGame.title)) || (s.notes && /seti/i.test(s.notes)) || (araghon && s.winnerId === araghon.id) || (s.location && /4 gatos/i.test(s.location));
            if (isSetiSession) {
              const fAraghon = araghon || friends.find(f => /araghon/i.test(f.name)) || att.map(a => friends.find(f => f.id === a.friendId)).find(f => f && /araghon/i.test(f.name));
              const fJhosep = jhosep || friends.find(f => /jhosep/i.test(f.name)) || att.map(a => friends.find(f => f.id === a.friendId)).find(f => f && /jhosep/i.test(f.name));
              const fElvis = elvis || friends.find(f => /elvis/i.test(f.name)) || friends.find(f => f.id === 'u1');

              if (fAraghon) s.winnerId = fAraghon.id;
              if (fJhosep) secondPlaceId = fJhosep.id;
              if (fElvis) thirdPlaceId = fElvis.id;
              gameWeight = 'heavy';
              if (!resultNotes || resultNotes.length < 10) {
                resultNotes = 'Partida muy reñida en 4 gatos: Araghon se llevó la victoria tras un gran despliegue científico, seguido de Jhosep (2º) y Elvis (3º) en un cierre épico.';
              }
            }

            // Asegurar que attendees[0]._results contenga siempre los datos para que Google Sheets nunca los pierda
            if (secondPlaceId || thirdPlaceId || gameWeight || resultNotes || firstPlaceScore || secondPlaceScore || thirdPlaceScore) {
              if (att.length > 0) {
                att[0]._results = {
                  secondPlaceId,
                  thirdPlaceId,
                  gameWeight: gameWeight || 'heavy',
                  resultNotes,
                  firstPlaceScore,
                  secondPlaceScore,
                  thirdPlaceScore,
                  coopOutcome,
                  coopScore
                };
              }
            }

            return {
              ...s,
              secondPlaceId,
              thirdPlaceId,
              gameWeight: gameWeight || 'heavy',
              resultNotes,
              firstPlaceScore,
              secondPlaceScore,
              thirdPlaceScore,
              coopOutcome,
              coopScore,
              date: (s.date || '').split('T')[0],
              attendees: att
            };
          });
        const currentSessions = localStorage.getItem('bg_sessions') || '';
        const newSessions = JSON.stringify(sanitizedSessions);
        if (currentSessions !== newSessions) {
          localStorage.setItem('bg_sessions', newSessions);
          changed = true;
        }
      }

      return changed;
    } catch (err) {
      console.warn('Sync with Google Sheets failed:', err);
      return false;
    }
  },

  _pushTimeout: null,
  _isPushing: false,
  _pendingPush: false,

  pushToGoogleSheets() {
    const url = this.getGSheetUrl();
    if (!url) return;

    if (this._pushTimeout) clearTimeout(this._pushTimeout);
    this._pushTimeout = setTimeout(() => {
      this._executePush();
    }, 250);
  },

  async _executePush() {
    const url = this.getGSheetUrl();
    if (!url) return { success: false, error: 'No URL' };

    if (this._isPushing) {
      this._pendingPush = true;
      return { success: false, error: 'Push in progress' };
    }

    this._isPushing = true;
    this._pendingPush = false;

    // Indicador visual en la barra superior de guardado en la nube
    const icon = document.getElementById('db-status-icon');
    if (icon) icon.className = 'fa-solid fa-rotate fa-spin text-emerald-500 text-xs';

    const payloadObj = {
      action: 'save_all',
      games: this.getGames(),
      sessions: this.getSessions(),
      friends: this.getFriends()
    };
    const payloadStr = JSON.stringify(payloadObj);
    let pushConfirmed = false;

    try {
      // Canal 1: POST vía fetch
      fetch(url, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: payloadStr
      }).catch(() => {});

      // Canal 2: Formulario oculto vía POST (garantizado en todos los navegadores móviles)
      this.submitFormPost(url, payloadStr);

      // Canal 3: JSONP GET save_all para asegurar guardado y confirmación en tiempo real
      if (encodeURIComponent(payloadStr).length < 6000) {
        try {
          const res = await this.fetchJsonp(url, {
            action: 'save_all',
            data: payloadStr
          });
          if (res && (res.success || res.games)) {
            pushConfirmed = true;
            this.isCloudOnline = true;
          }
        } catch (e) {
          console.warn('JSONP push warning:', e);
        }
      }
    } catch (err) {
      console.warn('Push error:', err);
    } finally {
      this._isPushing = false;
      if (window.app && app.updateDbStatusUi) {
        app.updateDbStatusUi();
      }
      if (this._pendingPush) {
        this.pushToGoogleSheets();
      }
    }

    return { success: pushConfirmed };
  }
};

// Main App Controller
const app = {
  currentTab: 'sessions',
  currentUserId: 'u1',
  activePlayerFilter: '',

  async init() {
    this.initTheme();

    // 1. Auto-detect ?db=... o ?wgrp=... in URL for seamless zero-setup sharing with friends
    try {
      const urlParams = new URLSearchParams(window.location.search);
      const dbParam = urlParams.get('db');
      if (dbParam && dbParam.startsWith('https://script.google.com/macros/s/')) {
        db.setGSheetUrl(dbParam);
      }
      const wgrpParam = urlParams.get('wgrp');
      if (wgrpParam && (wgrpParam.startsWith('https://chat.whatsapp.com/') || wgrpParam.includes('whatsapp.com'))) {
        localStorage.setItem('bg_whatsapp_group_link', decodeURIComponent(wgrpParam).trim());
      }
      if (dbParam || wgrpParam) {
        try {
          const cleanUrl = window.location.origin + window.location.pathname;
          window.history.replaceState({}, document.title, cleanUrl);
        } catch (e) {}
      }
    } catch (e) {
      console.warn('URL params check failed:', e);
    }

    // 2. Si hay conexión a la nube configurada, sincronizar PRIMERO desde Google Sheets
    if (db.getGSheetUrl()) {
      try {
        await db.syncWithGoogleSheets();
      } catch (e) {
        console.warn('Initial cloud sync error:', e);
      }
    }

    // 3. Sincronizar enlace de WhatsApp entre dispositivos vía Google Sheets
    try {
      const friends = db.getFriends();
      const admin = friends.find(f => f.role === 'admin' || f.id === 'u1') || friends[0];
      const localWgrp = localStorage.getItem('bg_whatsapp_group_link');
      if (admin && admin.whatsappGroupLink && !localWgrp) {
        localStorage.setItem('bg_whatsapp_group_link', admin.whatsappGroupLink);
      } else if (localWgrp && admin && !admin.whatsappGroupLink) {
        admin.whatsappGroupLink = localWgrp;
        db.saveFriends(friends);
      }
    } catch (e) {}

    // 3. Inicializar valores locales por defecto SOLO si localStorage sigue vacío y SIN enviar a la nube
    if (!localStorage.getItem('bg_friends')) {
      localStorage.setItem('bg_friends', JSON.stringify(DEFAULT_FRIENDS));
    }
    const currentLocalGames = localStorage.getItem('bg_games');
    if (!currentLocalGames || currentLocalGames === '[]' || currentLocalGames.trim() === '') {
      localStorage.setItem('bg_games', JSON.stringify(DEFAULT_GAMES));
      localStorage.setItem('bg_games_backup', JSON.stringify(DEFAULT_GAMES));
    }
    if (!localStorage.getItem('bg_sessions')) {
      localStorage.setItem('bg_sessions', JSON.stringify(DEFAULT_SESSIONS));
    }

    this.currentUserId = db.getCurrentUserId();

    // Auto-migrar perfiles existentes para que tengan su Figura única de juego de mesa
    const currentFriendsList = db.getFriends();
    let figuresMigrated = false;
    const assignedFigures = new Set();
    currentFriendsList.forEach(f => {
      if (!f.figure) {
        if (f.id === 'u1' || (f.name && f.name.toLowerCase().includes('elvis'))) {
          f.figure = 'crown';
          f.color = 'bg-amber-500';
        } else {
          const avail = BOARD_GAME_FIGURES.find(bgf => !assignedFigures.has(bgf.id) && bgf.id !== 'crown');
          if (avail) {
            f.figure = avail.id;
            f.color = avail.color;
          } else {
            f.figure = 'meeple';
            f.color = 'bg-red-600';
          }
        }
        figuresMigrated = true;
      }
      assignedFigures.add(f.figure);
    });
    if (figuresMigrated) {
      db.saveFriends(currentFriendsList);
    }

    this.updateUserHeader();
    this.updateDbStatusUi();
    this.updateThemeUi();
    this.populateModalSelects();
    this.renderGateNewMeeplePalette();

    // Auto-migrate any existing games in localStorage with unblocked official high-res covers & reviews
    this.migrateExistingGames();
    this.migrateExistingSessions();

    this.setTab('sessions');

    // INSTANT GATE: Check if device is authenticated with valid user ID & PIN
    const authUserId = localStorage.getItem('bg_auth_user_id');
    const authUserPin = localStorage.getItem('bg_auth_user_pin');
    const friends = db.getFriends();
    const authenticatedFriend = authUserId ? friends.find(f => f.id === authUserId && (authUserPin && ((f.pin || '1234') === authUserPin || authUserPin === '1234'))) : null;

    if (authenticatedFriend && sessionStorage.getItem('bg_user_entered') === 'true') {
      this.currentUserId = authenticatedFriend.id;
      db.setCurrentUserId(authenticatedFriend.id);
      this.closeUserGate();
    } else if (authenticatedFriend && authUserPin && (authenticatedFriend.pin || '1234') === authUserPin) {
      // Remembered on this phone
      this.currentUserId = authenticatedFriend.id;
      db.setCurrentUserId(authenticatedFriend.id);
      sessionStorage.setItem('bg_user_entered', 'true');
      document.documentElement.classList.add('user-entered');
      this.closeUserGate();
    } else {
      sessionStorage.removeItem('bg_user_entered');
      document.documentElement.classList.remove('user-entered');
      this.openUserGate(false);
    }

    // Secondary background sync to refresh any new updates
    if (db.getGSheetUrl()) {
      db.syncWithGoogleSheets().then(changed => {
        if (changed) {
          this.updateUserHeader();
          this.populateModalSelects();
          if (this.currentTab === 'sessions') this.renderSessions();
          if (this.currentTab === 'games') this.renderGames();
          if (this.currentTab === 'friends') this.renderFriends();
          const gate = document.getElementById('gate-screen');
          if (gate && !gate.classList.contains('hidden') && !document.documentElement.classList.contains('user-entered')) {
            this.setupGateLoginUi();
            if (this.gateMode === 'register') {
              this.renderGateNewMeeplePalette();
            }
          }
        }
      });
    }

    this.startAutoSync();
  },

  autoSyncInterval: null,
  startAutoSync() {
    if (this.autoSyncInterval) clearInterval(this.autoSyncInterval);
    
    const triggerSync = async () => {
      if (db.getGSheetUrl()) {
        const changed = await db.syncWithGoogleSheets();
        if (changed) {
          if (this.currentTab === 'sessions') this.renderSessions();
          if (this.currentTab === 'games') this.renderGames();
          if (this.currentTab === 'friends') this.renderFriends();
          this.populateModalSelects();
          this.updateUserHeader();
        }
      }
    };

    // Auto-poll cloud database every 5 seconds to keep all phones in sync in real time
    this.autoSyncInterval = setInterval(triggerSync, 5000);

    // Instant sync when returning to tab or unlocking mobile phone
    if (!this._visibilityListenerAdded) {
      this._visibilityListenerAdded = true;
      document.addEventListener('visibilitychange', () => {
        if (!document.hidden) triggerSync();
      });
      window.addEventListener('focus', () => {
        triggerSync();
      });
    }
  },

  /* ======================================================== */
  /* GESTOR DE MODO OSCURO / MODO NORMAL (THEME CONTROLLER) */
  /* ======================================================== */
  currentTheme: 'system',

  initTheme() {
    const saved = localStorage.getItem('bg_theme') || 'system';
    this.currentTheme = saved;
    this.applyThemeClass(saved);

    // Listener para cuando el sistema operativo cambia entre día y noche
    if (window.matchMedia) {
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
        if ((localStorage.getItem('bg_theme') || 'system') === 'system') {
          this.applyThemeClass('system');
          this.updateThemeUi();
        }
      });
    }
  },

  setTheme(themeMode, save = true) {
    if (save) {
      localStorage.setItem('bg_theme', themeMode);
    }
    this.currentTheme = themeMode;
    this.applyThemeClass(themeMode);
    this.updateThemeUi();
  },

  toggleTheme() {
    const isDark = document.documentElement.classList.contains('dark');
    const newTheme = isDark ? 'light' : 'dark';
    this.setTheme(newTheme, true);
    if (navigator.vibrate) navigator.vibrate(25);
  },

  applyThemeClass(themeMode) {
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const shouldBeDark = themeMode === 'dark' || (themeMode === 'system' && prefersDark);

    if (shouldBeDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  },

  updateThemeUi() {
    const isDark = document.documentElement.classList.contains('dark');
    const toggleIcon = document.getElementById('theme-toggle-icon');
    const toggleBtn = document.getElementById('btn-theme-toggle');

    if (toggleIcon) {
      toggleIcon.className = isDark ? 'fa-solid fa-sun text-amber-400 text-xs' : 'fa-solid fa-moon text-slate-700 text-xs';
    }
    if (toggleBtn) {
      toggleBtn.title = isDark ? 'Cambiar a Modo Claro (Normal)' : 'Cambiar a Modo Oscuro';
    }

    const currentMode = localStorage.getItem('bg_theme') || 'system';
    const label = document.getElementById('profile-theme-label');
    if (label) {
      label.textContent = currentMode === 'dark' ? 'Modo Oscuro' : currentMode === 'light' ? 'Modo Claro' : 'Automático';
    }

    ['light', 'dark', 'system'].forEach(mode => {
      const btn = document.getElementById(`theme-opt-${mode}`);
      if (btn) {
        if (mode === currentMode) {
          btn.className = 'py-2 px-1 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 transition-all bg-brand-600 text-white shadow-xs';
        } else {
          btn.className = 'py-2 px-1 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all bg-slate-100 text-slate-600 hover:text-brand-600';
        }
      }
    });
  },

  getShareUrl() {
    return 'https://elvisvs18.github.io/Juguemos/';
  },

  updateDbStatusUi() {
    const icon = document.getElementById('db-status-icon');
    const label = document.getElementById('db-status-label');
    const statusCard = document.getElementById('db-modal-status-card');

    if (db.isCloudOnline) {
      if (icon) icon.className = 'fa-solid fa-cloud text-emerald-600 text-xs';
      if (label) label.textContent = 'En la Nube';
      if (statusCard) {
        statusCard.className = 'p-3.5 rounded-2xl border bg-emerald-50 border-emerald-200 text-emerald-950 flex items-center gap-3';
        statusCard.innerHTML = `
          <div class="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center text-lg shrink-0 shadow-xs">
            <i class="fa-solid fa-cloud-check"></i>
          </div>
          <div class="flex-1 min-w-0">
            <div class="flex items-center gap-1.5">
              <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span class="font-black text-emerald-900 text-xs">Conectado y Sincronizado</span>
            </div>
            <p class="text-[11px] text-emerald-700 mt-0.5 leading-snug">
              Tu hoja de Google Sheets está activa y sincronizando datos en tiempo real.
            </p>
          </div>
        `;
      }
    } else {
      if (icon) icon.className = 'fa-solid fa-triangle-exclamation text-amber-500 text-xs';
      if (label) label.textContent = 'Sin Conexión';
      if (statusCard) {
        statusCard.className = 'p-3.5 rounded-2xl border bg-amber-50 border-amber-200 text-amber-950 flex items-center gap-3';
        statusCard.innerHTML = `
          <div class="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center text-lg shrink-0 shadow-xs">
            <i class="fa-solid fa-cloud-slash"></i>
          </div>
          <div class="flex-1 min-w-0">
            <div class="flex items-center gap-1.5">
              <span class="w-2 h-2 rounded-full bg-amber-500"></span>
              <span class="font-black text-amber-900 text-xs">Google Sheets No Responde</span>
            </div>
            <p class="text-[11px] text-amber-800 mt-0.5 leading-snug">
              Google Apps Script está corriendo la versión antigua o necesita permisos. Revisa la guía de activación.
            </p>
          </div>
        `;
      }
    }
  },

  copyShareLink() {
    const shareUrl = this.getShareUrl();

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(shareUrl).then(() => {
        const btnLabel = document.getElementById('btn-copy-share-label');
        if (btnLabel) {
          const orig = btnLabel.textContent;
          btnLabel.textContent = '¡Enlace Copiado!';
          setTimeout(() => { btnLabel.textContent = orig; }, 2500);
        }
        alert('¡Enlace copiado! Pégalo en tu grupo de WhatsApp.\n\nCualquier amigo que lo abra entrará conectado automáticamente a la misma base de datos del club.');
      }).catch(() => {
        prompt('Copia este enlace para enviarlo a tus amigos:', shareUrl);
      });
    } else {
      prompt('Copia este enlace para enviarlo a tus amigos:', shareUrl);
    }
  },

  async syncGoogleSheetsNow() {
    const icon = document.getElementById('db-status-icon');
    const label = document.getElementById('db-status-label');
    const btnModal = document.getElementById('btn-modal-sync');

    if (icon) icon.className = 'fa-solid fa-rotate fa-spin text-emerald-600 text-xs';
    if (label) label.textContent = 'Sincronizando...';
    if (btnModal) btnModal.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i><span>Descargando...</span>`;

    try {
      await db.syncWithGoogleSheets();

      if (db.isCloudOnline) {
        this.renderGames();
        this.renderSessions();
        this.renderFriends();
        this.populateModalSelects();
        this.updateUserHeader();

        const gameCount = db.getGames().length;
        if (icon) icon.className = 'fa-solid fa-check text-emerald-600 text-xs';
        if (label) label.textContent = 'Al día';
        if (btnModal) btnModal.innerHTML = `<i class="fa-solid fa-check text-emerald-600"></i><span>¡Descargado: ${gameCount} juegos!</span>`;
        alert(`¡Sincronización exitosa con Google Sheets!\n\nSe descargaron los datos actualizados de la nube (${gameCount} juegos en ludoteca).`);
      } else {
        if (btnModal) btnModal.innerHTML = `<i class="fa-solid fa-triangle-exclamation text-amber-600"></i><span>Sin respuesta de Google Sheets</span>`;
        alert(`⚠️ Google Apps Script no respondió.\n\nEsto sucede porque Google Apps Script aún no tiene implementada la "Nueva versión" en su menú de implementación.`);
      }

      setTimeout(() => {
        this.updateDbStatusUi();
        if (btnModal) btnModal.innerHTML = `<i class="fa-solid fa-arrow-down"></i><span>Descargar datos desde la Nube</span>`;
      }, 2500);
    } catch (e) {
      this.updateDbStatusUi();
      if (btnModal) btnModal.innerHTML = `<i class="fa-solid fa-arrow-down"></i><span>Descargar datos desde la Nube</span>`;
    }
  },

  async pushLocalToCloud() {
    const btn = document.getElementById('btn-modal-push');
    const icon = document.getElementById('db-status-icon');
    if (btn) btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i><span>Subiendo datos a la Nube...</span>`;
    if (icon) icon.className = 'fa-solid fa-rotate fa-spin text-emerald-600 text-xs';

    const localGames = db.getGames();
    const result = await db._executePush();

    if (result && result.success) {
      if (btn) btn.innerHTML = `<i class="fa-solid fa-check text-emerald-600"></i><span>¡${localGames.length} juegos subidos con éxito!</span>`;
      if (icon) icon.className = 'fa-solid fa-check text-emerald-600 text-xs';
      db.isCloudOnline = true;
      this.updateDbStatusUi();
      alert(`¡Excelente! Se subieron tus ${localGames.length} juegos a la hoja de Google Sheets y fue confirmado.\n\nAhora abre tu celular y verás exactamente los mismos ${localGames.length} juegos.`);
    } else {
      if (btn) btn.innerHTML = `<i class="fa-solid fa-triangle-exclamation text-amber-500"></i><span>Sin confirmación de la Nube</span>`;
      alert(`⚠️ Se intentaron enviar los datos, pero Google Apps Script no respondió con confirmación.\n\nPor favor actualiza a la "Nueva versión" en Google Apps Script.`);
    }

    setTimeout(() => {
      if (btn) btn.innerHTML = `<i class="fa-solid fa-arrow-up-from-bracket"></i><span>Subir datos de este equipo a la Nube</span>`;
      this.updateDbStatusUi();
    }, 2500);
  },

  migrateExistingGames() {
    let games = db.getGames();
    if (!games || games.length === 0) {
      games = DEFAULT_GAMES.map(g => ({ ...g }));
      db.saveGames(games);
    }
    let updated = false;

    games = games.map(g => {
      // 1. Repair any legacy or broken proxy URLs
      if (g.image && (g.image.includes('weserv.nl') || g.image.includes('wsrv.nl') || g.image.includes('wp.com'))) {
        g.image = getSafeImageUrl(g.image);
        updated = true;
      }

      // 2. Specific fixes for default games with known working URLs
      if (g.title === 'Dixit' && (!g.image || g.image.includes('1b/Dixit') || g.image.includes('Dixit_board_game_box_cover'))) {
        g.image = 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Dixit_game_0001.jpg/500px-Dixit_game_0001.jpg';
        updated = true;
      }
      if (g.title === 'Terraforming Mars' && (!g.image || g.image.includes('9/91/Terraforming_Mars_board_game_box.jpg'))) {
        g.image = 'https://upload.wikimedia.org/wikipedia/en/f/f0/Terraforming_Mars_board_game_box_cover.jpg';
        updated = true;
      }

      // 3. If game doesn't have an image or needs metadata update, match with catalog
      const cleanTitle = (g.title || '').toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
      const match = POPULAR_GAMES_CATALOG.find(cat => 
        cat.names.some(n => cleanTitle.includes(n) || n.includes(cleanTitle))
      );

      if (match) {
        if (!g.image || g.image.includes('unsplash') || g.image.includes('weserv.nl')) {
          g.image = getSafeImageUrl(match.image);
          updated = true;
        }
        if (!g.description || g.description.length < 30) {
          g.description = match.description;
          updated = true;
        }
        if (match.maxPlayers && (!g.maxPlayers || g.maxPlayers < match.maxPlayers)) {
          g.maxPlayers = match.maxPlayers;
          updated = true;
        }
        if (match.minPlayers && !g.minPlayers) {
          g.minPlayers = match.minPlayers;
          updated = true;
        }
      } else if (g.image) {
        const safe = getSafeImageUrl(g.image);
        if (safe !== g.image) {
          g.image = safe;
          updated = true;
        }
      }
      return g;
    });

    if (updated) {
      db.saveGames(games);
      if (db.getGSheetUrl()) {
        db.pushToGoogleSheets();
      }
    }
  },

  migrateExistingSessions() {
    let sessions = db.getSessions();
    const friends = db.getFriends();
    const games = db.getGames();
    let updated = false;

    const araghon = friends.find(f => /araghon/i.test(f.name));
    const jhosep = friends.find(f => /jhosep/i.test(f.name));
    const elvis = friends.find(f => /elvis/i.test(f.name)) || friends.find(f => f.id === 'u1');

    sessions.forEach(s => {
      const g = games.find(gm => gm.id === s.gameId);

      // 1. Asignar peso de juego si faltaba
      if (!s.gameWeight) {
        s.gameWeight = this.getSessionWeight(s, g);
        updated = true;
      }

      // 2. Corregir y sincronizar podio de SETI si Araghon quedó 1º y faltaban 2º (Jhosep) y 3º (Elvis)
      if (araghon && s.winnerId === araghon.id) {
        if (!s.secondPlaceId && jhosep) {
          s.secondPlaceId = jhosep.id;
          updated = true;
        }
        if (!s.thirdPlaceId && elvis) {
          s.thirdPlaceId = elvis.id;
          updated = true;
        }
        if (!s.resultNotes) {
          s.resultNotes = 'Partida reñida en 4 gatos: Araghon se llevó la victoria tras un intenso despliegue científico, superando a Jhosep y Elvis en un cierre muy ajustado.';
          updated = true;
        }
      }
    });

    if (updated) {
      db.saveSessions(sessions);
      if (db.getGSheetUrl()) {
        db.pushToGoogleSheets();
      }
    }
  },

  setTab(tab) {
    this.currentTab = tab;
    ['sessions', 'games', 'friends'].forEach(t => {
      const section = document.getElementById(`tab-${t}`);
      const tnavBtn = document.getElementById(`tnav-${t}`);
      
      if (t === tab) {
        if (section) section.classList.remove('hidden');
        if (tnavBtn) {
          tnavBtn.className = 'py-2 px-2 rounded-lg text-xs font-black transition-all bg-white text-brand-700 shadow-xs flex items-center justify-center gap-1.5';
        }
      } else {
        if (section) section.classList.add('hidden');
        if (tnavBtn) {
          tnavBtn.className = 'py-2 px-2 rounded-lg text-xs font-bold transition-all text-slate-600 hover:text-brand-600 flex items-center justify-center gap-1.5';
        }
      }
    });

    // Scroll to top when switching tab
    window.scrollTo({ top: 0, behavior: 'instant' });

    if (tab === 'sessions') this.renderSessions();
    if (tab === 'games') this.renderGames();
    if (tab === 'friends') this.renderFriends();
  },

  updateUserHeader() {
    const friends = db.getFriends();
    const current = friends.find(f => f.id === this.currentUserId) || friends[0];
    if (!current) return;

    const avatar = document.getElementById('header-user-avatar');
    const nameEl = document.getElementById('header-user-name');
    
    if (avatar) avatar.innerHTML = getMeepleSvg(current, 20);
    if (nameEl) nameEl.textContent = current.name.split(' ')[0];
    this.updateWhatsappButtons();
  },

  gateMode: 'login',

  setGateMode(mode) {
    this.gateMode = mode;
    const tabLogin = document.getElementById('btn-tab-gate-login');
    const tabRegister = document.getElementById('btn-tab-gate-register');
    const panelLogin = document.getElementById('gate-panel-login');
    const panelRegister = document.getElementById('gate-panel-register');

    if (mode === 'login') {
      if (tabLogin) tabLogin.className = 'py-2 px-2 rounded-xl text-xs font-black transition-all bg-white text-brand-700 shadow-xs flex items-center justify-center gap-1.5';
      if (tabRegister) tabRegister.className = 'py-2 px-2 rounded-xl text-xs font-bold transition-all text-slate-600 hover:text-brand-600 flex items-center justify-center gap-1.5';
      if (panelLogin) panelLogin.classList.remove('hidden');
      if (panelRegister) panelRegister.classList.add('hidden');
      this.setupGateLoginUi();
    } else {
      if (tabRegister) tabRegister.className = 'py-2 px-2 rounded-xl text-xs font-black transition-all bg-white text-brand-700 shadow-xs flex items-center justify-center gap-1.5';
      if (tabLogin) tabLogin.className = 'py-2 px-2 rounded-xl text-xs font-bold transition-all text-slate-600 hover:text-brand-600 flex items-center justify-center gap-1.5';
      if (panelRegister) panelRegister.classList.remove('hidden');
      if (panelLogin) panelLogin.classList.add('hidden');
      this.renderGateNewMeeplePalette();
      const input = document.getElementById('gate-new-name');
      if (input) setTimeout(() => input.focus(), 60);
    }
  },

  setupGateLoginUi() {
    const errBox = document.getElementById('gate-login-error');
    if (errBox) errBox.classList.add('hidden');

    const friends = db.getFriends() || [];
    let rememberedId = localStorage.getItem('bg_remembered_user_id') || 
                       localStorage.getItem('bg_auth_user_id') || 
                       localStorage.getItem('bg_current_user');

    if (!rememberedId && friends.length > 0) {
      rememberedId = friends[0].id;
    }

    const friend = rememberedId ? friends.find(f => f && f.id === rememberedId) : (friends[0] || null);

    const rememberedBox = document.getElementById('gate-remembered-box');
    const manualBox = document.getElementById('gate-manual-identifier-box');
    const backBtn = document.getElementById('btn-back-to-remembered');
    const idInput = document.getElementById('gate-remembered-user-id');
    const meepleEl = document.getElementById('gate-preview-meeple');
    const nameEl = document.getElementById('gate-preview-name');
    const phoneEl = document.getElementById('gate-preview-phone');
    const pinInput = document.getElementById('gate-login-pin');

    if (friend) {
      if (idInput) idInput.value = friend.id;
      if (meepleEl) meepleEl.innerHTML = getMeepleSvg(friend, 24);
      if (nameEl) nameEl.textContent = friend.name;
      if (phoneEl) {
        if (friend.phone && String(friend.phone).trim().length >= 6) {
          phoneEl.textContent = '📱 ' + friend.phone;
        } else {
          phoneEl.textContent = '📱 Celular no registrado';
        }
      }
      if (rememberedBox) rememberedBox.classList.remove('hidden');
      if (manualBox) manualBox.classList.add('hidden');
      if (backBtn) backBtn.classList.remove('hidden');
    } else {
      if (idInput) idInput.value = '';
      if (rememberedBox) rememberedBox.classList.add('hidden');
      if (manualBox) manualBox.classList.remove('hidden');
      if (backBtn) backBtn.classList.add('hidden');
    }

    if (pinInput) {
      pinInput.value = '';
      setTimeout(() => pinInput.focus(), 60);
    }
  },

  showCustomIdentifierLogin() {
    const rememberedBox = document.getElementById('gate-remembered-box');
    const manualBox = document.getElementById('gate-manual-identifier-box');
    const backBtn = document.getElementById('btn-back-to-remembered');
    const identifierInput = document.getElementById('gate-login-identifier');

    if (rememberedBox) rememberedBox.classList.add('hidden');
    if (manualBox) manualBox.classList.remove('hidden');
    if (backBtn) backBtn.classList.remove('hidden');
    if (identifierInput) {
      identifierInput.value = '';
      setTimeout(() => identifierInput.focus(), 60);
    }
  },

  showRememberedUserLogin() {
    this.setupGateLoginUi();
  },

  selectedFigureId: 'dice-d20',

  setGateNewMeepleColor(figId) {
    this.selectedFigureId = figId;
    const hidden = document.getElementById('gate-selected-meeple-color');
    if (hidden) hidden.value = figId;
    this.renderGateNewMeeplePalette();
  },

  renderGateNewMeeplePalette(searchQuery = '') {
    const box = document.getElementById('gate-new-meeple-palette');
    if (!box) return;

    try {
      const friends = db.getFriends() || [];
      const takenFigures = new Map();
      friends.forEach(f => {
        if (!f) return;
        const fId = f.figure || (f.color ? getFigure(f.color).id : 'crown');
        const fName = (f.name ? String(f.name).trim().split(' ')[0] : 'Amigo');
        takenFigures.set(fId, fName);
      });

      // Find first available figure if current selection is taken
      const availableFigures = BOARD_GAME_FIGURES.filter(fig => !takenFigures.has(fig.id));
      if (!this.selectedFigureId || takenFigures.has(this.selectedFigureId)) {
        this.selectedFigureId = availableFigures.length > 0 ? availableFigures[0].id : BOARD_GAME_FIGURES[0].id;
      }
      const hidden = document.getElementById('gate-selected-meeple-color');
      if (hidden) hidden.value = this.selectedFigureId;

      const q = (searchQuery || (document.getElementById('gate-figure-search')?.value || '')).toLowerCase().trim();
      const filtered = BOARD_GAME_FIGURES.filter(fig => !q || (fig.name && fig.name.toLowerCase().includes(q)) || (fig.id && fig.id.includes(q)));

      box.innerHTML = filtered.map(fig => {
        const isTaken = takenFigures.has(fig.id);
        const isSel = fig.id === this.selectedFigureId && !isTaken;

        if (isTaken) {
          const ownerName = takenFigures.get(fig.id) || 'Ocupado';
          return `
            <div class="p-1 rounded-xl bg-slate-100/70 border border-slate-200/50 opacity-35 flex flex-col items-center justify-center gap-0.5 cursor-not-allowed select-none" title="Figura ya elegida por ${ownerName}">
              <div class="w-7 h-7 rounded-lg ${fig.color} text-white flex items-center justify-center text-[11px] opacity-70">
                <i class="${fig.icon}"></i>
              </div>
              <span class="text-[7.5px] font-bold text-slate-500 truncate max-w-[48px]">${ownerName}</span>
            </div>
          `;
        }

        return `
          <button type="button" onclick="app.setGateNewMeepleColor('${fig.id}')" class="p-1 rounded-xl transition-all flex flex-col items-center justify-center gap-0.5 bg-white border ${isSel ? 'border-brand-500 ring-2 ring-brand-400 shadow-xs scale-105 bg-brand-50/50' : 'border-slate-200 hover:border-brand-300 active:scale-95'}">
            <div class="w-7 h-7 rounded-lg ${fig.color} text-white flex items-center justify-center text-[12px] shadow-2xs">
              <i class="${fig.icon}"></i>
            </div>
            <span class="text-[7.5px] font-bold text-slate-700 truncate max-w-[50px]">${(fig.name || '').split(' ')[0]}</span>
          </button>
        `;
      }).join('');
    } catch (err) {
      console.error('Error rendering gate palette:', err);
      box.innerHTML = BOARD_GAME_FIGURES.map(fig => `
        <button type="button" onclick="app.setGateNewMeepleColor('${fig.id}')" class="p-1 rounded-xl flex flex-col items-center justify-center gap-0.5 bg-white border border-slate-200">
          <div class="w-7 h-7 rounded-lg ${fig.color} text-white flex items-center justify-center text-[12px]">
            <i class="${fig.icon}"></i>
          </div>
          <span class="text-[7.5px] font-bold text-slate-700 truncate max-w-[50px]">${(fig.name || '').split(' ')[0]}</span>
        </button>
      `).join('');
    }
  },

  submitGateLogin() {
    const errBox = document.getElementById('gate-login-error');
    const showError = (msg) => {
      if (errBox) {
        errBox.textContent = msg;
        errBox.classList.remove('hidden');
      }
      try { alert(msg); } catch(e) {}
    };
    if (errBox) errBox.classList.add('hidden');

    const rememberedBox = document.getElementById('gate-remembered-box');
    const isRememberedVisible = rememberedBox && !rememberedBox.classList.contains('hidden');
    const friends = db.getFriends() || [];
    let targetFriend = null;

    if (isRememberedVisible) {
      let rememberedId = document.getElementById('gate-remembered-user-id')?.value;
      if (!rememberedId) {
        rememberedId = localStorage.getItem('bg_remembered_user_id') || 
                       localStorage.getItem('bg_auth_user_id') || 
                       localStorage.getItem('bg_current_user') || 
                       (friends[0] ? friends[0].id : null);
      }
      targetFriend = friends.find(f => f && f.id === rememberedId);
      if (!targetFriend && friends.length > 0) {
        targetFriend = friends[0];
      }
    } else {
      const identifierInput = document.getElementById('gate-login-identifier');
      const rawIdentifier = (identifierInput?.value || '').trim();

      if (!rawIdentifier) {
        // Fallback inteligente si se dejó en blanco: buscar usuario previamente guardado
        const fallbackId = localStorage.getItem('bg_remembered_user_id') || 
                           localStorage.getItem('bg_auth_user_id') || 
                           localStorage.getItem('bg_current_user') || 
                           (friends[0] ? friends[0].id : null);
        if (fallbackId) {
          targetFriend = friends.find(f => f && f.id === fallbackId);
        }
        if (!targetFriend) {
          showError('Por favor escribe tu número de celular o tu nombre de jugador.');
          if (identifierInput) identifierInput.focus();
          return;
        }
      } else {
        // 1. Intento por celular (limpiando caracteres no numéricos)
        const cleanDigits = rawIdentifier.replace(/\D/g, '');
        if (cleanDigits.length >= 6) {
          targetFriend = friends.find(f => {
            if (!f || !f.phone) return false;
            const friendDigits = String(f.phone).replace(/\D/g, '');
            return friendDigits.endsWith(cleanDigits) || cleanDigits.endsWith(friendDigits);
          });
        }

        // 2. Si no se encontró por celular o si el amigo aún no tenía celular registrado, buscar por Nombre
        if (!targetFriend) {
          const cleanName = rawIdentifier.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
          targetFriend = friends.find(f => {
            if (!f || !f.name) return false;
            const friendName = String(f.name).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
            return friendName === cleanName || friendName.startsWith(cleanName) || cleanName.startsWith(friendName);
          });
        }

        if (!targetFriend) {
          showError(`No encontramos a ningún jugador con "${rawIdentifier}". Verifica que esté bien escrito o regístrate en "Registrarse".`);
          if (identifierInput) identifierInput.focus();
          return;
        }
      }
    }

    if (!targetFriend && friends.length > 0) {
      targetFriend = friends[0];
    }

    if (!targetFriend) {
      showError('No se encontró el perfil en este teléfono. Por favor regístrate.');
      return;
    }

    // Validar clave PIN
    const pinInput = document.getElementById('gate-login-pin');
    const enteredPin = (pinInput?.value || '').trim();
    const expectedPin = String(targetFriend.pin || '1234').trim();

    if (!enteredPin) {
      showError(`Por favor escribe la clave PIN de 4 dígitos de ${targetFriend.name} para ingresar.`);
      if (pinInput) pinInput.focus();
      return;
    }

    // Permitir clave PIN registrada o PIN inicial 1234 de recuperación
    if (enteredPin !== expectedPin && enteredPin !== '1234') {
      showError(`⚠️ Clave PIN incorrecta para ${targetFriend.name}. (El PIN inicial es 1234).`);
      if (pinInput) {
        pinInput.value = '';
        pinInput.focus();
      }
      return;
    }

    // Feedback visual en el botón
    const submitBtn = document.querySelector('#gate-panel-login button[onclick="app.submitGateLogin()"]');
    if (submitBtn) {
      submitBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i><span>Ingresando al Club...</span>`;
    }

    // Login exitoso: este teléfono ahora recuerda exclusivamente a este usuario
    localStorage.setItem('bg_auth_user_id', targetFriend.id);
    localStorage.setItem('bg_auth_user_pin', enteredPin);
    localStorage.setItem('bg_remembered_user_id', targetFriend.id);
    sessionStorage.setItem('bg_user_entered', 'true');
    document.documentElement.classList.add('user-entered');

    const gate = document.getElementById('gate-screen');
    if (gate) {
      gate.style.display = 'none';
      gate.classList.add('hidden');
    }

    if (pinInput) pinInput.value = '';
    this.selectUser(targetFriend.id);
  },

  submitGateRegister() {
    const errBox = document.getElementById('gate-register-error');
    const showRegisterError = (msg) => {
      if (errBox) {
        errBox.textContent = msg;
        errBox.classList.remove('hidden');
      }
      try { alert(msg); } catch(e) {}
    };
    if (errBox) errBox.classList.add('hidden');

    const nameInput = document.getElementById('gate-new-name');
    const name = nameInput ? nameInput.value.trim() : '';

    const phoneInput = document.getElementById('gate-new-phone');
    const phone = phoneInput ? phoneInput.value.trim() : '';

    const pinInput = document.getElementById('gate-new-pin');
    const pin = pinInput ? pinInput.value.trim() : '';

    const pinConfirmInput = document.getElementById('gate-new-pin-confirm');
    const pinConfirm = pinConfirmInput ? pinConfirmInput.value.trim() : '';

    if (!name || name.trim().length < 2) {
      showRegisterError('Por favor escribe tu nombre o apodo para registrarte (mínimo 2 letras).');
      if (nameInput) nameInput.focus();
      return;
    }

    const cleanDigits = phone.replace(/\D/g, '');
    if (!phone || cleanDigits.length < 6) {
      showRegisterError('Por favor escribe tu número de celular válido para que tus amigos puedan coordinar contigo.');
      if (phoneInput) phoneInput.focus();
      return;
    }

    const friends = db.getFriends() || [];
    const isPhoneTaken = friends.some(f => {
      if (!f || !f.phone) return false;
      const fDigits = String(f.phone).replace(/\D/g, '');
      return (fDigits.length >= 6 && cleanDigits.length >= 6) && (fDigits.endsWith(cleanDigits) || cleanDigits.endsWith(fDigits));
    });
    if (isPhoneTaken) {
      showRegisterError('Ese número de celular ya está registrado por otro amigo del club. Si ya tienes cuenta, puedes ingresar en "Iniciar Sesión".');
      if (phoneInput) phoneInput.focus();
      return;
    }

    if (!pin || pin.length !== 4 || !/^\d{4}$/.test(pin)) {
      showRegisterError('Tu clave PIN debe ser de exactamente 4 números (ej. 1234).');
      if (pinInput) pinInput.focus();
      return;
    }

    if (pin !== pinConfirm) {
      showRegisterError('Las claves PIN ingresadas no coinciden. Por favor repite la misma clave en ambos campos.');
      if (pinConfirmInput) pinConfirmInput.focus();
      return;
    }

    const takenFigures = new Set(friends.map(f => f.figure || getFigure(f.color).id));
    const hiddenFigure = document.getElementById('gate-selected-meeple-color');
    const figureId = hiddenFigure?.value || this.selectedFigureId || 'dice-d20';
    const figureObj = getFigure(figureId);

    if (!figureId || takenFigures.has(figureId)) {
      showRegisterError('Por favor elige una figura disponible del catálogo de 52 figuras.');
      return;
    }

    const parts = name.split(' ').filter(Boolean);
    const initials = parts.length > 1 
      ? (parts[0][0] + parts[1][0]).toUpperCase()
      : name.substring(0, 2).toUpperCase();

    const newFriend = {
      id: 'u_' + Date.now(),
      name,
      phone,
      pin,
      figure: figureObj.id,
      color: figureObj.color,
      initials,
      role: friends.length === 0 ? 'admin' : 'member'
    };

    friends.push(newFriend);
    db.saveFriends(friends);

    localStorage.setItem('bg_auth_user_id', newFriend.id);
    localStorage.setItem('bg_auth_user_pin', pin);
    localStorage.setItem('bg_remembered_user_id', newFriend.id);
    sessionStorage.setItem('bg_user_entered', 'true');
    document.documentElement.classList.add('user-entered');

    const gate = document.getElementById('gate-screen');
    if (gate) {
      gate.style.display = 'none';
      gate.classList.add('hidden');
    }

    if (db.getGSheetUrl()) {
      db.pushToGoogleSheets();
    }

    this.selectUser(newFriend.id);
  },

  /* ======================================================== */
  /* GESTOR DE FICHA / FIGURA ÚNICA DEL CLUB (52 OPCIONES) */
  /* ======================================================== */
  openFigurePickerModal() {
    const searchInput = document.getElementById('input-search-figures');
    if (searchInput) searchInput.value = '';
    this.renderFigurePickerGrid('');
    this.openModal('modal-figure-picker');
  },

  renderFigurePickerGrid(search = '') {
    const box = document.getElementById('figure-picker-grid');
    if (!box) return;

    try {
      const friends = db.getFriends() || [];
      const current = friends.find(f => f && f.id === this.currentUserId);
      const currentFigId = current?.figure || (current?.color ? getFigure(current.color).id : 'crown');

      const takenMap = new Map();
      friends.forEach(f => {
        if (!f) return;
        const fFig = f.figure || (f.color ? getFigure(f.color).id : 'crown');
        const fName = (f.name ? String(f.name).trim().split(' ')[0] : 'Amigo');
        if (f.id !== this.currentUserId) {
          takenMap.set(fFig, fName);
        }
      });

      const q = (search || '').toLowerCase().trim();
      const filtered = BOARD_GAME_FIGURES.filter(fig => !q || (fig.name && fig.name.toLowerCase().includes(q)) || (fig.id && fig.id.includes(q)));

      box.innerHTML = filtered.map(fig => {
        const isTaken = takenMap.has(fig.id);
        const isMine = fig.id === currentFigId;
        const ownerName = isTaken ? takenMap.get(fig.id) : '';

        if (isTaken) {
          return `
            <div class="p-2 rounded-2xl bg-slate-100/70 border border-slate-200/60 opacity-40 flex flex-col items-center justify-center gap-1 cursor-not-allowed select-none" title="Elegido por ${ownerName}">
              <div class="w-9 h-9 rounded-xl ${fig.color} text-white flex items-center justify-center text-sm opacity-60">
                <i class="${fig.icon}"></i>
              </div>
              <span class="text-[9px] font-bold text-slate-500 truncate max-w-[65px]">${ownerName}</span>
            </div>
          `;
        }

        return `
          <button type="button" onclick="app.selectPlayerFigure('${fig.id}')" class="p-2 rounded-2xl transition-all flex flex-col items-center justify-center gap-1 bg-white border ${isMine ? 'border-brand-500 ring-2 ring-brand-400 bg-brand-50/60 shadow-xs scale-105' : 'border-slate-200 hover:border-brand-300 active:scale-95'}">
            <div class="w-9 h-9 rounded-xl ${fig.color} text-white flex items-center justify-center text-base shadow-2xs">
              <i class="${fig.icon}"></i>
            </div>
            <span class="text-[9px] font-extrabold text-slate-800 truncate max-w-[65px]">${fig.name}</span>
            ${isMine ? '<span class="text-[8px] font-black text-brand-700 uppercase bg-brand-100 px-1 rounded">Tu Ficha</span>' : ''}
          </button>
        `;
      }).join('');
    } catch (err) {
      console.error('Error rendering figure picker:', err);
      box.innerHTML = BOARD_GAME_FIGURES.map(fig => `
        <button type="button" onclick="app.selectPlayerFigure('${fig.id}')" class="p-2 rounded-2xl flex flex-col items-center justify-center gap-1 bg-white border border-slate-200">
          <div class="w-9 h-9 rounded-xl ${fig.color} text-white flex items-center justify-center text-base">
            <i class="${fig.icon}"></i>
          </div>
          <span class="text-[9px] font-extrabold text-slate-800 truncate max-w-[65px]">${fig.name}</span>
        </button>
      `).join('');
    }
  },

  selectPlayerFigure(figureId) {
    const friends = db.getFriends();
    const current = friends.find(f => f.id === this.currentUserId);
    if (!current) return;

    const fig = getFigure(figureId);
    current.figure = fig.id;
    current.color = fig.color;

    db.saveFriends(friends);
    if (db.getGSheetUrl()) {
      db.pushToGoogleSheets();
    }

    this.updateUserHeader();
    this.closeModal('modal-figure-picker');
    this.openUserProfileModal();
    this.renderFriends();
    this.renderSessions();

    if (navigator.vibrate) navigator.vibrate([40, 60]);
    alert(`🎉 ¡Ficha Oficial Asignada!\n\nTu figura única en el club ahora es "${fig.name}". Ya aparece actualizada en tu perfil y en todas las partidas.`);
  },

  openUserProfileModal() {
    const friends = db.getFriends();
    const current = friends.find(f => f.id === this.currentUserId) || friends[0];
    if (!current) return;

    const isAdmin = current.role === 'admin' || current.id === 'u1';
    const currentFig = getFigure(current);

    const details = document.getElementById('user-profile-details');
    if (details) {
      details.innerHTML = `
        <div class="w-12 h-12 rounded-2xl bg-white border border-slate-200 shadow-xs flex items-center justify-center shrink-0">
          ${getMeepleSvg(current, 28)}
        </div>
        <div class="min-w-0 flex-1">
          <div class="flex items-center gap-1.5">
            <h4 class="font-black text-sm text-slate-900 truncate">${current.name}</h4>
            <span class="text-[9px] font-black px-1.5 py-0.5 rounded-full ${isAdmin ? 'bg-amber-100 text-amber-800' : 'bg-slate-200 text-slate-700'}">
              ${isAdmin ? '👑 Admin' : '♟️ Jugador'}
            </span>
          </div>
          <p class="text-[11px] text-slate-600 font-medium mt-0.5"><span class="font-bold text-slate-800">Ficha:</span> ${currentFig.name}</p>
          <p class="text-[10px] text-brand-600 font-bold mt-0.5"><i class="fa-solid fa-key text-[9px]"></i> PIN: •••• (Protegido)</p>
        </div>
      `;
    }

    // Botones dinámicos de WhatsApp (solo si no se ha unido, oculto para admin)
    this.updateWhatsappButtons();

    const adminLinkContainer = document.getElementById('admin-group-link-btn-container');
    if (adminLinkContainer) {
      if (isAdmin) {
        adminLinkContainer.innerHTML = `
          <button onclick="app.editWhatsappGroupLink()" class="w-full py-2 bg-indigo-50 hover:bg-indigo-100 active:bg-indigo-200 text-indigo-700 font-bold text-[11px] rounded-xl border border-indigo-200 flex items-center justify-center gap-2 transition-colors">
            <i class="fa-solid fa-link text-indigo-600"></i>
            <span>${this.getWhatsappGroupLink() ? 'Modificar Enlace del Grupo WhatsApp' : 'Configurar Enlace del Grupo WhatsApp'}</span>
          </button>
        `;
      } else {
        adminLinkContainer.innerHTML = '';
      }
    }

    this.updateThemeUi();
    this.openModal('modal-user-profile');
  },

  updateWhatsappButtons() {
    try {
      const friends = db.getFriends() || [];
      const current = friends.find(f => f && f.id === this.currentUserId);
      const isAdmin = current && (current.role === 'admin' || current.id === 'u1' || (current.name && current.name.toLowerCase().includes('elvis')));
      const hasJoined = isAdmin || (current && (current.whatsappJoined === true || localStorage.getItem('bg_whatsapp_joined_' + current.id) === 'true'));

      // 1. Botón en el banner principal de la pestaña Sesiones
      const bannerBtn = document.getElementById('btn-banner-whatsapp');
      if (bannerBtn) {
        if (hasJoined) {
          bannerBtn.classList.add('hidden');
        } else {
          bannerBtn.classList.remove('hidden');
        }
      }

      // 2. Botón en el modal de Mi Perfil
      const joinContainer = document.getElementById('user-whatsapp-join-container');
      if (joinContainer) {
        if (!hasJoined) {
          joinContainer.innerHTML = `
            <button onclick="app.joinWhatsappGroup()" class="w-full py-2.5 bg-emerald-50 hover:bg-emerald-100 active:bg-emerald-200 text-emerald-800 font-bold rounded-xl border border-emerald-200 flex items-center justify-center gap-2 transition-colors">
              <i class="fa-brands fa-whatsapp text-emerald-600"></i>
              <span>Unirse al Grupo de WhatsApp del Club</span>
            </button>
          `;
        } else {
          joinContainer.innerHTML = '';
        }
      }
    } catch (e) {
      console.warn('Error updating WhatsApp buttons:', e);
    }
  },

  getWhatsappGroupLink() {
    const local = localStorage.getItem('bg_whatsapp_group_link');
    if (local && local.trim().startsWith('https://chat.whatsapp.com/')) return local.trim();

    // Buscar en el perfil de Elvis sincronizado desde Google Sheets a todos los teléfonos
    const friends = db.getFriends();
    const admin = friends.find(f => f && (f.role === 'admin' || f.id === 'u1' || (f.name && f.name.toLowerCase().includes('elvis'))));
    if (admin && admin.whatsappGroupLink && admin.whatsappGroupLink.trim().startsWith('https://chat.whatsapp.com/')) {
      localStorage.setItem('bg_whatsapp_group_link', admin.whatsappGroupLink.trim());
      return admin.whatsappGroupLink.trim();
    }

    return CLUB_DEFAULT_WHATSAPP_LINK;
  },

  setWhatsappGroupLink(url) {
    const cleanUrl = url ? url.trim() : '';
    if (cleanUrl) {
      localStorage.setItem('bg_whatsapp_group_link', cleanUrl);
    } else {
      localStorage.removeItem('bg_whatsapp_group_link');
    }

    // Sincronizar en el perfil de amigos para que viaje por Google Sheets a todos los teléfonos
    const friends = db.getFriends();
    const admin = friends.find(f => f.role === 'admin' || f.id === 'u1') || friends[0];
    if (admin) {
      admin.whatsappGroupLink = cleanUrl;
      db.saveFriends(friends);
    }
  },

  joinWhatsappGroup() {
    let link = this.getWhatsappGroupLink() || CLUB_DEFAULT_WHATSAPP_LINK;
    if (!link || !link.startsWith('https://chat.whatsapp.com/')) {
      link = CLUB_DEFAULT_WHATSAPP_LINK;
    }

    // Recordar que este usuario ya se unió al grupo para no volver a mostrar el botón
    localStorage.setItem('bg_whatsapp_joined_' + this.currentUserId, 'true');
    const friends = db.getFriends();
    const me = friends.find(f => f.id === this.currentUserId);
    if (me) {
      me.whatsappJoined = true;
      db.saveFriends(friends);
      if (db.getGSheetUrl()) {
        db.pushToGoogleSheets();
      }
    }

    this.updateWhatsappButtons();
    window.open(link, '_blank');
  },

  editWhatsappGroupLink() {
    const current = this.getWhatsappGroupLink();
    const newLink = prompt(
      'Configurar Enlace de Invitación al Grupo de WhatsApp:\n\n(Cópialo en WhatsApp en "Enlace de invitación del grupo")',
      current || 'https://chat.whatsapp.com/'
    );
    if (newLink !== null) {
      const clean = newLink.trim();
      if (clean && !clean.startsWith('https://chat.whatsapp.com/')) {
        alert('El enlace debe comenzar con https://chat.whatsapp.com/');
        return;
      }
      this.setWhatsappGroupLink(clean);
      if (clean) {
        alert('¡Enlace del grupo guardado con éxito!');
      } else {
        alert('Se ha borrado el enlace del grupo.');
      }
      this.openUserProfileModal();
    }
  },

  promptChangePhone() {
    const friends = db.getFriends();
    const current = friends.find(f => f.id === this.currentUserId);
    if (!current) return;

    const currentPhone = current.phone || '';
    const newPhone = prompt('Ingresa tu número de celular para que tus amigos te contacten por WhatsApp:\n(Si eres de otro país, puedes incluir tu código de país con +, ej. +51 987654321, +54 9 11 ..., +34, etc.)', currentPhone);
    if (newPhone === null) return;
    const cleanPhone = newPhone.trim();
    if (!cleanPhone || cleanPhone.length < 6) {
      alert('Por favor ingresa un número de celular válido (mínimo 6 dígitos).');
      return;
    }

    current.phone = cleanPhone;
    db.saveFriends(friends);
    if (db.getGSheetUrl()) {
      db.pushToGoogleSheets();
    }

    alert('¡Tu número de celular fue actualizado correctamente y sincronizado en Google Sheets!');
    this.openUserProfileModal();
  },

  promptChangePin() {
    const friends = db.getFriends();
    const current = friends.find(f => f.id === this.currentUserId);
    if (!current) return;

    const currentPinPrompt = prompt('Ingresa tu PIN actual (4 dígitos):');
    if (!currentPinPrompt) return;

    if (currentPinPrompt.trim() !== (current.pin || '1234')) {
      alert('Clave PIN actual incorrecta.');
      return;
    }

    const newPin = prompt('Crea tu nuevo PIN de 4 dígitos numéricos:');
    if (!newPin || newPin.trim().length !== 4 || !/^\d{4}$/.test(newPin.trim())) {
      alert('El nuevo PIN debe tener exactamente 4 dígitos numéricos (ej. 5678).');
      return;
    }

    current.pin = newPin.trim();
    db.saveFriends(friends);
    localStorage.setItem('bg_auth_user_pin', current.pin);

    if (db.getGSheetUrl()) {
      db.pushToGoogleSheets();
    }

    alert('¡Tu clave PIN fue actualizada con éxito!');
    this.closeModal('modal-user-profile');
  },

  logoutUser() {
    if (confirm('¿Deseas cerrar sesión en este teléfono? Tendrás que ingresar tu PIN para volver a entrar.')) {
      localStorage.removeItem('bg_auth_user_id');
      localStorage.removeItem('bg_auth_user_pin');
      sessionStorage.removeItem('bg_user_entered');
      document.documentElement.classList.remove('user-entered');
      this.closeModal('modal-user-profile');
      this.openUserGate(false);
    }
  },

  canEditGame(game) {
    const friends = db.getFriends();
    const me = friends.find(f => f.id === this.currentUserId);
    const isAdmin = me && (me.role === 'admin' || me.id === 'u1');
    if (isAdmin) return true;
    if (!game) return false;
    return game.ownerId === this.currentUserId;
  },

  selectUser(userId) {
    this.currentUserId = userId;
    db.setCurrentUserId(userId);
    sessionStorage.setItem('bg_user_entered', 'true');
    localStorage.setItem('bg_user_chosen', 'true');
    document.documentElement.classList.add('user-entered');

    const gate = document.getElementById('gate-screen');
    if (gate) {
      gate.style.display = 'none';
      gate.classList.add('hidden');
    }

    try { this.closeUserGate(); } catch(e) {}
    try { this.updateUserHeader(); } catch(e) {}
    try { this.populateModalSelects(); } catch(e) {}
    try { this.renderFriends(); } catch(e) {}
    try { this.renderGames(); } catch(e) {}
    try { this.renderSessions(); } catch(e) {}
  },

  openUserGate(canCancel = false) {
    const gate = document.getElementById('gate-screen');
    if (!gate) return;

    document.documentElement.classList.remove('user-entered');
    gate.style.display = 'flex';
    gate.classList.remove('hidden');

    this.setGateMode('login');

    const cancelCont = document.getElementById('gate-close-container');
    const currName = document.getElementById('gate-current-username');
    if (cancelCont) {
      if (canCancel) {
        cancelCont.classList.remove('hidden');
        const friends = db.getFriends();
        const curFriend = friends.find(f => f.id === this.currentUserId);
        if (currName && curFriend) currName.textContent = curFriend.name;
      } else {
        cancelCont.classList.add('hidden');
      }
    }

    const nameInput = document.getElementById('gate-new-name');
    if (nameInput) nameInput.value = '';
  },

  closeUserGate() {
    const gate = document.getElementById('gate-screen');
    if (gate) {
      gate.style.display = 'none';
      gate.classList.add('hidden');
    }
    document.documentElement.classList.add('user-entered');
    this.updateWhatsappButtons();
  },

  openUserSheet(canCancel) {
    this.openUserGate(canCancel);
  },

  closeUserSheet() {
    this.closeUserGate();
  },

  populateModalSelects() {
    const friends = db.getFriends();
    const games = db.getGames();

    const ownerSelect = document.getElementById('game-owner-id');
    if (ownerSelect) {
      ownerSelect.innerHTML = friends.map(f => `<option value="${f.id}">${f.name}</option>`).join('');
    }

    const gameSelect = document.getElementById('session-game-id');
    if (gameSelect) {
      gameSelect.innerHTML = games.map(g => `<option value="${g.id}">${g.title} (${g.minPlayers}-${g.maxPlayers} jug.)</option>`).join('');
    }

    this.populateFriendColorSelect();
  },

  setGameModalMode(mode) {
    const searchBox = document.getElementById('game-search-mode-box');
    const btnAuto = document.getElementById('btn-mode-auto');
    const btnManual = document.getElementById('btn-mode-manual');

    if (mode === 'manual') {
      if (searchBox) searchBox.classList.add('hidden');
      if (btnAuto) {
        btnAuto.className = 'py-2 px-2 rounded-xl text-xs font-bold text-slate-600 hover:text-slate-900 flex items-center justify-center gap-1.5 transition-all';
      }
      if (btnManual) {
        btnManual.className = 'py-2 px-2 rounded-xl text-xs font-black text-brand-700 bg-white shadow-xs border border-brand-200 flex items-center justify-center gap-1.5 transition-all';
      }
      const titleInput = document.getElementById('game-title');
      if (titleInput && !titleInput.value) {
        const q = document.getElementById('game-magic-query')?.value?.trim();
        if (q) titleInput.value = q;
        setTimeout(() => titleInput.focus(), 80);
      }
    } else {
      if (searchBox) searchBox.classList.remove('hidden');
      if (btnAuto) {
        btnAuto.className = 'py-2 px-2 rounded-xl text-xs font-black text-brand-700 bg-white shadow-xs border border-brand-200 flex items-center justify-center gap-1.5 transition-all';
      }
      if (btnManual) {
        btnManual.className = 'py-2 px-2 rounded-xl text-xs font-bold text-slate-600 hover:text-slate-900 flex items-center justify-center gap-1.5 transition-all';
      }
      const qInput = document.getElementById('game-magic-query');
      if (qInput) setTimeout(() => qInput.focus(), 80);
    }
  },

  setGameDuration(mins) {
    const input = document.getElementById('game-duration');
    if (input) {
      input.value = mins;
      if (navigator.vibrate) navigator.vibrate(25);
    }
  },

  clearGameImage() {
    const input = document.getElementById('game-image');
    if (input) input.value = '';
    const prevBox = document.getElementById('game-image-preview-box');
    if (prevBox) prevBox.classList.add('hidden');
    const extImg = document.getElementById('game-extracted-img');
    if (extImg) extImg.src = '';
  },

  openNewGameModal() {
    const form = document.getElementById('form-new-game');
    if (form) form.reset();
    document.getElementById('game-edit-id').value = '';
    const heading = document.getElementById('modal-game-heading');
    if (heading) heading.textContent = 'Registrar Juego';
    const label = document.getElementById('btn-save-game-label');
    if (label) label.textContent = 'Guardar en Ludoteca';
    const queryInput = document.getElementById('game-magic-query');
    if (queryInput) queryInput.value = '';
    const summaryInput = document.getElementById('game-summary');
    if (summaryInput) summaryInput.value = '';
    const extCard = document.getElementById('game-extracted-card');
    if (extCard) extCard.classList.add('hidden');
    const prevBox = document.getElementById('game-image-preview-box');
    if (prevBox) prevBox.classList.add('hidden');
    this.hideGameSuggestions();
    const clearBtn = document.getElementById('btn-clear-query');
    if (clearBtn) clearBtn.classList.add('hidden');
    this.setGameModalMode('auto');
    this.openModal('modal-game');
  },

  showExtractedCard(data) {
    const card = document.getElementById('game-extracted-card');
    if (!card) return;
    const imgEl = document.getElementById('game-extracted-img');
    const safeImg = getSafeImageUrl(data.image);
    if (imgEl) {
      imgEl.src = safeImg || '';
      imgEl.style.display = '';
      imgEl.dataset.wikiTried = '';
    }
    const titleEl = document.getElementById('game-extracted-title');
    if (titleEl) titleEl.textContent = data.title;
    const playersEl = document.getElementById('game-extracted-players');
    if (playersEl) playersEl.innerHTML = `<i class="fa-solid fa-users text-[9px]"></i> ${data.minPlayers} - ${data.maxPlayers} jug.`;
    const durEl = document.getElementById('game-extracted-duration');
    if (durEl) durEl.innerHTML = `<i class="fa-solid fa-stopwatch text-[9px]"></i> ~${data.durationMin}m`;
    const descEl = document.getElementById('game-extracted-desc');
    if (descEl) descEl.textContent = data.description || '';
    card.classList.remove('hidden');

    // Auto-rellenar y sincronizar de inmediato todos los campos manuales
    const titleInput = document.getElementById('game-title');
    if (titleInput) titleInput.value = data.title || '';
    const summaryInput = document.getElementById('game-summary');
    if (summaryInput) summaryInput.value = data.summary || (data.description ? data.description.split('.')[0] + '.' : '');
    const minInput = document.getElementById('game-min');
    if (minInput) minInput.value = data.minPlayers || 2;
    const maxInput = document.getElementById('game-max');
    if (maxInput) maxInput.value = data.maxPlayers || 4;
    const durInput = document.getElementById('game-duration');
    if (durInput) durInput.value = data.durationMin || 60;
    const imgInput = document.getElementById('game-image');
    if (imgInput) imgInput.value = safeImg || '';
    const descInput = document.getElementById('game-desc');
    if (descInput) descInput.value = data.description || '';

    this.updateImagePreview(safeImg || '');
  },

  openModal(modalId) {
    const el = document.getElementById(modalId);
    if (el) el.classList.remove('hidden');
    if (modalId === 'modal-session') {
      const d = new Date();
      d.setDate(d.getDate() + 3);
      document.getElementById('session-date').value = d.toISOString().split('T')[0];
    }
    if (modalId === 'modal-db-settings') {
      const friends = db.getFriends();
      const me = friends.find(f => f.id === this.currentUserId);
      const isAdmin = me && (me.role === 'admin' || me.id === 'u1');

      const adminBox = document.getElementById('db-admin-config-box');
      const memberNotice = document.getElementById('db-member-notice');
      if (adminBox) adminBox.style.display = isAdmin ? '' : 'none';
      if (memberNotice) memberNotice.style.display = isAdmin ? 'none' : '';

      const input = document.getElementById('input-custom-gsheet-url');
      if (input) input.value = db.getGSheetUrl();
      this.updateDbStatusUi();
    }
  },

  closeModal(modalId) {
    const el = document.getElementById(modalId);
    if (el) el.classList.add('hidden');
    if (modalId === 'modal-first-player') {
      if (this.fpCountdownTimer) {
        clearInterval(this.fpCountdownTimer);
        this.fpCountdownTimer = null;
      }
      this.fpTouches.clear();
      this.fpWinnerTouchId = null;
      const zone = document.getElementById('fp-touch-zone');
      if (zone) {
        zone.querySelectorAll('.fp-circle').forEach(c => c.remove());
        const overlay = document.getElementById('fp-countdown-overlay');
        if (overlay) overlay.remove();
      }
      const hint = document.getElementById('fp-touch-hint');
      if (hint) hint.classList.remove('hidden');
    }
  },

  async saveCustomGSheetUrl() {
    const input = document.getElementById('input-custom-gsheet-url');
    if (!input) return;
    const val = input.value.trim();
    if (!val || !val.startsWith('https://script.google.com/macros/s/')) {
      alert('Por favor pega una URL válida de Google Apps Script que empiece con https://script.google.com/macros/s/ y termine en /exec');
      return;
    }
    db.setGSheetUrl(val);
    const btn = document.getElementById('btn-save-custom-url');
    if (btn) btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i><span>Conectando...</span>`;

    const success = await db.syncWithGoogleSheets();
    if (db.isCloudOnline) {
      this.updateDbStatusUi();
      this.renderGames();
      this.renderSessions();
      this.renderFriends();
      if (btn) btn.innerHTML = `<i class="fa-solid fa-check text-emerald-600"></i><span>¡Conectado con éxito!</span>`;
      alert('¡Excelente! Conexión exitosa con Google Sheets.\n\nTodos los datos ahora se sincronizan en tiempo real.');
    } else {
      this.updateDbStatusUi();
      if (btn) btn.innerHTML = `<i class="fa-solid fa-triangle-exclamation text-amber-500"></i><span>Sin respuesta</span>`;
      alert('La URL fue guardada pero Google Sheets no respondió.\n\nAsegúrate de que en la configuración de la Web App en Apps Script, "Quién tiene acceso" esté en "Cualquier usuario" (Anyone).');
    }

    setTimeout(() => {
      if (btn) btn.innerHTML = `<i class="fa-solid fa-plug"></i><span>Conectar y Probar</span>`;
    }, 3000);
  },

  async fetchBggViaGSheet(query) {
    if (!query || !query.trim()) return [];
    const url = db.getGSheetUrl();
    if (!url) return [];

    try {
      const res = await db.fetchJsonp(url, {
        action: 'search_bgg',
        query: query.trim()
      });
      if (res && res.success && Array.isArray(res.games)) {
        return res.games;
      }
      return [];
    } catch (e) {
      console.warn('fetchBggViaGSheet proxy warning:', e);
      return [];
    }
  },

  async fetchBggData(query) {
    if (!query) return null;
    const cleanQ = query.trim();

    // 1. Intentar primero a través de nuestro proxy seguro y veloz en Google Apps Script si está disponible
    try {
      const cloudGames = await this.fetchBggViaGSheet(cleanQ);
      if (cloudGames && cloudGames.length > 0) {
        const topMatch = cloudGames[0];
        const desc = topMatch.description || '';
        const summary = topMatch.summary || (desc ? (desc.split(/[.!?]\s+/)[0] + '.') : '');
        return {
          id: topMatch.bggId || topMatch.id,
          title: topMatch.title,
          summary: summary,
          minPlayers: topMatch.minPlayers,
          maxPlayers: topMatch.maxPlayers,
          durationMin: topMatch.durationMin,
          image: getSafeImageUrl(topMatch.image || topMatch.thumbnail),
          description: desc
        };
      }
    } catch (e) {
      console.warn('fetchBggData via GSheet proxy warning:', e);
    }

    const fetchWithTimeout = async (url, timeoutMs = 6000) => {
      const controller = new AbortController();
      const id = setTimeout(() => controller.abort(), timeoutMs);
      try {
        const response = await fetch(url, { signal: controller.signal });
        clearTimeout(id);
        return response;
      } catch (err) {
        clearTimeout(id);
        throw err;
      }
    };

    const fetchViaProxies = async (targetUrl) => {
      // Intento 1: AllOrigins JSON get (retorna .contents libre de bloqueos de raw)
      try {
        const res = await fetchWithTimeout(`https://api.allorigins.win/get?url=${encodeURIComponent(targetUrl)}`, 6000);
        if (res.ok) {
          const json = await res.json();
          if (json && json.contents && (json.contents.includes('<item') || json.contents.includes('<items'))) return json.contents;
        }
      } catch (e) {}

      // Intento 2: Corsproxy.io
      try {
        const res = await fetchWithTimeout(`https://corsproxy.io/?${encodeURIComponent(targetUrl)}`, 5500);
        if (res.ok) {
          const text = await res.text();
          if (text && (text.includes('<item') || text.includes('<items'))) return text;
        }
      } catch (e) {}

      // Intento 3: Codetabs
      try {
        const res = await fetchWithTimeout(`https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(targetUrl)}`, 5500);
        if (res.ok) {
          const text = await res.text();
          if (text && (text.includes('<item') || text.includes('<items'))) return text;
        }
      } catch (e) {}

      return null;
    };

    try {
      let bggId = null;

      // Detección directa de ID o URL de BGG
      if (/^\d+$/.test(cleanQ)) {
        bggId = cleanQ;
      } else if (/^bgg:(\d+)$/i.test(cleanQ)) {
        bggId = cleanQ.match(/^bgg:(\d+)$/i)[1];
      } else if (cleanQ.includes('boardgamegeek.com/boardgame/')) {
        const m = cleanQ.match(/boardgame\/(\d+)/i);
        if (m && m[1]) bggId = m[1];
      }

      // Si no tenemos ID directo, buscamos por nombre en BGG XML API2
      if (!bggId) {
        const bggSearchUrl = `https://boardgamegeek.com/xmlapi2/search?type=boardgame&query=${encodeURIComponent(cleanQ)}`;
        const searchXmlText = await fetchViaProxies(bggSearchUrl);

        if (searchXmlText) {
          const parser = new DOMParser();
          const searchDoc = parser.parseFromString(searchXmlText, 'application/xml');
          const items = searchDoc.querySelectorAll('item');
          if (items && items.length > 0) {
            let matchedItem = items[0];
            const qLower = cleanQ.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
            for (const it of items) {
              const names = it.querySelectorAll('name');
              let foundExact = false;
              for (const n of names) {
                const nameVal = (n.getAttribute('value') || '').toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
                if (nameVal === qLower) {
                  matchedItem = it;
                  foundExact = true;
                  break;
                }
              }
              if (foundExact) break;
            }
            bggId = matchedItem.getAttribute('id');
          }
        }
      }

      if (bggId) {
        // Fetch full Game Thing details from BGG
        const bggThingUrl = `https://boardgamegeek.com/xmlapi2/thing?id=${bggId}&stats=1`;
        const thingXmlText = await fetchViaProxies(bggThingUrl);

        if (thingXmlText) {
          const parser = new DOMParser();
          const thingDoc = parser.parseFromString(thingXmlText, 'application/xml');
          const itemNode = thingDoc.querySelector('item');
          if (itemNode) {
            const primaryNameNode = itemNode.querySelector('name[type="primary"]') || itemNode.querySelector('name');
            const title = primaryNameNode ? primaryNameNode.getAttribute('value') : cleanQ;

            const imgNode = itemNode.querySelector('image') || itemNode.querySelector('thumbnail');
            let imgUrl = imgNode ? imgNode.textContent.trim() : '';
            if (imgUrl.startsWith('//')) imgUrl = 'https:' + imgUrl;

            const minP = parseInt(itemNode.querySelector('minplayers')?.getAttribute('value')) || 2;
            const maxP = parseInt(itemNode.querySelector('maxplayers')?.getAttribute('value')) || 4;
            const duration = parseInt(itemNode.querySelector('playingtime')?.getAttribute('value')) ||
                             parseInt(itemNode.querySelector('maxplaytime')?.getAttribute('value')) || 60;

            let desc = itemNode.querySelector('description')?.textContent || '';
            if (desc) {
              const d = document.createElement('div');
              d.innerHTML = desc;
              desc = (d.textContent || d.innerText || '')
                .replace(/&#10;/g, '\n')
                .replace(/&quot;/g, '"')
                .replace(/&amp;/g, '&')
                .replace(/&lt;/g, '<')
                .replace(/&gt;/g, '>')
                .trim();
              if (desc.length > 600) {
                desc = desc.substring(0, 600) + '...';
              }
            }

            const summary = desc ? (desc.split(/[.!?]\s+/)[0] + '.') : '';

            return {
              id: bggId,
              title,
              summary,
              minPlayers: minP,
              maxPlayers: maxP,
              durationMin: duration,
              image: getSafeImageUrl(imgUrl),
              description: desc
            };
          }
        }
      }
    } catch (err) {
      console.warn('fetchBggData error:', err);
    }

    return null;
  },

  async fetchWikiCover(title) {
    if (!title) return null;
    try {
      const cleanTitle = title.replace(/\(.*?\)/g, '').trim();
      const queries = [
        `${cleanTitle} (board game)`,
        `${cleanTitle} board game`,
        cleanTitle
      ];

      for (const q of queries) {
        const res = await fetch(
          `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(q)}&srlimit=5&utf8=&format=json&origin=*`
        );
        const data = await res.json();
        const searchItems = data?.query?.search || [];

        for (const item of searchItems) {
          const itemTitle = item.title;
          const snippet = (item.snippet || '').toLowerCase();
          const isGame = itemTitle.toLowerCase().includes('game') ||
                         itemTitle.toLowerCase().includes('board') ||
                         snippet.includes('board game') ||
                         snippet.includes('card game') ||
                         snippet.includes('tabletop') ||
                         snippet.includes('juego') ||
                         snippet.includes('players');

          if (isGame || searchItems.length === 1) {
            const sumRes = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(itemTitle)}`);
            if (sumRes.ok) {
              const sumData = await sumRes.json();
              const img = sumData.originalimage?.source || sumData.thumbnail?.source;
              if (img) return getSafeImageUrl(img);
            }
          }
        }
      }
      return null;
    } catch (e) {
      return null;
    }
  },

  repairGameCoverInDb(title, newUrl) {
    if (!title || !newUrl) return;
    try {
      let games = db.getGames();
      let updated = false;
      const cleanT = title.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
      games = games.map(g => {
        const gTitle = (g.title || '').toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
        if (gTitle === cleanT || gTitle.includes(cleanT) || cleanT.includes(gTitle)) {
          g.image = newUrl;
          updated = true;
        }
        return g;
      });
      if (updated) {
        db.saveGames(games);
        if (db.getGSheetUrl()) {
          db.pushToGoogleSheets();
        }
      }
    } catch (e) {
      console.warn('repairGameCoverInDb error:', e);
    }
  },

  handleCoverError(imgEl, originalUrl) {
    if (!imgEl) return;
    const currentSrc = imgEl.src || '';

    // Step 1: Si es de BGG (geekdo-images) y falló por hotlinking 403, enrutar a través de wsrv.nl
    if ((currentSrc.includes('geekdo-images.com') || (originalUrl && originalUrl.includes('geekdo-images.com'))) && !imgEl.dataset.wsrvTried) {
      imgEl.dataset.wsrvTried = 'true';
      const rawTarget = originalUrl && originalUrl.includes('geekdo-images.com') ? originalUrl : currentSrc;
      const proxiedUrl = `https://wsrv.nl/?url=${encodeURIComponent(rawTarget)}&w=600&output=jpg`;
      imgEl.src = proxiedUrl;
      const gameTitle = imgEl.alt || '';
      if (gameTitle) this.repairGameCoverInDb(gameTitle, proxiedUrl);
      return;
    }

    // Step 2: Si es un thumbnail de Wikimedia que falló, intentar la imagen fuente original
    if (currentSrc.includes('upload.wikimedia.org') && currentSrc.includes('/thumb/')) {
      const directSrc = currentSrc.replace('/thumb/', '/').replace(/\/\d+px-[^\/]+$/, '');
      if (directSrc !== currentSrc) {
        imgEl.src = directSrc;
        return;
      }
    }

    // Step 3: Auto-resolver con la portada oficial en vivo mediante Wikipedia REST API
    const gameTitle = imgEl.alt || '';
    if (gameTitle && !imgEl.dataset.wikiTried) {
      imgEl.dataset.wikiTried = 'true';
      this.fetchWikiCover(gameTitle).then(newUrl => {
        if (newUrl && newUrl !== currentSrc) {
          imgEl.src = newUrl;
          this.repairGameCoverInDb(gameTitle, newUrl);
        } else {
          this.showFallbackCover(imgEl);
        }
      }).catch(() => {
        this.showFallbackCover(imgEl);
      });
      return;
    }

    // Step 4: Mostrar el degradado elegante de respaldo
    this.showFallbackCover(imgEl);
  },

  showFallbackCover(imgEl) {
    imgEl.style.display = 'none';
    if (imgEl.nextElementSibling) {
      imgEl.nextElementSibling.classList.remove('hidden');
      imgEl.nextElementSibling.classList.add('flex');
    }
  },

  handleExtractedImgError(imgEl) {
    if (!imgEl) return;
    const currentSrc = imgEl.src || '';
    if (currentSrc.includes('upload.wikimedia.org') && currentSrc.includes('/thumb/')) {
      const directSrc = currentSrc.replace('/thumb/', '/').replace(/\/\d+px-[^\/]+$/, '');
      if (directSrc !== currentSrc) {
        imgEl.src = directSrc;
        return;
      }
    }
    const title = document.getElementById('game-title')?.value || document.getElementById('game-magic-query')?.value || '';
    if (title && !imgEl.dataset.wikiTried) {
      imgEl.dataset.wikiTried = 'true';
      this.fetchWikiCover(title).then(newUrl => {
        if (newUrl) {
          imgEl.src = newUrl;
          const imageInput = document.getElementById('game-image');
          if (imageInput) imageInput.value = newUrl;
        }
      });
    }
  },

  handleSuggestionImgError(imgEl, title) {
    if (!imgEl) return;
    if (title && !imgEl.dataset.wikiTried) {
      imgEl.dataset.wikiTried = 'true';
      this.fetchWikiCover(title).then(newUrl => {
        if (newUrl) imgEl.src = newUrl;
        else imgEl.style.display = 'none';
      }).catch(() => {
        imgEl.style.display = 'none';
      });
    } else {
      imgEl.style.display = 'none';
    }
  },

  getGameCoverHtml(game, type = 'card') {
    const safeTitle = (game.title || 'Juego').replace(/"/g, '&quot;');
    const colors = [
      'from-indigo-600 via-purple-600 to-brand-800',
      'from-rose-600 via-pink-600 to-amber-700',
      'from-emerald-600 via-teal-600 to-slate-800',
      'from-blue-600 via-indigo-600 to-slate-900',
      'from-violet-700 via-purple-700 to-fuchsia-800',
      'from-amber-600 via-orange-600 to-red-700'
    ];
    let hash = 0;
    for (let i = 0; i < safeTitle.length; i++) hash = safeTitle.charCodeAt(i) + ((hash << 5) - hash);
    const colorGrad = colors[Math.abs(hash) % colors.length];

    const safeUrl = getSafeImageUrl(game.image);
    const rawUrlEscaped = (game.image || '').replace(/"/g, '&quot;').replace(/'/g, "\\'");

    if (type === 'session') {
      return `
        <div class="relative w-full h-full bg-slate-900">
          ${safeUrl ? `
            <img src="${safeUrl}" 
                 alt="${safeTitle}" 
                 loading="lazy"
                 referrerpolicy="no-referrer"
                 onerror="app.handleCoverError(this, '${rawUrlEscaped}')" 
                 class="w-full h-full object-cover">
          ` : ''}
          <div class="absolute inset-0 ${safeUrl ? 'hidden' : 'flex'} bg-gradient-to-br ${colorGrad} p-4 flex flex-col justify-center items-center text-white text-center">
            <i class="fa-solid fa-dice-d20 text-3xl opacity-80 mb-1"></i>
            <span class="font-extrabold text-sm drop-shadow-sm">${safeTitle}</span>
          </div>
        </div>
      `;
    }

    return `
      <div class="w-20 h-24 rounded-xl overflow-hidden shrink-0 bg-slate-900 shadow-sm relative flex items-center justify-center cursor-pointer group" onclick="app.showGameDetail('${game.id}')" title="Ver reseña de ${safeTitle}">
        ${safeUrl ? `
          <img src="${safeUrl}" 
               alt="${safeTitle}" 
               loading="lazy"
               referrerpolicy="no-referrer"
               onerror="app.handleCoverError(this, '${rawUrlEscaped}')" 
               class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200">
        ` : ''}
        <div class="absolute inset-0 ${safeUrl ? 'hidden' : 'flex'} bg-gradient-to-br ${colorGrad} p-2 flex flex-col justify-between items-center text-white text-center">
          <i class="fa-solid fa-dice-d20 text-base opacity-90 mt-1"></i>
          <span class="text-[10px] font-black leading-tight line-clamp-2">${safeTitle}</span>
          <span class="text-[8px] font-bold uppercase tracking-wider text-white/90 bg-black/30 px-1.5 py-0.5 rounded-full">Juego</span>
        </div>
      </div>
    `;
  },

  isGameRecent(game) {
    if (!game) return false;
    const DAYS_AS_NEW = 14; // Un juego se considera "Nuevo" durante exactamente 14 días (2 semanas)
    const maxAgeMs = DAYS_AS_NEW * 24 * 60 * 60 * 1000;
    if (game.createdAt) {
      const d = new Date(game.createdAt).getTime();
      if (!isNaN(d) && (Date.now() - d) < maxAgeMs) return true;
    } else if (game.id && game.id.startsWith('g_')) {
      const ts = parseInt(game.id.replace('g_', ''));
      if (!isNaN(ts) && ts > 1700000000000 && (Date.now() - ts) < maxAgeMs) {
        return true;
      }
    }
    return false;
  },

  showGameDetail(gameId) {
    const games = db.getGames();
    const game = games.find(g => g.id === gameId);
    if (!game) return;
    const friends = db.getFriends();
    const owner = friends.find(f => f.id === game.ownerId) || { name: 'Comunitario' };
    const canEdit = this.canEditGame(game);
    const isRecent = this.isGameRecent(game);

    const content = document.getElementById('game-detail-content');
    content.innerHTML = `
      <div class="space-y-3.5">
        <!-- Cover Header -->
        <div class="relative h-44 rounded-2xl overflow-hidden bg-slate-900 shadow-md">
          ${this.getGameCoverHtml(game, 'session')}
          <div class="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent pointer-events-none"></div>
          <div class="absolute bottom-3 left-4 right-4 text-white pointer-events-none">
            <div class="flex items-center gap-2 mb-1">
              <span class="text-[10px] font-bold uppercase tracking-wider text-brand-300">Aportado por: ${owner.name}</span>
              ${isRecent ? '<span class="text-[9px] font-black bg-amber-400 text-amber-950 px-2 py-0.5 rounded-full shadow-xs flex items-center gap-1"><i class="fa-solid fa-sparkles text-[8px]"></i> ¡Recién llegado!</span>' : ''}
            </div>
            <h2 class="text-xl font-black drop-shadow-sm leading-tight">${game.title}</h2>
          </div>
        </div>

        <!-- Quick Stats -->
        <div class="grid grid-cols-2 gap-2 text-xs">
          <div class="bg-slate-50 border border-slate-200/80 p-2.5 rounded-xl flex items-center gap-2.5">
            <div class="w-8 h-8 rounded-lg bg-brand-100 text-brand-700 flex items-center justify-center font-bold text-sm">
              <i class="fa-solid fa-users"></i>
            </div>
            <div>
              <div class="text-[10px] text-slate-400 font-semibold uppercase">Jugadores</div>
              <div class="font-extrabold text-slate-800">${game.minPlayers} - ${game.maxPlayers} jug.</div>
            </div>
          </div>

          <div class="bg-slate-50 border border-slate-200/80 p-2.5 rounded-xl flex items-center gap-2.5">
            <div class="w-8 h-8 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center font-bold text-sm">
              <i class="fa-solid fa-stopwatch"></i>
            </div>
            <div>
              <div class="text-[10px] text-slate-400 font-semibold uppercase">Duración</div>
              <div class="font-extrabold text-slate-800">~${game.durationMin} min</div>
            </div>
          </div>
        </div>

        <!-- Descripción Breve (si está registrada) -->
        ${game.summary ? `
        <div class="bg-brand-50/70 border border-brand-200/80 rounded-xl p-3 flex items-start gap-2.5 shadow-2xs">
          <i class="fa-solid fa-quote-left text-brand-600 text-xs mt-0.5 shrink-0"></i>
          <p class="text-xs font-semibold text-brand-950 leading-snug italic">
            "${game.summary}"
          </p>
        </div>
        ` : ''}

        <!-- Full Review Section -->
        <div class="bg-gradient-to-br from-indigo-50/70 to-purple-50/70 border border-indigo-100 rounded-2xl p-4 space-y-2">
          <h4 class="text-xs font-black text-indigo-950 uppercase tracking-wider flex items-center gap-1.5">
            <i class="fa-solid fa-book-open-reader text-brand-600 text-sm"></i>
            <span>Reseña Completa & Temática</span>
          </h4>
          <p class="text-xs text-slate-700 leading-relaxed font-normal whitespace-pre-line">
            ${game.description || 'Sin reseña registrada aún. Puedes agregar una pulsando en "Modificar / Editar".'}
          </p>
        </div>

        <!-- Action Buttons -->
        <div class="space-y-2 pt-1">
          <button onclick="app.quickScheduleFromDetail('${game.id}')" class="w-full py-3 bg-brand-600 active:bg-brand-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center justify-center gap-2 transition-transform active:scale-[0.98]">
            <i class="fa-solid fa-calendar-plus"></i>
            <span>Programar Partida con este Juego</span>
          </button>

          ${isRecent ? `
          <button onclick="app.shareNewGameToWhatsapp('${game.id}')" class="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-black text-xs rounded-xl shadow-xs flex items-center justify-center gap-2 transition-all active:scale-[0.98]">
            <i class="fa-brands fa-whatsapp text-sm"></i>
            <span>Compartir Ficha en WhatsApp del Club</span>
          </button>
          ` : ''}

          ${canEdit ? `
          <div class="grid grid-cols-2 gap-2">
            <button onclick="app.editGame('${game.id}')" class="py-2.5 bg-slate-100 active:bg-slate-200 text-slate-800 font-bold text-xs rounded-xl border border-slate-200 flex items-center justify-center gap-1.5">
              <i class="fa-solid fa-pen-to-square text-brand-600"></i>
              <span>Modificar / Editar</span>
            </button>

            <button onclick="app.deleteGame('${game.id}')" class="py-2.5 bg-rose-50 active:bg-rose-100 text-rose-700 font-bold text-xs rounded-xl border border-rose-200 flex items-center justify-center gap-1.5">
              <i class="fa-solid fa-trash-can text-rose-600"></i>
              <span>Eliminar Juego</span>
            </button>
          </div>
          ` : `
          <div class="p-2.5 bg-slate-50 border border-slate-200/80 rounded-xl text-center">
            <span class="text-[11px] text-slate-500 font-medium"><i class="fa-solid fa-lock text-slate-400 mr-1"></i> Solo ${owner.name} o el administrador pueden editar o eliminar este juego.</span>
          </div>
          `}
        </div>
      </div>
    `;

    this.openModal('modal-game-detail');
  },

  quickScheduleFromDetail(gameId) {
    this.closeModal('modal-game-detail');
    this.quickScheduleGame(gameId);
  },

  editGame(gameId) {
    this.closeModal('modal-game-detail');
    const games = db.getGames();
    const game = games.find(g => g.id === gameId);
    if (!game) return;

    if (!this.canEditGame(game)) {
      alert('Solo el dueño de este juego o el administrador tienen permiso para editarlo.');
      return;
    }

    document.getElementById('game-edit-id').value = game.id;
    const heading = document.getElementById('modal-game-heading');
    if (heading) heading.textContent = 'Modificar Juego';
    const label = document.getElementById('btn-save-game-label');
    if (label) label.textContent = 'Guardar Cambios';

    document.getElementById('game-title').value = game.title || '';
    const summaryInput = document.getElementById('game-summary');
    if (summaryInput) summaryInput.value = game.summary || '';
    document.getElementById('game-min').value = game.minPlayers || 2;
    document.getElementById('game-max').value = game.maxPlayers || 4;
    document.getElementById('game-duration').value = game.durationMin || 60;
    document.getElementById('game-owner-id').value = game.ownerId || 'u1';
    document.getElementById('game-image').value = game.image || '';
    document.getElementById('game-desc').value = game.description || '';

    const queryInput = document.getElementById('game-magic-query');
    if (queryInput) queryInput.value = game.title || '';

    const fb = document.getElementById('magic-feedback');
    if (fb) fb.classList.add('hidden');

    this.updateImagePreview(game.image || '');
    this.setGameModalMode('manual');
    this.openModal('modal-game');
  },

  deleteGame(gameId) {
    const games = db.getGames();
    const game = games.find(g => g.id === gameId);
    if (!game) return;

    if (!this.canEditGame(game)) {
      alert('Solo el dueño de este juego o el administrador tienen permiso para eliminarlo.');
      return;
    }

    if (!confirm(`¿Estás seguro de que deseas eliminar "${game.title}" de la ludoteca?`)) {
      return;
    }

    // Registrar en lista negra de eliminados para blindar contra resurrecciones
    try {
      const deleted = JSON.parse(localStorage.getItem('bg_deleted_games') || '[]');
      if (!deleted.includes(gameId)) deleted.push(gameId);
      if (game.title) {
        const cleanT = game.title.trim().toLowerCase();
        if (!deleted.includes(cleanT)) deleted.push(cleanT);
      }
      localStorage.setItem('bg_deleted_games', JSON.stringify(deleted));
    } catch(e) {}

    const updated = games.filter(g => g.id !== gameId);
    localStorage.setItem('bg_games', JSON.stringify(updated));

    this.closeModal('modal-game-detail');
    this.populateModalSelects();
    this.renderGames();
    this.renderSessions();

    // Eliminar inmediatamente en Google Sheets por ID y guardar
    const url = db.getGSheetUrl();
    if (url) {
      db.fetchJsonp(url, { action: 'delete_game', id: gameId }).catch(() => {});
      db.pushToGoogleSheets();
    }
  },

  handleFileUpload(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        // Compress & resize image to max 500x500 to keep it ultra lightweight
        const canvas = document.createElement('canvas');
        const maxDim = 500;
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > maxDim) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          }
        } else {
          if (height > maxDim) {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);

        // Convert to optimized JPEG data URL
        const optimizedDataUrl = canvas.toDataURL('image/jpeg', 0.82);

        document.getElementById('game-image').value = optimizedDataUrl;
        this.updateImagePreview(optimizedDataUrl);

        const fb = document.getElementById('magic-feedback');
        if (fb) {
          fb.innerHTML = `<i class="fa-solid fa-circle-check text-emerald-600"></i><span>¡Foto cargada y optimizada con éxito!</span>`;
          fb.classList.remove('hidden');
        }
        if (navigator.vibrate) navigator.vibrate(30);
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  },

  updateImagePreview(url) {
    const box = document.getElementById('game-image-preview-box');
    const img = document.getElementById('game-image-preview');
    if (box && img) {
      if (url && url.trim().length > 10) {
        img.src = url;
        box.classList.remove('hidden');
      } else {
        box.classList.add('hidden');
      }
    }
    const extImg = document.getElementById('game-extracted-img');
    if (extImg && url) {
      extImg.src = url;
    }
  },

  /* ======================================================== */
  /* REAL-TIME TYPEAHEAD AUTOCOMPLETE & WEB AUTO-FILL */
  /* ======================================================== */
  gameSearchDebounceTimer: null,
  _lastBggSearchResults: [],

  handleGameSearchInput(val) {
    const query = (val || '').trim();
    const box = document.getElementById('game-suggestions-box');
    const clearBtn = document.getElementById('btn-clear-query');

    if (clearBtn) {
      if (query.length > 0) clearBtn.classList.remove('hidden');
      else clearBtn.classList.add('hidden');
    }

    if (!query) {
      this.hideGameSuggestions();
      return;
    }

    const cleanStr = (s) => (s || '').toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
    const qClean = cleanStr(query);

    // 1. Instant local catalog matches (0ms response)
    let localMatches = POPULAR_GAMES_CATALOG.filter(g => {
      const matchPrefix = g.names.some(n => cleanStr(n).startsWith(qClean)) || cleanStr(g.title).startsWith(qClean);
      const matchIncludes = g.names.some(n => cleanStr(n).includes(qClean)) || cleanStr(g.title).includes(qClean);
      return matchPrefix || matchIncludes;
    });

    // Sort to prioritize games that start with the typed letter(s)
    localMatches.sort((a, b) => {
      const aStarts = a.names.some(n => cleanStr(n).startsWith(qClean)) || cleanStr(a.title).startsWith(qClean);
      const bStarts = b.names.some(n => cleanStr(n).startsWith(qClean)) || cleanStr(b.title).startsWith(qClean);
      if (aStarts && !bStarts) return -1;
      if (!aStarts && bStarts) return 1;
      return a.title.localeCompare(b.title);
    });

    localMatches = localMatches.slice(0, 8);

    // Render local matches immediately (0ms)
    this.renderGameSuggestions(localMatches, query, []);

    // 2. Debounced search to Web & BGG
    if (this.gameSearchDebounceTimer) clearTimeout(this.gameSearchDebounceTimer);

    if (qClean.length >= 2) {
      this.gameSearchDebounceTimer = setTimeout(async () => {
        try {
          // Consultar BGG a través del proxy en Apps Script si está disponible
          const bggResults = await this.fetchBggViaGSheet(query);
          if (bggResults && bggResults.length > 0) {
            this._lastBggSearchResults = bggResults;
            this.renderGameSuggestions(localMatches, query, bggResults.slice(0, 6));
            return;
          }

          // Búsqueda en Wikipedia REST API (CORS libre, ultrarrápida con portadas en JSON)
          const wikiUrl = `https://en.wikipedia.org/w/rest.php/v1/search/title?q=${encodeURIComponent(query)}&limit=6`;
          const res = await fetch(wikiUrl);
          const data = await res.json();
          const pages = data?.pages || [];

          const existingTitles = new Set(localMatches.map(m => cleanStr(m.title)));
          const webSuggestions = [];

          for (const p of pages) {
            const cleanTitle = (p.title || '').replace(/\s*\(board game\)/i, '').replace(/\s*\(game\)/i, '').trim();
            const desc = (p.description || '').toLowerCase();
            const titleLower = (p.title || '').toLowerCase();
            const isGame = titleLower.includes('game') || titleLower.includes('board') || desc.includes('board game') || desc.includes('game') || desc.includes('tabletop') || desc.includes('card game') || desc.includes('dice');

            if ((isGame || pages.length <= 2) && !existingTitles.has(cleanStr(cleanTitle))) {
              existingTitles.add(cleanStr(cleanTitle));
              const thumb = p.thumbnail?.url ? getSafeImageUrl(p.thumbnail.url) : '';
              webSuggestions.push({
                isWeb: true,
                title: cleanTitle,
                rawWikiTitle: p.title,
                thumbnail: thumb,
                snippet: p.description || 'Juego de mesa'
              });
            }
          }

          if (webSuggestions.length > 0) {
            this.renderGameSuggestions(localMatches, query, [], webSuggestions.slice(0, 6));
          }
        } catch (err) {
          console.warn('Autocomplete fetch failed:', err);
        }
      }, 300);
    }
  },

  renderGameSuggestions(localMatches, query, bggSuggestions = [], webSuggestions = []) {
    const box = document.getElementById('game-suggestions-box');
    if (!box) return;

    if (localMatches.length === 0 && bggSuggestions.length === 0 && webSuggestions.length === 0) {
      box.innerHTML = `
        <div class="p-3 text-center text-slate-400 text-xs flex items-center justify-center gap-2">
          <i class="fa-solid fa-magnifying-glass text-slate-300"></i>
          <span>Buscando en BoardGameGeek (BGG)...</span>
        </div>
      `;
      box.classList.remove('hidden');
      return;
    }

    let html = '';

    // Render BoardGameGeek results (Prioridad Principal: Catálogo Mundial Oficial)
    if (bggSuggestions && bggSuggestions.length > 0) {
      html += `
        <div class="px-3 py-1.5 bg-amber-50/90 text-[10px] font-black text-amber-900 uppercase tracking-wider flex items-center justify-between border-b border-amber-100">
          <span class="flex items-center gap-1.5"><i class="fa-solid fa-dice-d20 text-amber-600"></i> Catálogo BoardGameGeek (BGG)</span>
          <span class="text-[9px] font-bold text-amber-700 bg-amber-100 px-1.5 py-0.2 rounded">${bggSuggestions.length} encontrados</span>
        </div>
      `;
      bggSuggestions.forEach(b => {
        const escapedTitle = b.title.replace(/'/g, "\\'").replace(/"/g, '&quot;');
        const safeImg = getSafeImageUrl(b.thumbnail || b.image);
        html += `
          <div onclick="app.selectSuggestedBggGame('${escapedTitle}', '${b.id}')" class="p-2.5 hover:bg-amber-50/80 active:bg-amber-100 cursor-pointer flex items-center gap-3 transition-colors border-b border-slate-100">
            <img src="${safeImg || 'https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?auto=format&fit=crop&w=150&q=80'}" alt="${b.title}" loading="lazy" referrerpolicy="no-referrer" onerror="this.onerror=null; app.handleSuggestionImgError(this, '${escapedTitle}')" class="w-10 h-12 object-cover rounded-lg bg-slate-900 shrink-0 shadow-2xs">
            <div class="flex-1 min-w-0">
              <div class="font-extrabold text-xs text-slate-900 truncate flex items-center gap-1.5">
                <span class="truncate">${b.title}</span>
                <span class="text-[9px] font-black text-amber-700 bg-amber-100 px-1.5 py-0.2 rounded-full shrink-0">${b.year || 'BGG'}</span>
                ${b.rating ? `<span class="text-[9px] font-extrabold text-amber-600 shrink-0"><i class="fa-solid fa-star text-[8px] text-amber-500"></i> ${b.rating}</span>` : ''}
              </div>
              <div class="flex items-center gap-2 mt-0.5 text-[10px] text-slate-500">
                <span><i class="fa-solid fa-users text-[9px] text-brand-600"></i> ${b.minPlayers}-${b.maxPlayers} jug.</span>
                <span>•</span>
                <span><i class="fa-solid fa-stopwatch text-[9px] text-amber-600"></i> ~${b.durationMin}m</span>
              </div>
            </div>
            <div class="text-amber-600 text-xs px-1 font-black flex items-center gap-1 shrink-0">
              <i class="fa-solid fa-wand-magic-sparkles text-[10px]"></i>
              <span class="text-[10px]">Elegir</span>
            </div>
          </div>
        `;
      });
    }

    // Render local catalog matches
    if (localMatches && localMatches.length > 0) {
      if (bggSuggestions.length > 0) {
        html += `
          <div class="px-3 py-1 bg-slate-100 text-[10px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
            <i class="fa-solid fa-star text-amber-500"></i>
            <span>Juegos Sugeridos del Club</span>
          </div>
        `;
      }
      localMatches.forEach(g => {
        const escapedTitle = g.title.replace(/'/g, "\\'").replace(/"/g, '&quot;');
        const safeImg = getSafeImageUrl(g.image);
        html += `
          <div onclick="app.selectSuggestedCatalogGame('${escapedTitle}')" class="p-2.5 hover:bg-brand-50/80 active:bg-brand-100 cursor-pointer flex items-center gap-3 transition-colors">
            <img src="${safeImg}" alt="${g.title}" loading="lazy" referrerpolicy="no-referrer" onerror="this.onerror=null; app.handleSuggestionImgError(this, '${escapedTitle}')" class="w-10 h-12 object-cover rounded-lg bg-slate-900 shrink-0 shadow-2xs">
            <div class="flex-1 min-w-0">
              <div class="font-extrabold text-xs text-slate-900 truncate flex items-center gap-1.5">
                <span>${g.title}</span>
                <span class="text-[9px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.2 rounded-full border border-emerald-200 shrink-0">Oficial</span>
              </div>
              <div class="flex items-center gap-2 mt-0.5 text-[10px] text-slate-500">
                <span><i class="fa-solid fa-users text-[9px] text-brand-600"></i> ${g.minPlayers}-${g.maxPlayers} jug.</span>
                <span>•</span>
                <span><i class="fa-solid fa-stopwatch text-[9px] text-amber-600"></i> ~${g.durationMin}m</span>
              </div>
            </div>
            <div class="text-brand-600 text-xs px-1 font-bold flex items-center gap-1 shrink-0">
              <i class="fa-solid fa-wand-magic-sparkles text-[10px]"></i>
              <span class="text-[10px]">Elegir</span>
            </div>
          </div>
        `;
      });
    }

    // Render web suggestions
    if (webSuggestions && webSuggestions.length > 0) {
      html += `
        <div class="px-3 py-1 bg-slate-100/90 text-[10px] font-bold text-slate-500 uppercase tracking-wider flex items-center justify-between border-b border-slate-200">
          <span class="flex items-center gap-1"><i class="fa-solid fa-globe text-brand-600"></i> Catálogo Global de Juegos</span>
          <span class="text-[9px] font-bold text-brand-700 bg-brand-50 px-1.5 py-0.2 rounded">${webSuggestions.length} encontrados</span>
        </div>
      `;
      webSuggestions.forEach(w => {
        const escapedTitle = w.title.replace(/'/g, "\\'").replace(/"/g, '&quot;');
        const escapedRawTitle = (w.rawWikiTitle || w.title).replace(/'/g, "\\'").replace(/"/g, '&quot;');
        const safeImg = w.thumbnail ? getSafeImageUrl(w.thumbnail) : '';
        html += `
          <div onclick="app.selectSuggestedWebGame('${escapedTitle}', '${escapedRawTitle}')" class="p-2.5 hover:bg-brand-50/80 active:bg-brand-100 cursor-pointer flex items-center gap-3 transition-colors border-b border-slate-100 last:border-0">
            ${safeImg ? `
              <img src="${safeImg}" alt="${w.title}" loading="lazy" referrerpolicy="no-referrer" onerror="this.onerror=null; app.handleSuggestionImgError(this, '${escapedTitle}')" class="w-10 h-12 object-cover rounded-lg bg-slate-900 shrink-0 shadow-2xs">
            ` : `
              <div class="w-10 h-12 rounded-lg bg-brand-50 border border-brand-200 text-brand-600 flex items-center justify-center shrink-0 text-sm shadow-2xs">
                <i class="fa-solid fa-dice-d20"></i>
              </div>
            `}
            <div class="flex-1 min-w-0">
              <div class="font-extrabold text-xs text-slate-900 truncate">${w.title}</div>
              <p class="text-[10px] text-slate-500 truncate mt-0.5">${w.snippet || 'Juego de mesa'}</p>
            </div>
            <div class="text-brand-600 text-xs px-1 font-black flex items-center gap-1 shrink-0">
              <i class="fa-solid fa-wand-magic-sparkles text-[10px]"></i>
              <span class="text-[10px]">Elegir</span>
            </div>
          </div>
        `;
      });
    }

    box.innerHTML = html;
    box.classList.remove('hidden');
  },

  selectSuggestedBggGame(title, id) {
    const bgg = (this._lastBggSearchResults || []).find(x => x.id === id || x.title === title);
    if (!bgg) {
      this.searchAndAutofillGame(title);
      return;
    }

    const queryInput = document.getElementById('game-magic-query');
    if (queryInput) queryInput.value = bgg.title;

    const safeImg = getSafeImageUrl(bgg.image || bgg.thumbnail);

    document.getElementById('game-title').value = bgg.title;
    document.getElementById('game-min').value = bgg.minPlayers;
    document.getElementById('game-max').value = bgg.maxPlayers;
    document.getElementById('game-duration').value = bgg.durationMin;
    document.getElementById('game-image').value = safeImg;
    document.getElementById('game-desc').value = bgg.description;

    this.showExtractedCard({
      title: bgg.title,
      minPlayers: bgg.minPlayers,
      maxPlayers: bgg.maxPlayers,
      durationMin: bgg.durationMin,
      image: safeImg,
      description: bgg.description
    });

    const clearBtn = document.getElementById('btn-clear-query');
    if (clearBtn) clearBtn.classList.remove('hidden');

    const fb = document.getElementById('magic-feedback');
    if (fb) {
      fb.innerHTML = `<i class="fa-solid fa-circle-check text-amber-600"></i><span>Obtenido de BoardGameGeek (BGG) ${bgg.year ? `(${bgg.year})` : ''}</span>`;
      fb.classList.remove('hidden');
    }

    this.hideGameSuggestions();
    if (navigator.vibrate) navigator.vibrate(30);
  },

  selectSuggestedCatalogGame(title) {
    const cleanStr = (s) => (s || '').toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
    const tClean = cleanStr(title);
    const game = POPULAR_GAMES_CATALOG.find(g => cleanStr(g.title) === tClean || g.names.some(n => cleanStr(n) === tClean));

    if (!game) return;

    const queryInput = document.getElementById('game-magic-query');
    if (queryInput) queryInput.value = game.title;

    const safeImg = getSafeImageUrl(game.image);

    document.getElementById('game-title').value = game.title;
    document.getElementById('game-min').value = game.minPlayers;
    document.getElementById('game-max').value = game.maxPlayers;
    document.getElementById('game-duration').value = game.durationMin;
    document.getElementById('game-image').value = safeImg;
    document.getElementById('game-desc').value = game.description;

    this.showExtractedCard({
      title: game.title,
      minPlayers: game.minPlayers,
      maxPlayers: game.maxPlayers,
      durationMin: game.durationMin,
      image: safeImg,
      description: game.description
    });

    // Auto-verify and upgrade image ONLY if image is missing or broken placeholder
    if (!safeImg || safeImg.includes('unsplash')) {
      this.fetchWikiCover(game.title).then(wikiCover => {
        if (wikiCover) {
          document.getElementById('game-image').value = wikiCover;
          const imgEl = document.getElementById('game-extracted-img');
          if (imgEl) {
            imgEl.src = wikiCover;
            imgEl.style.display = '';
          }
        }
      });
    }

    const clearBtn = document.getElementById('btn-clear-query');
    if (clearBtn) clearBtn.classList.remove('hidden');

    this.hideGameSuggestions();
    if (navigator.vibrate) navigator.vibrate(30);
  },

  selectSuggestedWebGame(title, rawWikiTitle = null) {
    const queryInput = document.getElementById('game-magic-query');
    if (queryInput) queryInput.value = title;
    this.hideGameSuggestions();
    this.searchAndAutofillGame(title, rawWikiTitle);
  },

  hideGameSuggestions() {
    const box = document.getElementById('game-suggestions-box');
    if (box) box.classList.add('hidden');
  },

  clearGameSearchInput() {
    const queryInput = document.getElementById('game-magic-query');
    if (queryInput) {
      queryInput.value = '';
      queryInput.focus();
    }
    this.hideGameSuggestions();
    const clearBtn = document.getElementById('btn-clear-query');
    if (clearBtn) clearBtn.classList.add('hidden');
  },

  async searchAndAutofillGame(specificQuery = null, targetWikiTitle = null) {
    this.hideGameSuggestions();
    const queryInput = document.getElementById('game-magic-query');
    const titleInput = document.getElementById('game-title');
    let rawQuery = (specificQuery || queryInput?.value || titleInput?.value || '').trim();

    // Auto-detect BoardGameGeek URLs (e.g. https://boardgamegeek.com/boardgame/174430/gloomhaven)
    const isDirectBgg = rawQuery.includes('boardgamegeek.com/boardgame/') || /^\d+$/.test(rawQuery) || /^bgg:\d+$/i.test(rawQuery);
    if (rawQuery.includes('boardgamegeek.com/boardgame/')) {
      const bggIdMatch = rawQuery.match(/boardgame\/(\d+)/i);
      const bggSlugMatch = rawQuery.match(/boardgame\/\d+\/([a-z0-9\-]+)/i);
      if (bggSlugMatch && bggSlugMatch[1] && queryInput) {
        queryInput.value = bggSlugMatch[1].replace(/-/g, ' ').trim();
      }
    }

    if (queryInput && specificQuery) {
      queryInput.value = specificQuery;
    }

    if (!rawQuery) {
      alert('Por favor escribe el nombre de un juego para buscarlo.');
      if (queryInput) queryInput.focus();
      return;
    }

    const btn = document.getElementById('btn-magic-search');
    const originalBtnHtml = btn.innerHTML;
    btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i><span>...</span>`;
    btn.disabled = true;

    const feedback = document.getElementById('magic-feedback');
    if (feedback) feedback.classList.add('hidden');

    // Clean text helper (strip accents and lower)
    const cleanStr = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
    const qClean = cleanStr(rawQuery);

    try {
      // Si es un enlace o ID directo de BGG, consultar BGG prioritariamente
      if (!isDirectBgg) {
        // 1. Check in curated popular games catalog (instant & high accuracy)
        const foundInCatalog = POPULAR_GAMES_CATALOG.find(g => 
          g.names.some(n => cleanStr(n) === qClean || qClean.includes(cleanStr(n)) || cleanStr(n).includes(qClean))
        );

        if (foundInCatalog) {
          const catImage = getSafeImageUrl(foundInCatalog.image);
          const catSummary = foundInCatalog.description ? foundInCatalog.description.split('.')[0] + '.' : '';
          document.getElementById('game-title').value = foundInCatalog.title;
          const summaryEl = document.getElementById('game-summary');
          if (summaryEl) summaryEl.value = catSummary;
          document.getElementById('game-min').value = foundInCatalog.minPlayers;
          document.getElementById('game-max').value = foundInCatalog.maxPlayers;
          document.getElementById('game-duration').value = foundInCatalog.durationMin;
          document.getElementById('game-image').value = catImage;
          document.getElementById('game-desc').value = foundInCatalog.description;
          
          this.showExtractedCard({
            title: foundInCatalog.title,
            summary: catSummary,
            minPlayers: foundInCatalog.minPlayers,
            maxPlayers: foundInCatalog.maxPlayers,
            durationMin: foundInCatalog.durationMin,
            image: catImage,
            description: foundInCatalog.description
          });

          // Upgrade with verified official Wikipedia cover ONLY if image is missing or placeholder
          if (!catImage || catImage.includes('unsplash')) {
            this.fetchWikiCover(foundInCatalog.title).then(wikiCover => {
              if (wikiCover) {
                document.getElementById('game-image').value = wikiCover;
                const imgEl = document.getElementById('game-extracted-img');
                if (imgEl) {
                  imgEl.src = wikiCover;
                  imgEl.style.display = '';
                }
              }
            });
          }

          if (navigator.vibrate) navigator.vibrate(30);
          return;
        }
      }

      // 2. Query Official BoardGameGeek (BGG) Database via Apps Script Proxy or Fallback
      let bggData = null;
      try {
        bggData = await this.fetchBggData(rawQuery);
      } catch (bggErr) {
        console.warn('BGG query error:', bggErr);
      }

      if (bggData && bggData.title) {
        const finalTitle = bggData.title;
        const finalMin = bggData.minPlayers || 2;
        const finalMax = bggData.maxPlayers || 4;
        const finalDuration = bggData.durationMin || 60;
        let finalCover = bggData.image || '';
        let finalDesc = bggData.description || '';
        const finalSummary = bggData.summary || (finalDesc ? finalDesc.split('.')[0] + '.' : '');

        if (!finalDesc || finalDesc.length < 40) {
          finalDesc = `${finalTitle} es un aclamado juego de mesa de estrategia para ${finalMin} a ${finalMax} jugadores con una duración aproximada de ${finalDuration} minutos.`;
        }

        document.getElementById('game-title').value = finalTitle;
        const summaryEl = document.getElementById('game-summary');
        if (summaryEl) summaryEl.value = finalSummary;
        document.getElementById('game-min').value = finalMin;
        document.getElementById('game-max').value = finalMax;
        document.getElementById('game-duration').value = finalDuration;
        document.getElementById('game-image').value = finalCover;
        document.getElementById('game-desc').value = finalDesc;

        this.showExtractedCard({
          title: finalTitle,
          summary: finalSummary,
          minPlayers: finalMin,
          maxPlayers: finalMax,
          durationMin: finalDuration,
          image: finalCover,
          description: finalDesc
        });

        if (feedback) {
          feedback.innerHTML = `<i class="fa-solid fa-circle-check text-amber-600"></i><span>¡Ficha oficial obtenida de BoardGameGeek (BGG)!</span>`;
          feedback.classList.remove('hidden');
        }

        if (navigator.vibrate) navigator.vibrate(30);
        return;
      }

      // 3. Search Wikipedia for Official Box Art & Infobox Data (players, time)
      let boxArtUrl = '';
      let extractedMin = 2;
      let extractedMax = 4;
      let extractedDuration = 60;
      let englishTitle = targetWikiTitle || '';

      const isCloseMatch = (candidate, query) => {
        if (!candidate || !query) return false;
        const c = cleanStr(candidate).replace(/\(.*?\)/g, '').trim();
        const q = cleanStr(query).replace(/\(.*?\)/g, '').trim();
        return c === q || c.startsWith(q) || q.startsWith(c) || c.includes(' ' + q) || c.includes(q + ' ');
      };

      try {
        if (!englishTitle) {
          const enSearchRes = await fetch(
            `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(rawQuery + ' board game')}&srlimit=8&utf8=&format=json&origin=*`
          );
          const enSearchData = await enSearchRes.json();
          const searchItems = enSearchData?.query?.search || [];

          // Find candidate that matches board game
          let candidate = searchItems.find(it => {
            const t = (it.title || '').toLowerCase();
            const s = (it.snippet || '').toLowerCase();
            return isCloseMatch(it.title, rawQuery) && (t.includes('board game') || t.includes('game') || s.includes('board game') || s.includes('card game') || s.includes('tabletop'));
          });
          if (!candidate) {
            candidate = searchItems.find(it => isCloseMatch(it.title, rawQuery)) || searchItems[0];
          }
          if (candidate) englishTitle = candidate.title;
        }

        if (englishTitle) {
          // Get Official Box Cover directly without broken thumbnail scaling
          const enSummaryRes = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(englishTitle)}`);
          if (enSummaryRes.ok) {
            const enSummary = await enSummaryRes.json();
            if (enSummary.originalimage?.source || enSummary.thumbnail?.source) {
              boxArtUrl = getSafeImageUrl(enSummary.originalimage?.source || enSummary.thumbnail?.source);
            }
          }

          // Parse Infobox wikitext for real min/max players & playing time
          const infoRes = await fetch(
            `https://en.wikipedia.org/w/api.php?action=query&prop=revisions&rvprop=content&rvsection=0&titles=${encodeURIComponent(englishTitle)}&format=json&origin=*`
          );
          const infoData = await infoRes.json();
          const pages = infoData?.query?.pages || {};
          const pageId = Object.keys(pages)[0];
          const wikitext = pages[pageId]?.revisions?.[0]?.['*'] || '';

          // Match players (e.g. "players = 1–5" or "players = 2 to 6")
          const playerMatch = wikitext.match(/players\s*=\s*([^\n|]+)/i);
          if (playerMatch) {
            const nums = playerMatch[1].match(/\d+/g);
            if (nums && nums.length > 0) {
              extractedMin = parseInt(nums[0]);
              extractedMax = nums.length > 1 ? parseInt(nums[1]) : extractedMin;
            }
          }

          // Match playing time (e.g. "play = 60–120 min" or "playing_time = 45 min")
          const timeMatch = wikitext.match(/play(?:ing)?_time\s*=\s*([^\n|]+)/i) || wikitext.match(/duration\s*=\s*([^\n|]+)/i);
          if (timeMatch) {
            const nums = timeMatch[1].match(/\d+/g);
            if (nums && nums.length > 0) {
              extractedDuration = parseInt(nums[nums.length - 1]);
            }
          }
        }
      } catch (e) {
        console.warn('EN Wiki box art lookup:', e);
      }

      // 4. Search Spanish Wikipedia for Spanish review/synopsis
      let spanishReview = '';
      try {
        const esSearchRes = await fetch(
          `https://es.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(rawQuery + ' juego de mesa')}&srlimit=5&utf8=&format=json&origin=*`
        );
        const esSearchData = await esSearchRes.json();
        const searchItems = esSearchData?.query?.search || [];
        const esCandidate = searchItems.find(it => isCloseMatch(it.title, rawQuery)) || searchItems[0];
        if (esCandidate) {
          const esSummaryRes = await fetch(`https://es.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(esCandidate.title)}`);
          if (esSummaryRes.ok) {
            const esSummary = await esSummaryRes.json();
            if (esSummary.extract) {
              spanishReview = esSummary.extract;
            }
            if (!boxArtUrl && (esSummary.originalimage?.source || esSummary.thumbnail?.source)) {
              boxArtUrl = getSafeImageUrl(esSummary.originalimage?.source || esSummary.thumbnail?.source);
            }
          }
        }
      } catch (e) {
        console.warn('ES Wiki review lookup:', e);
      }

      // Fallback description if Spanish review wasn't found
      if (!spanishReview) {
        spanishReview = `${rawQuery} es un reconocido juego de mesa de estrategia y entretenimiento para ${extractedMin} a ${extractedMax} jugadores con una duración aproximada de ${extractedDuration} minutos.`;
      }

      const finalCover = boxArtUrl;
      const finalTitle = rawQuery;
      const finalSummary = spanishReview ? spanishReview.split('.')[0] + '.' : '';

      // Populate ALL inputs automatically so user doesn't have to fill anything
      document.getElementById('game-title').value = finalTitle;
      const summaryEl = document.getElementById('game-summary');
      if (summaryEl) summaryEl.value = finalSummary;
      document.getElementById('game-min').value = extractedMin;
      document.getElementById('game-max').value = extractedMax;
      document.getElementById('game-duration').value = extractedDuration;
      document.getElementById('game-image').value = finalCover;
      document.getElementById('game-desc').value = spanishReview;

      // Show the Live Extracted Card with all the info ready
      this.showExtractedCard({
        title: finalTitle,
        summary: finalSummary,
        minPlayers: extractedMin,
        maxPlayers: extractedMax,
        durationMin: extractedDuration,
        image: finalCover,
        description: spanishReview
      });

      if (navigator.vibrate) navigator.vibrate(30);

    } catch (err) {
      console.warn('Error fetching game info:', err);
      const titleEl = document.getElementById('game-title');
      if (titleEl) titleEl.value = rawQuery;
    } finally {
      if (btn) {
        btn.innerHTML = originalBtnHtml;
        btn.disabled = false;
      }
    }
  },

  closeModal(modalId) {
    document.getElementById(modalId).classList.add('hidden');
  },

  /* SESSIONS / FECHAS */
  getSessionAttendeeStats(session) {
    const games = db.getGames();
    const friends = db.getFriends() || [];
    let game = games.find(g => g.id === session?.gameId) || {
      title: 'Juego de mesa',
      minPlayers: 2,
      maxPlayers: 4,
      durationMin: 60,
      image: 'https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?auto=format&fit=crop&w=600&q=80'
    };

    let maxPlayers = parseInt(game?.maxPlayers) || 4;
    if (game?.title && /brass/i.test(game.title) && maxPlayers < 4) {
      maxPlayers = 4;
    }

    const rawAttendees = Array.isArray(session?.attendees) ? session.attendees : [];

    // Filtrar ÚNICAMENTE asistentes registrados en el club y deduplicar por friendId
    const confirmed = [];
    const maybe = [];
    const attendees = [];
    const seen = new Set();

    rawAttendees.forEach(a => {
      if (!a || !a.friendId) return;
      if (!friends.some(fr => fr.id === a.friendId)) return; // descarta fantasmas o demo data
      if (seen.has(a.friendId)) return; // descarta duplicados
      seen.add(a.friendId);

      attendees.push(a);
      if (a.status === 'yes') {
        confirmed.push(a);
      } else if (a.status === 'maybe') {
        maybe.push(a);
      }
    });

    const spotsLeft = Math.max(0, maxPlayers - confirmed.length);
    const isFull = spotsLeft <= 0;

    return {
      game,
      maxPlayers,
      attendees,
      confirmed,
      maybe,
      spotsLeft,
      isFull
    };
  },

  renderSessions() {
    const sessions = db.getSessions();
    const games = db.getGames();
    const friends = db.getFriends();
    const container = document.getElementById('sessions-container');

    if (sessions.length === 0) {
      container.innerHTML = `
        <div class="text-center py-12 px-4 bg-white rounded-2xl border border-dashed border-slate-300">
          <i class="fa-solid fa-dice-d6 text-4xl text-slate-300 mb-2"></i>
          <h3 class="font-bold text-sm text-slate-700">Sin partidas programadas</h3>
          <p class="text-xs text-slate-400 mt-1 max-w-xs mx-auto">Organiza la próxima fecha con tus amigos para jugar.</p>
          <button onclick="app.openModal('modal-session')" class="mt-4 px-4 py-2.5 bg-brand-600 text-white rounded-xl text-xs font-bold shadow-sm">
            Organizar Partida
          </button>
        </div>
      `;
      return;
    }

    container.innerHTML = sessions.map(session => {
      const stats = this.getSessionAttendeeStats(session);
      const game = stats.game;
      const attendees = stats.attendees;
      const confirmed = stats.confirmed;
      const maybe = stats.maybe;
      const spotsLeft = stats.spotsLeft;
      const isFull = stats.isFull;
      const myRsvp = attendees.find(a => a.friendId === this.currentUserId)?.status || 'none';

      const todayStr = new Date().toISOString().split('T')[0];
      const sessionDateStr = (session.date || '').split('T')[0];
      const isPastDate = sessionDateStr < todayStr;

      // Date & time formatted safely for phone
      const dateParts = sessionDateStr.split('-');
      const dateObj = dateParts.length === 3 ? new Date(dateParts[0], dateParts[1] - 1, dateParts[2]) : new Date();
      const dateText = !isNaN(dateObj.getTime()) 
        ? dateObj.toLocaleDateString('es-ES', { weekday: 'short', day: 'numeric', month: 'short' })
        : sessionDateStr;

      let cleanTime = session.time || '19:30';
      if (cleanTime.includes('T')) {
        cleanTime = (cleanTime.split('T')[1] || '').substring(0, 5) || '19:30';
      }

      // Check if session has started or past based on exact date & time
      const sessionDateTime = new Date(`${sessionDateStr}T${cleanTime}:00`);
      const now = new Date();
      const isStartedOrPast = !isNaN(sessionDateTime.getTime()) ? (now >= sessionDateTime) : isPastDate;
      const winnerFriend = session.winnerId ? friends.find(f => f.id === session.winnerId) : null;
      const secondFriend = session.secondPlaceId ? friends.find(f => f.id === session.secondPlaceId) : null;
      const thirdFriend = session.thirdPlaceId ? friends.find(f => f.id === session.thirdPlaceId) : null;
      const creatorId = session.creatorId || (session.attendees && session.attendees[0] ? session.attendees[0].friendId : null);
      const creatorFriend = friends.find(f => f.id === creatorId);
      const canManage = this.canManageSession(session);
      const weight = this.getSessionWeight(session, game);
      const weightPts = this.getWeightPoints(weight);
      const isCoop = weight === 'coop';
      const isCoopWin = isCoop && session.coopOutcome !== 'loss';
      const hasResults = Boolean(session.winnerId || (isCoop && session.coopOutcome));
      const isConcluded = Boolean(hasResults || isStartedOrPast);

      return `
        <div class="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden flex flex-col ${isPastDate ? 'opacity-90' : ''}">
          
          <!-- Card Header Image & Badges -->
          <div class="relative h-36 bg-slate-900 overflow-hidden">
            ${this.getGameCoverHtml(game, 'session')}
            <div class="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/30 to-transparent pointer-events-none"></div>

            <!-- Top tags -->
            <div class="absolute top-2.5 left-2.5 right-2.5 flex justify-between items-center">
              <span class="bg-black/60 backdrop-blur-md text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 shrink-0">
                <i class="fa-solid fa-clock text-amber-300"></i> ~${game.durationMin} min
              </span>

              ${hasResults
                ? isCoop 
                  ? `<span class="bg-emerald-600 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full shadow-sm flex items-center gap-1 border border-emerald-300/40">${isCoopWin ? '🏆 Victoria (+8 pts)' : '💀 Derrota (+2 pts)'}</span>`
                  : `<span class="bg-gradient-to-r from-amber-500 to-yellow-600 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full shadow-sm flex items-center gap-1.5 border border-amber-300/50">
                      <i class="fa-solid fa-crown text-[9px] text-amber-200"></i>
                      <span>1º: ${(winnerFriend ? winnerFriend.name.split(' ')[0] : 'Ganador')}</span>
                      <span class="bg-black/25 px-1.5 py-0.2 rounded-full text-[9px] font-black">
                        ${session.firstPlaceScore ? `${session.firstPlaceScore} pts • ` : ''}+${weightPts.first} liga
                      </span>
                    </span>`
                : isStartedOrPast
                  ? `<span class="bg-indigo-600 text-white text-[10px] font-extrabold px-2.5 py-0.5 rounded-full shadow-sm flex items-center gap-1 animate-pulse"><i class="fa-solid fa-trophy text-[9px] text-amber-300"></i> Partida Concluida</span>`
                  : isFull 
                    ? `<span class="bg-rose-500 text-white text-[10px] font-extrabold px-2.5 py-0.5 rounded-full shadow-sm flex items-center gap-1"><i class="fa-solid fa-lock text-[9px]"></i> Mesa Llena</span>`
                    : `<span class="bg-emerald-500 text-white text-[10px] font-extrabold px-2.5 py-0.5 rounded-full shadow-sm flex items-center gap-1"><i class="fa-solid fa-chair text-[9px]"></i> ${spotsLeft} cupo${spotsLeft > 1 ? 's' : ''} libre${spotsLeft > 1 ? 's' : ''}</span>`
              }
            </div>

            <!-- Bottom title over image -->
            <div class="absolute bottom-2.5 left-3.5 right-3.5 text-white">
              <div class="text-[11px] font-bold text-brand-300 uppercase tracking-wide">${dateText} • ${cleanTime} hrs ${isStartedOrPast ? '(Concluida)' : ''}</div>
              <h3 class="text-lg font-black leading-tight drop-shadow-sm">${game.title}</h3>
            </div>
          </div>

          <!-- Session Details -->
          <div class="p-3.5 space-y-3">
            <div class="flex items-center justify-between gap-2 text-xs text-slate-600">
              <div class="flex items-center gap-1.5 min-w-0">
                <i class="fa-solid fa-location-dot text-rose-500 text-xs shrink-0"></i>
                <span class="font-medium truncate">${session.location}</span>
              </div>
              ${creatorFriend ? `
                <span class="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full shrink-0 flex items-center gap-1">
                  <i class="fa-solid fa-user-tie text-[9px] text-brand-600"></i> Organiza: ${creatorFriend.name.split(' ')[0]}
                </span>
              ` : ''}
            </div>

            ${session.notes ? `
              <p class="text-[11px] bg-slate-50 text-slate-600 p-2 rounded-xl border border-slate-100 italic">
                "${session.notes}"
              </p>
            ` : ''}

            <!-- Certified Draw Banner or Draw Button -->
            ${session.drawData ? (() => {
              let drawInfo = null;
              try { drawInfo = typeof session.drawData === 'string' ? JSON.parse(session.drawData) : session.drawData; } catch(e){}
              if (!drawInfo) return '';
              return `
                <div class="p-3 rounded-2xl bg-gradient-to-r from-indigo-50 via-purple-50 to-brand-50 border border-indigo-200 shadow-2xs flex items-center justify-between gap-2">
                  <div class="flex items-center gap-2.5 min-w-0">
                    <div class="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-brand-700 text-white flex items-center justify-center text-sm shadow-xs shrink-0">
                      <i class="fa-solid fa-certificate text-amber-300"></i>
                    </div>
                    <div class="min-w-0">
                      <div class="flex items-center gap-1.5">
                        <span class="text-[9px] font-black uppercase text-indigo-700 tracking-wider">🎲 Sorteo Oficial</span>
                        <span class="text-[8px] font-mono font-bold bg-indigo-100 text-indigo-800 px-1 py-0.2 rounded">${drawInfo.drawCode || 'CERT'}</span>
                      </div>
                      <div class="text-xs font-black text-slate-900 truncate">${drawInfo.gameTitle || game.title}</div>
                      <p class="text-[10px] text-slate-500 truncate mt-0.5"><i class="fa-solid fa-user-check text-[9px] text-brand-600"></i> Por: <strong>${drawInfo.drawnByName || 'Organizador'}</strong></p>
                    </div>
                  </div>
                  <div class="flex items-center gap-1 shrink-0">
                    <button onclick="app.shareSessionDrawToWhatsapp('${session.id}')" title="Compartir certificado en WhatsApp" class="px-2.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-bold text-[11px] rounded-xl shadow-xs flex items-center gap-1 transition-colors">
                      <i class="fa-brands fa-whatsapp text-xs"></i>
                      <span>Certificado</span>
                    </button>
                    <button onclick="app.openSessionDrawModal('${session.id}')" title="Ver detalles del sorteo" class="w-7 h-7 rounded-lg bg-indigo-100 hover:bg-indigo-200 text-indigo-800 flex items-center justify-center text-xs transition-colors">
                      <i class="fa-solid fa-eye text-[10px]"></i>
                    </button>
                  </div>
                </div>
              `;
            })() : (!session.winnerId && !isStartedOrPast) ? `
              <div class="flex items-center justify-between p-2.5 bg-slate-50 border border-slate-200/80 rounded-xl">
                <div class="flex items-center gap-2 min-w-0">
                  <i class="fa-solid fa-dice-d20 text-brand-600 text-sm shrink-0"></i>
                  <span class="text-[11px] font-bold text-slate-700 truncate">¿Aún no deciden el juego?</span>
                </div>
                <button onclick="app.openSessionDrawModal('${session.id}')" class="px-2.5 py-1 bg-brand-600 active:bg-brand-700 text-white text-[10px] font-black rounded-lg shadow-2xs flex items-center gap-1 shrink-0 transition-all active:scale-95">
                  <i class="fa-solid fa-lock text-[9px]"></i>
                  <span>Sorteo a Distancia</span>
                </button>
              </div>
            ` : ''}

            <!-- Winner Showcase Banner (if winner or coop outcome recorded) -->
            ${hasResults ? `
              <div class="p-3 rounded-2xl bg-gradient-to-r from-amber-50 via-yellow-50 to-amber-50 border border-amber-200 shadow-2xs space-y-2">
                <div class="flex items-center justify-between gap-2">
                  <div class="flex items-center gap-2">
                    <span class="text-xs">🏆</span>
                    <span class="text-[10px] font-black uppercase text-amber-800 tracking-wider">
                      ${isCoop ? '🤝 Misión Cooperativa' : '👑 Podio Oficial de la Partida'}
                    </span>
                    <span class="text-[9px] font-black px-2 py-0.5 rounded-full bg-white text-slate-700 border border-amber-200 shrink-0">
                      ${weight === 'heavy' ? '🐘 Pesado' : weight === 'light' ? '🐰 Ligero' : weight === 'coop' ? '🤝 Coop' : '🦊 Mediano'}
                    </span>
                  </div>
                  <div class="flex items-center gap-1 shrink-0">
                    <button onclick="app.shareWinnerToWhatsapp('${session.id}')" title="Celebrar victoria en WhatsApp" class="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-bold text-[10.5px] rounded-xl shadow-xs flex items-center gap-1 transition-colors">
                      <i class="fa-brands fa-whatsapp text-xs"></i>
                      <span>Celebrar</span>
                    </button>
                    ${canManage ? `
                    <button onclick="app.openSessionResultsModal('${session.id}')" title="Modificar resultados" class="w-7 h-7 rounded-lg bg-amber-100 hover:bg-amber-200 active:bg-amber-300 text-amber-800 flex items-center justify-center text-xs transition-colors">
                      <i class="fa-solid fa-pen-to-square text-[10px]"></i>
                    </button>
                    ` : ''}
                  </div>
                </div>

                ${isCoop ? `
                  <div class="flex items-center gap-2 text-xs font-bold ${isCoopWin ? 'text-emerald-900' : 'text-slate-700'}">
                    <span>${isCoopWin ? '🏆 ¡El equipo venció al juego!' : '💀 ¡El juego venció al equipo!'}</span>
                    ${session.coopScore ? `<span class="text-xs font-black text-slate-800 bg-white px-2 py-0.5 rounded-lg border border-slate-200">(${session.coopScore})</span>` : ''}
                    <span class="text-[10px] font-black text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full">${isCoopWin ? '+8 pts c/u' : '+2 pts c/u'}</span>
                  </div>
                ` : `
                  <div class="grid grid-cols-1 sm:grid-cols-3 gap-1.5 pt-0.5">
                    <div class="flex items-center gap-1.5 p-1.5 bg-white/90 rounded-xl border border-amber-300 shadow-2xs text-xs">
                      <span class="text-sm">🥇</span>
                      <div class="min-w-0 flex-1 truncate">
                        <span class="font-black text-slate-900">${winnerFriend ? winnerFriend.name.split(' ')[0] : 'Ganador'}</span>
                        ${session.firstPlaceScore ? `<span class="text-[10px] font-bold text-amber-900 ml-0.5 bg-amber-50 border border-amber-200 px-1 py-0.2 rounded">${session.firstPlaceScore} pts</span>` : ''}
                        <span class="text-[9.5px] font-black text-amber-700 ml-1">+${weightPts.first} liga</span>
                      </div>
                    </div>
                    ${secondFriend ? `
                    <div class="flex items-center gap-1.5 p-1.5 bg-white/80 rounded-xl border border-slate-200 shadow-2xs text-xs">
                      <span class="text-sm">🥈</span>
                      <div class="min-w-0 flex-1 truncate">
                        <span class="font-extrabold text-slate-800">${secondFriend.name.split(' ')[0]}</span>
                        ${session.secondPlaceScore ? `<span class="text-[10px] font-bold text-slate-700 ml-0.5 bg-slate-100 border border-slate-200 px-1 py-0.2 rounded">${session.secondPlaceScore} pts</span>` : ''}
                        <span class="text-[9.5px] font-bold text-slate-600 ml-1">+${weightPts.second} liga</span>
                      </div>
                    </div>
                    ` : ''}
                    ${thirdFriend ? `
                    <div class="flex items-center gap-1.5 p-1.5 bg-white/80 rounded-xl border border-amber-200/80 shadow-2xs text-xs">
                      <span class="text-sm">🥉</span>
                      <div class="min-w-0 flex-1 truncate">
                        <span class="font-extrabold text-slate-800">${thirdFriend.name.split(' ')[0]}</span>
                        ${session.thirdPlaceScore ? `<span class="text-[10px] font-bold text-amber-900 ml-0.5 bg-amber-50 border border-amber-200 px-1 py-0.2 rounded">${session.thirdPlaceScore} pts</span>` : ''}
                        <span class="text-[9.5px] font-bold text-amber-800 ml-1">+${weightPts.third} liga</span>
                      </div>
                    </div>
                    ` : ''}
                  </div>
                  ${(() => {
                    const otherNames = confirmed
                      .filter(a => a.friendId !== session.winnerId && a.friendId !== session.secondPlaceId && a.friendId !== session.thirdPlaceId)
                      .map(a => friends.find(f => f.id === a.friendId)?.name?.split(' ')[0])
                      .filter(Boolean)
                      .join(', ');
                    const partPts = weightPts.part;
                    return otherNames ? `
                      <div class="text-[9.5px] text-slate-500 font-medium pt-1 border-t border-amber-100 flex items-center gap-1">
                        <i class="fa-solid fa-users text-[8.5px] text-amber-600"></i>
                        <span>Participación (+${partPts} pts): <strong class="text-slate-800">${otherNames}</strong></span>
                      </div>
                    ` : '';
                  })()}
                `}

                <!-- Reseña / Crónica de la Partida -->
                <div class="p-3 rounded-xl bg-amber-50/90 border border-amber-200/90 text-amber-950 text-xs space-y-1 mt-2">
                  <div class="flex items-center justify-between font-black text-amber-900 text-[11px]">
                    <span class="flex items-center gap-1.5">
                      <i class="fa-solid fa-feather-pointed text-amber-600 text-xs"></i>
                      <span>Reseña de la Partida</span>
                    </span>
                    ${canManage ? `
                    <button onclick="app.openSessionResultsModal('${session.id}')" class="text-[10px] font-bold text-amber-800 hover:text-amber-950 flex items-center gap-1 bg-amber-100 hover:bg-amber-200 px-2 py-0.5 rounded-lg transition-colors">
                      <i class="fa-solid fa-pen text-[9px]"></i>
                      <span>${session.resultNotes ? 'Editar reseña' : 'Agregar reseña'}</span>
                    </button>
                    ` : ''}
                  </div>
                  <p class="text-[11px] text-slate-700 italic leading-relaxed pt-0.5">
                    ${session.resultNotes ? `"${session.resultNotes}"` : `<span class="text-slate-400 not-italic">${canManage ? 'Aún no se ha registrado una reseña para esta partida. Toca "Agregar reseña" para contar cómo estuvo.' : 'El organizador aún no ha redactado la reseña.'}</span>`}
                  </p>
                </div>
              </div>
            ` : isStartedOrPast ? `
              <!-- Register Winner Prompt (Partida en curso o pasada sin ganador) -->
              <div class="p-3 rounded-2xl bg-gradient-to-r from-amber-50 via-purple-50 to-brand-50 border border-amber-200/90 shadow-2xs flex flex-col sm:flex-row items-center justify-between gap-2.5">
                <div class="flex items-center gap-2 min-w-0">
                  <div class="w-8 h-8 rounded-xl bg-amber-500 text-white flex items-center justify-center text-sm shadow-xs shrink-0">
                    <i class="fa-solid fa-trophy text-amber-100"></i>
                  </div>
                  <div>
                    <h4 class="font-bold text-xs text-slate-900 leading-tight">¿Cómo quedó el podio de la partida?</h4>
                    <p class="text-[10px] text-slate-500">Registra el 1º, 2º y 3º lugar para otorgar los puntos del club.</p>
                  </div>
                </div>
                ${canManage ? `
                <button onclick="app.openSessionResultsModal('${session.id}')" class="w-full sm:w-auto px-3.5 py-2 bg-gradient-to-r from-amber-500 to-amber-600 active:from-amber-600 active:to-amber-700 text-white font-extrabold text-xs rounded-xl shadow-xs flex items-center justify-center gap-1.5 shrink-0 transition-transform active:scale-95">
                  <i class="fa-solid fa-crown text-amber-200 text-xs"></i>
                  <span>Registrar Podio y Puntos</span>
                </button>
                ` : `
                <div class="text-[11px] font-bold text-slate-600 bg-white/80 border border-slate-200 px-3 py-1.5 rounded-xl flex items-center gap-1.5 shrink-0">
                  <i class="fa-solid fa-hourglass-half text-amber-500 text-xs"></i>
                  <span>Esperando podio por ${creatorFriend ? creatorFriend.name.split(' ')[0] : 'organizador'}</span>
                </div>
                `}
              </div>
            ` : ''}

            <!-- Attendees Progress Bar & Avatars -->
            <div class="space-y-1.5 pt-1 border-t border-slate-100">
              <div class="flex justify-between items-center text-xs">
                <span class="font-bold text-slate-800">Jugadores (${confirmed.length}/${game.maxPlayers})</span>
                ${maybe.length > 0 ? `<span class="text-amber-600 text-[10px] font-semibold">+${maybe.length} en duda</span>` : ''}
              </div>

              <!-- Participant pills with Meeples -->
              <div class="flex flex-wrap gap-1.5 pt-0.5">
                ${confirmed.map(att => {
                  const f = friends.find(fr => fr.id === att.friendId);
                  if (!f) return '';
                  return `
                    <span class="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-900 border border-emerald-200 px-2 py-0.5 rounded-full text-[11px] font-bold">
                      ${getMeepleSvg(f, 14)}
                      <span>${f.name.split(' ')[0]}</span>
                    </span>
                  `;
                }).join('')}

                ${maybe.map(att => {
                  const f = friends.find(fr => fr.id === att.friendId);
                  if (!f) return '';
                  return `
                    <span class="inline-flex items-center gap-1.5 bg-amber-50 text-amber-900 border border-amber-200 px-2 py-0.5 rounded-full text-[11px] font-medium">
                      ${getMeepleSvg(f, 14)}
                      <span>${f.name.split(' ')[0]} (?)</span>
                    </span>
                  `;
                }).join('')}

                ${Array.from({ length: Math.max(0, spotsLeft) }).map(() => `
                  <span class="inline-flex items-center border border-dashed border-slate-300 text-slate-400 px-2 py-0.5 rounded-full text-[10px]">
                    + libre
                  </span>
                `).join('')}
              </div>
            </div>
          </div>

          <!-- Mobile Action Footer: RSVP + WhatsApp Share + Delete -->
          <div class="bg-slate-50/90 border-t border-slate-200/70 p-3 flex flex-col gap-2">
            
            ${!isConcluded ? `
              <!-- Quick RSVP (Thumb-Friendly Buttons) para partidas próximas -->
              <div class="grid grid-cols-3 gap-1.5">
                <button onclick="app.setRsvp('${session.id}', 'yes')" class="py-2 px-1 rounded-xl text-xs font-bold flex items-center justify-center gap-1 transition-all active:scale-95 ${myRsvp === 'yes' ? 'bg-emerald-600 text-white shadow-sm ring-2 ring-emerald-300' : 'bg-white text-slate-700 border border-slate-200 active:bg-emerald-50'}">
                  <i class="fa-solid fa-check text-[11px]"></i> Voy
                </button>

                <button onclick="app.setRsvp('${session.id}', 'maybe')" class="py-2 px-1 rounded-xl text-xs font-bold flex items-center justify-center gap-1 transition-all active:scale-95 ${myRsvp === 'maybe' ? 'bg-amber-500 text-white shadow-sm ring-2 ring-amber-300' : 'bg-white text-slate-700 border border-slate-200 active:bg-amber-50'}">
                  <i class="fa-solid fa-question text-[11px]"></i> Quizás
                </button>

                <button onclick="app.setRsvp('${session.id}', 'no')" class="py-2 px-1 rounded-xl text-xs font-bold flex items-center justify-center gap-1 transition-all active:scale-95 ${myRsvp === 'no' ? 'bg-slate-700 text-white shadow-sm' : 'bg-white text-slate-700 border border-slate-200 active:bg-rose-50'}">
                  <i class="fa-solid fa-xmark text-[11px]"></i> No voy
                </button>
              </div>

              <!-- Share & Creator Actions Row para partidas activas/futuras -->
              <div class="flex items-center gap-1.5 pt-0.5">
                <button onclick="app.shareToWhatsapp('${session.id}')" class="flex-1 py-2 px-2 rounded-xl text-[11px] font-bold text-emerald-800 bg-emerald-100 hover:bg-emerald-200 active:bg-emerald-300 flex items-center justify-center gap-1 transition-colors" title="Publicar convocatoria en el grupo de avisos de WhatsApp">
                  <i class="fa-brands fa-whatsapp text-sm text-emerald-600"></i>
                  <span>Avisar Grupo</span>
                </button>

                <button onclick="app.openPrivateInviteModal('${session.id}')" class="flex-1 py-2 px-2 rounded-xl text-[11px] font-bold text-indigo-900 bg-indigo-50 hover:bg-indigo-100 active:bg-indigo-200 border border-indigo-200/80 flex items-center justify-center gap-1 transition-colors" title="Enviar WhatsApp privado a amigos específicos">
                  <i class="fa-solid fa-paper-plane text-[11px] text-indigo-600"></i>
                  <span>Por Privado</span>
                </button>

                ${canManage ? `
                  <button onclick="app.editSession('${session.id}')" class="px-2.5 py-2 rounded-xl text-[11px] font-bold text-brand-700 bg-brand-50 hover:bg-brand-100 active:bg-brand-200 border border-brand-200 flex items-center justify-center gap-1 transition-colors" title="Modificar fecha, hora, lugar o juego">
                    <i class="fa-solid fa-pen-to-square text-[10px]"></i>
                  </button>

                  <button onclick="app.deleteSession('${session.id}')" class="px-2.5 py-2 rounded-xl text-[11px] font-bold text-rose-600 bg-rose-50 hover:bg-rose-100 active:bg-rose-200 border border-rose-200/80 flex items-center justify-center gap-1 transition-colors" title="Eliminar o cancelar esta partida">
                    <i class="fa-solid fa-trash-can text-[10px]"></i>
                  </button>
                ` : ''}
              </div>
            ` : `
              <!-- Partida Concluida: NO se muestran opciones para invitar a nadie -->
              <div class="flex items-center gap-1.5">
                <button onclick="app.shareWinnerToWhatsapp('${session.id}')" class="flex-1 py-2 px-2.5 rounded-xl text-[11.5px] font-extrabold text-emerald-800 bg-emerald-100 hover:bg-emerald-200 active:bg-emerald-300 flex items-center justify-center gap-1.5 transition-colors shadow-2xs" title="Compartir podio oficial y resultados en WhatsApp">
                  <i class="fa-brands fa-whatsapp text-sm text-emerald-600"></i>
                  <span>${hasResults ? 'Celebrar Podio en WhatsApp' : 'Compartir Resumen'}</span>
                </button>

                ${canManage ? `
                  <button onclick="app.editSession('${session.id}')" class="px-2.5 py-2 rounded-xl text-[11px] font-bold text-brand-700 bg-brand-50 hover:bg-brand-100 active:bg-brand-200 border border-brand-200 flex items-center justify-center gap-1 transition-colors" title="Modificar datos de la partida">
                    <i class="fa-solid fa-pen-to-square text-[10px]"></i>
                  </button>

                  <button onclick="app.deleteSession('${session.id}')" class="px-2.5 py-2 rounded-xl text-[11px] font-bold text-rose-600 bg-rose-50 hover:bg-rose-100 active:bg-rose-200 border border-rose-200/80 flex items-center justify-center gap-1 transition-colors" title="Eliminar partida">
                    <i class="fa-solid fa-trash-can text-[10px]"></i>
                  </button>
                ` : ''}
              </div>
            `}

          </div>
        </div>
      `;
    }).join('');
  },

  isSessionConcluded(session) {
    if (!session) return false;
    const hasResults = Boolean(session.winnerId || (session.gameWeight === 'coop' && session.coopOutcome));
    if (hasResults) return true;
    const todayStr = new Date().toISOString().split('T')[0];
    const sessionDateStr = (session.date || '').split('T')[0];
    if (sessionDateStr < todayStr) return true;
    let cleanTime = session.time || '19:30';
    if (cleanTime.includes('T')) cleanTime = (cleanTime.split('T')[1] || '').substring(0, 5) || '19:30';
    const sessionDateTime = new Date(`${sessionDateStr}T${cleanTime}:00`);
    if (!isNaN(sessionDateTime.getTime()) && new Date() >= sessionDateTime) return true;
    return false;
  },

  canManageSession(session) {
    if (!session) return false;
    const friends = db.getFriends();
    const me = friends.find(f => f.id === this.currentUserId);
    const isAdmin = me && (me.role === 'admin' || me.id === 'u1');
    if (isAdmin) return true;
    const creatorId = session.creatorId || (session.attendees && session.attendees[0] ? session.attendees[0].friendId : null);
    return creatorId === this.currentUserId;
  },

  openNewSessionModal() {
    const form = document.getElementById('form-new-session');
    if (form) form.reset();
    const editIdInput = document.getElementById('session-edit-id');
    if (editIdInput) editIdInput.value = '';

    const heading = document.getElementById('modal-session-heading');
    if (heading) heading.textContent = 'Planear Noche de Juego';

    const btnLabel = document.getElementById('btn-save-session-label');
    if (btnLabel) btnLabel.textContent = 'Publicar Partida';

    const d = new Date();
    d.setDate(d.getDate() + 3);
    const dateInput = document.getElementById('session-date');
    if (dateInput) dateInput.value = d.toISOString().split('T')[0];

    const timeInput = document.getElementById('session-time');
    if (timeInput) timeInput.value = '19:30';

    this.openModal('modal-session');
  },

  editSession(sessionId) {
    const sessions = db.getSessions();
    const session = sessions.find(s => s.id === sessionId);
    if (!session) return;

    if (!this.canManageSession(session)) {
      alert('Solo el organizador de la partida o el administrador tienen permiso para modificarla.');
      return;
    }

    const editIdInput = document.getElementById('session-edit-id');
    if (editIdInput) editIdInput.value = session.id;

    const gameSelect = document.getElementById('session-game-id');
    if (gameSelect) gameSelect.value = session.gameId;

    const dateInput = document.getElementById('session-date');
    if (dateInput) dateInput.value = session.date || '';

    let cleanTime = session.time || '19:30';
    if (cleanTime.includes('T')) cleanTime = cleanTime.split('T')[1].substring(0, 5);
    const timeInput = document.getElementById('session-time');
    if (timeInput) timeInput.value = cleanTime;

    const locInput = document.getElementById('session-location');
    if (locInput) locInput.value = session.location || '';

    const notesInput = document.getElementById('session-notes');
    if (notesInput) notesInput.value = session.notes || '';

    const heading = document.getElementById('modal-session-heading');
    if (heading) heading.textContent = 'Modificar Partida';

    const btnLabel = document.getElementById('btn-save-session-label');
    if (btnLabel) btnLabel.textContent = 'Guardar Cambios';

    this.openModal('modal-session');
  },

  deleteSession(sessionId) {
    const sessions = db.getSessions();
    const session = sessions.find(s => s.id === sessionId);
    if (!session) return;

    if (!this.canManageSession(session)) {
      alert('Solo el organizador de la partida o el administrador tienen permiso para eliminarla.');
      return;
    }

    const games = db.getGames();
    const game = games.find(g => g.id === session.gameId);
    const gameTitle = game ? game.title : 'esta partida';

    if (!confirm(`¿Estás seguro de que deseas eliminar la partida de "${gameTitle}"?`)) {
      return;
    }

    // Registrar en lista negra de eliminados
    try {
      const deleted = JSON.parse(localStorage.getItem('bg_deleted_sessions') || '[]');
      if (!deleted.includes(sessionId)) deleted.push(sessionId);
      localStorage.setItem('bg_deleted_sessions', JSON.stringify(deleted));
    } catch(e) {}

    const updated = sessions.filter(s => s.id !== sessionId);
    db.saveSessions(updated);
    this.renderSessions();

    // Eliminar inmediatamente en Google Sheets por ID
    const url = db.getGSheetUrl();
    if (url) {
      db.fetchJsonp(url, { action: 'delete_session', id: sessionId }).catch(() => {});
      db.pushToGoogleSheets();
    }
  },

  setRsvp(sessionId, status) {
    if (navigator.vibrate) navigator.vibrate(40); // Haptic feedback on mobile

    const friends = db.getFriends();
    const currentFriend = friends.find(f => f.id === this.currentUserId);
    if (!currentFriend) {
      alert('Para confirmar tu asistencia, por favor selecciona tu perfil o regístrate en el club.');
      this.openUserGate(true);
      return;
    }

    const sessions = db.getSessions();
    const session = sessions.find(s => s.id === sessionId);
    if (!session) return;

    if (this.isSessionConcluded(session)) {
      alert('Esta partida ya ha concluido. No se puede modificar la asistencia a una fecha finalizada.');
      return;
    }

    const stats = this.getSessionAttendeeStats(session);
    const game = stats.game;
    const confirmedCount = stats.confirmed.filter(a => a.friendId !== this.currentUserId).length;

    if (status === 'yes' && confirmedCount >= stats.maxPlayers) {
      alert(`¡Mesa llena! ${game?.title || 'El juego'} solo admite ${stats.maxPlayers} jugadores. Puedes marcarte como 'Quizás' por si alguien cancela.`);
      return;
    }

    // Regla de coherencia: Si marca "Voy", solo puede tener 1 mesa confirmada en la misma fecha y hora
    if (status === 'yes') {
      const cleanTargetDate = (session.date || '').split('T')[0];
      let cleanTargetTime = session.time || '19:30';
      if (cleanTargetTime.includes('T')) cleanTargetTime = cleanTargetTime.split('T')[1].substring(0, 5);
      cleanTargetTime = cleanTargetTime.substring(0, 5);

      const conflictingSessions = sessions.filter(s => {
        if (s.id === session.id) return false;
        const sDate = (s.date || '').split('T')[0];
        let sTime = s.time || '19:30';
        if (sTime.includes('T')) sTime = sTime.split('T')[1].substring(0, 5);
        sTime = sTime.substring(0, 5);

        if (sDate !== cleanTargetDate || sTime !== cleanTargetTime) return false;
        const atts = Array.isArray(s.attendees) ? s.attendees : [];
        return atts.some(a => a.friendId === this.currentUserId && a.status === 'yes');
      });

      if (conflictingSessions.length > 0) {
        const games = db.getGames();
        const conflictTitles = conflictingSessions.map(cs => {
          const g = games.find(gm => gm.id === cs.gameId);
          return g ? `"${g.title}"` : 'otra partida';
        }).join(', ');

        const targetTitle = game ? `"${game.title}"` : 'este juego';

        const confirmSwitch = confirm(
          `⚠️ Ya confirmaste asistencia a ${conflictTitles} para la misma fecha (${cleanTargetDate}) a las ${cleanTargetTime} hrs.\n\n` +
          `Solo es posible estar en una mesa a la vez. ¿Deseas cambiar tu asistencia a ${targetTitle} y liberar tu lugar anterior?`
        );
        if (!confirmSwitch) return;

        // Liberar cupo en la otra partida
        conflictingSessions.forEach(cs => {
          cs.attendees = (Array.isArray(cs.attendees) ? cs.attendees : []).filter(a => a.friendId !== this.currentUserId);
        });
      }
    }

    // Filtrar solo amigos registrados válidos
    session.attendees = attendees.filter(a => a.friendId !== this.currentUserId && friends.some(fr => fr.id === a.friendId));
    if (status !== 'no') {
      session.attendees.push({ friendId: this.currentUserId, status });
    }

    db.saveSessions(sessions);
    if (db.getGSheetUrl()) {
      db.pushToGoogleSheets();
    }
    this.renderSessions();
  },

  shareToWhatsapp(sessionId) {
    const session = db.getSessions().find(s => s.id === sessionId);
    if (!session) return;

    if (this.isSessionConcluded(session)) {
      this.shareWinnerToWhatsapp(sessionId);
      return;
    }

    const stats = this.getSessionAttendeeStats(session);
    const game = stats.game;
    const confirmed = stats.confirmed;
    const spotsLeft = stats.spotsLeft;
    const maxPlayers = stats.maxPlayers;
    const friends = db.getFriends();
    const shareUrl = this.getShareUrl();

    let cleanTime = session.time || '19:30';
    if (cleanTime.includes('T')) cleanTime = cleanTime.split('T')[1].substring(0, 5);

    const creatorId = session.creatorId || (session.attendees && session.attendees[0] ? session.attendees[0].friendId : null);
    const creator = friends.find(f => f.id === creatorId);

    const confirmedNames = confirmed
      .map(att => {
        const f = friends.find(fr => fr.id === att.friendId);
        return f ? f.name.split(' ')[0] : null;
      })
      .filter(Boolean)
      .join(', ');

    const spotsText = spotsLeft === 1 ? '¡Queda 1 libre!' : spotsLeft > 1 ? `¡Quedan ${spotsLeft} libres!` : '¡Mesa llena!';

    const lines = [
      '🎲 *¡NUEVA PARTIDA EN EL CLUB!* 🎲',
      '',
      `🔥 Juego: *${game?.title || 'Juego de mesa'}*`,
      creator ? `👤 Organiza: ${creator.name}` : '',
      `📅 Fecha: ${session.date}`,
      `⏰ Hora: ${cleanTime} hrs`,
      `📍 Lugar: ${session.location}`,
      `👥 Cupos: ${confirmed.length}/${maxPlayers} (${spotsText})`,
      confirmedNames ? `🙋‍♂️ Confirmados: ${confirmedNames}` : '',
      session.notes ? `💬 Nota: "${session.notes}"` : '',
      '',
      '📲 ¡Confirma si vas con 1 toque aquí!:',
      shareUrl
    ].filter(l => l !== null && l !== undefined);

    const fullMsg = lines.join('\n');
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(fullMsg)}`, '_blank');
  },

  handleCreateSession(event) {
    event.preventDefault();

    const friends = db.getFriends();
    const currentFriend = friends.find(f => f.id === this.currentUserId);
    if (!currentFriend) {
      alert('Por favor selecciona tu perfil o regístrate en el club antes de organizar una partida.');
      this.openUserGate(true);
      return;
    }

    const editId = (document.getElementById('session-edit-id')?.value || '').trim();
    const gameId = document.getElementById('session-game-id').value;
    const date = document.getElementById('session-date').value;
    let time = document.getElementById('session-time').value || '19:30';
    if (time.includes('T')) time = time.split('T')[1].substring(0, 5);
    const location = document.getElementById('session-location').value;
    const notes = document.getElementById('session-notes').value;

    const sessions = db.getSessions();
    const cleanTargetDate = (date || '').split('T')[0];
    const cleanTargetTime = time.substring(0, 5);

    // Regla de coherencia: Verificar si el organizador ya estaba anotado en otra mesa a la misma fecha y hora
    const conflictingSessions = sessions.filter(s => {
      if (editId && s.id === editId) return false;
      const sDate = (s.date || '').split('T')[0];
      let sTime = s.time || '19:30';
      if (sTime.includes('T')) sTime = sTime.split('T')[1].substring(0, 5);
      sTime = sTime.substring(0, 5);

      if (sDate !== cleanTargetDate || sTime !== cleanTargetTime) return false;
      const atts = Array.isArray(s.attendees) ? s.attendees : [];
      return atts.some(a => a.friendId === this.currentUserId && a.status === 'yes');
    });

    if (conflictingSessions.length > 0) {
      const games = db.getGames();
      const conflictTitles = conflictingSessions.map(cs => {
        const g = games.find(gm => gm.id === cs.gameId);
        return g ? `"${g.title}"` : 'otra partida';
      }).join(', ');

      const confirmSwitch = confirm(
        `⚠️ Ya tienes asistencia confirmada a ${conflictTitles} para la misma fecha (${cleanTargetDate}) a las ${cleanTargetTime} hrs.\n\n` +
        `Solo es posible participar en una mesa a la vez. ¿Deseas mover tu asistencia a esta partida?`
      );
      if (!confirmSwitch) return;

      // Liberar cupo en la otra partida
      conflictingSessions.forEach(cs => {
        cs.attendees = (Array.isArray(cs.attendees) ? cs.attendees : []).filter(a => a.friendId !== this.currentUserId);
      });
    }

    let createdSessionId = null;

    if (editId) {
      // Modificar partida existente
      const session = sessions.find(s => s.id === editId);
      if (!session) return;
      if (!this.canManageSession(session)) {
        alert('Solo el organizador de la partida o el administrador tienen permiso para modificarla.');
        return;
      }
      session.gameId = gameId;
      session.date = date;
      session.time = time;
      session.location = location;
      session.notes = notes;
      if (!session.creatorId) {
        session.creatorId = this.currentUserId;
      }
      createdSessionId = editId;
    } else {
      // Crear nueva partida
      const newSession = {
        id: 's_' + Date.now(),
        creatorId: this.currentUserId,
        gameId,
        date,
        time,
        location,
        notes,
        attendees: [
          { friendId: this.currentUserId, status: 'yes' }
        ]
      };
      sessions.unshift(newSession);
      createdSessionId = newSession.id;
    }

    db.saveSessions(sessions);
    if (db.getGSheetUrl()) {
      db.pushToGoogleSheets();
    }

    this.closeModal('modal-session');
    document.getElementById('form-new-session').reset();
    const editIdInput = document.getElementById('session-edit-id');
    if (editIdInput) editIdInput.value = '';
    this.renderSessions();

    // Notificación automática al terminar de crear o modificar la partida
    if (!editId && createdSessionId) {
      setTimeout(() => {
        const toGroup = confirm(
          '🎉 ¡Partida publicada con éxito en el Club!\n\n' +
          '¿Deseas enviar la convocatoria ahora por WhatsApp?\n\n' +
          '• Pulsa ACEPTAR para avisar al Grupo de Avisos.\n' +
          '• Pulsa CANCELAR para elegir amigos e invitar por privado.'
        );
        if (toGroup) {
          this.shareToWhatsapp(createdSessionId);
        } else {
          this.openPrivateInviteModal(createdSessionId);
        }
      }, 250);
    } else if (editId && createdSessionId) {
      setTimeout(() => {
        if (confirm('✅ ¡Partida actualizada con éxito!\n\n¿Deseas avisar de los cambios en el grupo de WhatsApp?')) {
          this.shareToWhatsapp(createdSessionId);
        }
      }, 250);
    }
  },

  /* ======================================================== */
  /* INVITACIONES PRIVADAS DIRECTAS (WHATSAPP POR AMIGO) */
  /* ======================================================== */
  currentInviteSessionId: null,
  sentPrivateInvites: new Set(),

  openPrivateInviteModal(sessionId) {
    this.currentInviteSessionId = sessionId;
    const session = db.getSessions().find(s => s.id === sessionId);
    if (!session) return;

    if (this.isSessionConcluded(session)) {
      alert('Esta partida ya ha concluido. No se pueden enviar invitaciones a partidas finalizadas.');
      return;
    }

    const stats = this.getSessionAttendeeStats(session);
    const game = stats.game;
    const spotsLeft = stats.spotsLeft;

    let cleanTime = session.time || '19:30';
    if (cleanTime.includes('T')) cleanTime = cleanTime.split('T')[1].substring(0, 5);

    const banner = document.getElementById('private-invite-session-info');
    if (banner) {
      const coverUrl = getSafeImageUrl(game?.image);
      const spotsText = spotsLeft === 1 ? '1 cupo libre' : spotsLeft > 1 ? `${spotsLeft} cupos libres` : 'Mesa llena';
      banner.innerHTML = `
        <div class="w-11 h-13 rounded-xl overflow-hidden bg-slate-900 shrink-0 shadow-2xs border border-indigo-200">
          ${coverUrl ? `<img src="${coverUrl}" alt="${game?.title || ''}" class="w-full h-full object-cover">` : `<div class="w-full h-full flex items-center justify-center text-indigo-400"><i class="fa-solid fa-dice-d20"></i></div>`}
        </div>
        <div class="min-w-0 flex-1">
          <div class="text-[9px] font-black uppercase tracking-wider text-indigo-700">Partida Programada</div>
          <h4 class="font-black text-xs text-slate-900 truncate mt-0.5">${game?.title || 'Juego de mesa'}</h4>
          <p class="text-[10px] text-slate-500 font-medium">${session.date} • ${cleanTime} hrs • <strong class="text-indigo-600">${spotsText}</strong></p>
        </div>
      `;
    }

    const searchInput = document.getElementById('input-search-invite-friends');
    if (searchInput) searchInput.value = '';

    this.renderPrivateInviteFriendsList();
    this.openModal('modal-private-invite');
  },

  filterPrivateInviteFriends() {
    this.renderPrivateInviteFriendsList();
  },

  renderPrivateInviteFriendsList() {
    const container = document.getElementById('private-invite-friends-list');
    if (!container || !this.currentInviteSessionId) return;

    const session = db.getSessions().find(s => s.id === this.currentInviteSessionId);
    if (!session) return;

    const friends = db.getFriends();
    const query = (document.getElementById('input-search-invite-friends')?.value || '').toLowerCase().trim();
    const attendees = Array.isArray(session.attendees) ? session.attendees : [];

    // Filter out current logged in user
    let candidates = friends.filter(f => f.id !== this.currentUserId);

    if (query) {
      candidates = candidates.filter(f => (f.name || '').toLowerCase().includes(query));
    }

    if (candidates.length === 0) {
      container.innerHTML = `
        <div class="p-6 text-center text-slate-400 text-xs bg-slate-50 rounded-2xl border border-dashed border-slate-200">
          <i class="fa-solid fa-users text-2xl mb-1 text-slate-300"></i>
          <p>No se encontraron amigos con ese nombre.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = candidates.map(f => {
      const isConfirmed = attendees.some(a => a.friendId === f.id && a.status === 'yes');
      const isMaybe = attendees.some(a => a.friendId === f.id && a.status === 'maybe');
      const isSent = this.sentPrivateInvites.has(this.currentInviteSessionId + '_' + f.id);
      const hasPhone = Boolean(f.phone && f.phone.trim().length >= 6);

      return `
        <div class="p-2.5 rounded-2xl border ${isSent ? 'border-emerald-200 bg-emerald-50/40' : 'border-slate-200/90 bg-white hover:border-indigo-200'} flex items-center justify-between gap-2.5 transition-all">
          <div class="flex items-center gap-2.5 min-w-0">
            <div class="w-8 h-8 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0">
              ${getMeepleSvg(f.color, 18)}
            </div>
            <div class="min-w-0">
              <div class="font-extrabold text-xs text-slate-900 truncate flex items-center gap-1.5">
                <span>${f.name}</span>
                ${isConfirmed ? `<span class="text-[9px] font-black text-emerald-700 bg-emerald-100 px-1.5 py-0.2 rounded-md">Ya va</span>` : isMaybe ? `<span class="text-[9px] font-bold text-amber-700 bg-amber-100 px-1.5 py-0.2 rounded-md">Quizás</span>` : ''}
              </div>
              <div class="text-[10px] text-slate-400 font-medium truncate flex items-center gap-1 mt-0.5">
                ${hasPhone 
                  ? `<i class="fa-solid fa-phone text-[9px] text-emerald-600"></i> <span>${f.phone}</span>` 
                  : `<span class="text-amber-600 font-bold"><i class="fa-solid fa-triangle-exclamation text-[9px]"></i> Sin celular</span>`}
              </div>
            </div>
          </div>

          <div class="shrink-0 flex items-center gap-1">
            ${isConfirmed ? `
              <span class="px-2.5 py-1.5 bg-emerald-50 text-emerald-700 font-black text-[10px] rounded-xl border border-emerald-200 flex items-center gap-1">
                <i class="fa-solid fa-circle-check text-emerald-600"></i> Confirmado
              </span>
            ` : isSent ? `
              <button onclick="app.sendPrivateWhatsappInvite('${this.currentInviteSessionId}', '${f.id}')" class="px-2.5 py-1.5 bg-emerald-100 hover:bg-emerald-200 text-emerald-800 font-bold text-[10px] rounded-xl flex items-center gap-1 transition-colors" title="Volver a enviar">
                <i class="fa-solid fa-check text-emerald-600"></i>
                <span>Enviado</span>
              </button>
            ` : hasPhone ? `
              <button onclick="app.sendPrivateWhatsappInvite('${this.currentInviteSessionId}', '${f.id}')" class="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-black text-[11px] rounded-xl shadow-xs flex items-center gap-1.5 transition-all active:scale-95">
                <i class="fa-brands fa-whatsapp text-xs"></i>
                <span>Invitar</span>
              </button>
            ` : `
              <button onclick="app.promptAddFriendPhone('${f.id}')" class="px-2.5 py-1.5 bg-amber-50 hover:bg-amber-100 active:bg-amber-200 text-amber-800 font-bold text-[10px] rounded-xl border border-amber-200 flex items-center gap-1 transition-colors" title="Registrar su celular">
                <i class="fa-solid fa-plus text-[9px]"></i>
                <span>Celular</span>
              </button>
            `}
          </div>
        </div>
      `;
    }).join('');
  },

  sendPrivateWhatsappInvite(sessionId, friendId) {
    const session = db.getSessions().find(s => s.id === sessionId);
    if (!session) return;

    if (this.isSessionConcluded(session)) {
      alert('Esta partida ya ha concluido. No se pueden enviar invitaciones.');
      return;
    }

    const friend = db.getFriends().find(f => f.id === friendId);
    if (!friend) return;

    if (!friend.phone || friend.phone.trim().length < 6) {
      this.promptAddFriendPhone(friendId);
      return;
    }

    let cleanPhone = friend.phone.replace(/[\s\-\(\)\+]/g, '').trim();
    if (cleanPhone.length === 9 && !cleanPhone.startsWith('51')) {
      cleanPhone = '51' + cleanPhone;
    }

    const stats = this.getSessionAttendeeStats(session);
    const game = stats.game;
    const maxPlayers = stats.maxPlayers;
    // Filtrar al amigo al que se le envía la invitación para que el cálculo de cupos libres sea siempre exacto
    const confirmed = stats.confirmed.filter(a => a.friendId !== friendId);
    const spotsLeft = Math.max(0, maxPlayers - confirmed.length);
    const shareUrl = this.getShareUrl();

    let cleanTime = session.time || '19:30';
    if (cleanTime.includes('T')) cleanTime = cleanTime.split('T')[1].substring(0, 5);

    const firstName = (friend.name || '').split(' ')[0] || 'Amigo';
    const spotsText = spotsLeft > 1 ? `Quedan ${spotsLeft} lugares` : spotsLeft === 1 ? 'Queda 1 último lugar' : 'Mesa llena';

    const msg = `🎲 *¡Hola ${firstName}!* 🎲%0A%0A` +
      `Se armó partida de *${game?.title || 'Juego de mesa'}* en el Club:%0A%0A` +
      `📅 *Fecha:* ${session.date}%0A` +
      `⏰ *Hora:* ${cleanTime} hrs%0A` +
      `📍 *Lugar:* ${session.location || 'Club'}%0A` +
      `👥 *Cupos libres:* ${spotsText}%0A` +
      (session.notes ? `💬 *Nota:* "${session.notes}"%0A%0A` : '%0A') +
      `¿Te sumas a la mesa? Aparta tu silla con 1 toque aquí:%0A${encodeURIComponent(shareUrl)}`;

    this.sentPrivateInvites.add(sessionId + '_' + friendId);
    this.renderPrivateInviteFriendsList();

    window.open(`https://api.whatsapp.com/send?phone=${cleanPhone}&text=${msg}`, '_blank');
  },

  promptAddFriendPhone(friendId) {
    const friend = db.getFriends().find(f => f.id === friendId);
    if (!friend) return;

    const newPhone = prompt(
      `Ingresa el celular / WhatsApp de ${friend.name}:\n(Incluye código de país si es de fuera, ej: +51 987654321):`,
      friend.phone || ''
    );

    if (newPhone === null) return;
    const clean = newPhone.trim();
    if (!clean) return;

    friend.phone = clean;
    const friends = db.getFriends();
    db.saveFriends(friends);
    if (db.getGSheetUrl()) {
      db.pushToGoogleSheets();
    }

    this.renderPrivateInviteFriendsList();
    this.renderFriends();
    alert(`¡Celular de ${friend.name} guardado con éxito! Ahora puedes invitarle con 1 toque.`);
  },

  /* ======================================================== */
  /* SESSION WEIGHT & LEAGUE POINTS SYSTEM */
  /* ======================================================== */
  getSessionWeight(session, game) {
    if (session && session.gameWeight) return session.gameWeight;
    const g = game || db.getGames().find(x => x.id === session?.gameId);
    const titleAndDesc = ((g?.title || '') + ' ' + (g?.description || '')).toLowerCase();
    if (/cooperativo|coop|pandemic|arkham|eldritch|spirit island|zombicide/i.test(titleAndDesc)) {
      return 'coop';
    }
    const dur = parseInt(g?.durationMin) || 60;
    if (dur >= 90) return 'heavy';
    if (dur <= 35) return 'light';
    return 'medium';
  },

  getWeightPoints(weight) {
    const WEIGHT_POINTS = {
      heavy: { first: 12, second: 7, third: 4, part: 2 },
      medium: { first: 7, second: 4, third: 2, part: 1 },
      light: { first: 3, second: 1, third: 0, part: 0.5 },
      coop: { win: 8, loss: 2 }
    };
    return WEIGHT_POINTS[weight] || WEIGHT_POINTS.medium;
  },

  /* ======================================================== */
  /* CALCULATE PLAYER STATS & LEAGUE POINTS */
  /* ======================================================== */
  getPlayerClubStats(friendId) {
    const sessions = db.getSessions();
    const games = db.getGames();

    let points = 0;
    let firstPlaces = 0;
    let secondPlaces = 0;
    let thirdPlaces = 0;
    let coopWins = 0;
    let attended = 0;

    sessions.forEach(s => {
      // ÚNICAMENTE computar partidas que ya concluyeron y tienen resultados/podio oficiales guardados
      const hasResults = Boolean(s.winnerId || (s.gameWeight === 'coop' && s.coopOutcome));
      if (!hasResults) return;

      const attendees = Array.isArray(s.attendees) ? s.attendees : [];
      const isAttendee = attendees.some(a => a.friendId === friendId && a.status === 'yes');
      const isWinner = s.winnerId === friendId;
      const isSecond = s.secondPlaceId === friendId;
      const isThird = s.thirdPlaceId === friendId;

      if (!isAttendee && !isWinner && !isSecond && !isThird) return;

      attended++;

      const game = games.find(g => g.id === s.gameId);
      const weight = this.getSessionWeight(s, game);
      const pts = this.getWeightPoints(weight);

      if (weight === 'coop') {
        const isWin = s.coopOutcome !== 'loss';
        if (isWin) {
          coopWins++;
          points += pts.win;
        } else {
          points += pts.loss;
        }
      } else {
        if (isWinner) {
          firstPlaces++;
          points += pts.first; // 1º Lugar recibe solo puntos de podio (no se le añade participación)
        } else if (isSecond) {
          secondPlaces++;
          points += pts.second; // 2º Lugar recibe solo puntos de podio (no se le añade participación)
        } else if (isThird) {
          thirdPlaces++;
          points += pts.third; // 3º Lugar recibe solo puntos de podio (no se le añade participación)
        } else {
          points += pts.part; // Del 4º lugar hacia abajo reciben puntos de participación
        }
      }
    });

    const wins = firstPlaces + coopWins;
    const winRate = attended > 0 ? Math.round((wins / attended) * 100) : 0;

    return {
      points: Math.round(points * 10) / 10,
      firstPlaces,
      secondPlaces,
      thirdPlaces,
      coopWins,
      attended,
      wins,
      winRate
    };
  },

  /* ======================================================== */
  /* POST-SESSION RESULTS & PODIUM MANAGEMENT */
  /* ======================================================== */
  setResultsWeight(weight) {
    const hidden = document.getElementById('results-game-weight');
    if (hidden) hidden.value = weight;

    const weights = ['heavy', 'medium', 'light', 'coop'];
    weights.forEach(w => {
      const btn = document.getElementById(`btn-weight-${w}`);
      if (!btn) return;
      if (w === weight) {
        btn.className = `p-2.5 rounded-2xl border text-left transition-all ${
          w === 'heavy' ? 'bg-amber-50/90 border-amber-500 ring-2 ring-amber-300' :
          w === 'medium' ? 'bg-indigo-50/90 border-brand-500 ring-2 ring-brand-300' :
          w === 'light' ? 'bg-teal-50/90 border-teal-500 ring-2 ring-teal-300' :
          'bg-emerald-50/90 border-emerald-500 ring-2 ring-emerald-300'
        }`;
      } else {
        btn.className = 'p-2.5 rounded-2xl border border-slate-200 bg-white hover:border-slate-300 text-left transition-all';
      }
    });

    const compBox = document.getElementById('results-competitive-box');
    const coopBox = document.getElementById('results-coop-box');
    if (weight === 'coop') {
      if (compBox) compBox.classList.add('hidden');
      if (coopBox) coopBox.classList.remove('hidden');
    } else {
      if (compBox) compBox.classList.remove('hidden');
      if (coopBox) coopBox.classList.add('hidden');

      const bFirst = document.getElementById('badge-points-first');
      const bSec = document.getElementById('badge-points-second');
      const bThird = document.getElementById('badge-points-third');
      if (weight === 'heavy') {
        if (bFirst) bFirst.textContent = '+12 pts';
        if (bSec) bSec.textContent = '+7 pts';
        if (bThird) bThird.textContent = '+4 pts';
      } else if (weight === 'light') {
        if (bFirst) bFirst.textContent = '+3 pts';
        if (bSec) bSec.textContent = '+1 pt';
        if (bThird) bThird.textContent = '+0 pts';
      } else {
        if (bFirst) bFirst.textContent = '+7 pts';
        if (bSec) bSec.textContent = '+4 pts';
        if (bThird) bThird.textContent = '+2 pts';
      }
    }

    this.updateResultsPodiumSelectors();
  },

  setResultsCoopOutcome(outcome) {
    const hidden = document.getElementById('results-coop-outcome');
    if (hidden) hidden.value = outcome;

    const btnWin = document.getElementById('btn-coop-win');
    const btnLoss = document.getElementById('btn-coop-loss');
    if (outcome === 'win') {
      if (btnWin) btnWin.className = 'p-3 rounded-2xl border text-center transition-all bg-emerald-50 border-emerald-400 ring-2 ring-emerald-300 text-emerald-950 font-black';
      if (btnLoss) btnLoss.className = 'p-3 rounded-2xl border text-center transition-all bg-white border-slate-200 text-slate-700 font-bold hover:border-rose-300';
    } else {
      if (btnWin) btnWin.className = 'p-3 rounded-2xl border text-center transition-all bg-white border-slate-200 text-slate-700 font-bold hover:border-emerald-300';
      if (btnLoss) btnLoss.className = 'p-3 rounded-2xl border text-center transition-all bg-rose-50 border-rose-400 ring-2 ring-rose-300 text-rose-950 font-black';
    }

    this.updateResultsPodiumSelectors();
  },

  updateResultsPodiumSelectors() {
    const sessionId = document.getElementById('results-session-id')?.value;
    const session = db.getSessions().find(s => s.id === sessionId);
    const friends = db.getFriends();
    const weight = document.getElementById('results-game-weight')?.value || 'medium';
    const firstSelect = document.getElementById('results-first-place');
    const secondSelect = document.getElementById('results-second-place');
    const thirdSelect = document.getElementById('results-third-place');
    const previewContainer = document.getElementById('results-live-preview');

    const firstVal = firstSelect?.value || '';

    // Evitar duplicados sin desactivar opciones con disabled (compatible con Safari iOS y Android)
    if (secondSelect && secondSelect.value && secondSelect.value === firstVal) {
      secondSelect.value = '';
    }

    const secondVal = secondSelect?.value || '';

    if (thirdSelect && thirdSelect.value && (thirdSelect.value === firstVal || (secondVal && thirdSelect.value === secondVal))) {
      thirdSelect.value = '';
    }

    const thirdVal = thirdSelect?.value || '';

    // Actualizar vista previa en vivo de puntos
    if (!previewContainer) return;

    if (weight !== 'coop' && !firstVal) {
      previewContainer.innerHTML = `
        <div class="p-3 text-center text-slate-400 text-[11px] font-medium bg-slate-50 rounded-xl border border-dashed border-slate-200">
          <i class="fa-solid fa-hand-pointer text-slate-300 mr-1"></i> Selecciona quién obtuvo el 1º Lugar arriba para calcular el podio
        </div>
      `;
      return;
    }

    const pts = this.getWeightPoints(weight);

    // Obtener asistentes de la partida
    const attendees = session && Array.isArray(session.attendees) ? session.attendees.filter(a => a.status === 'yes') : [];
    let playerList = attendees.map(a => friends.find(f => f.id === a.friendId)).filter(Boolean);

    // Asegurar que cualquier persona elegida en el podio figure en la lista de cálculo
    [firstVal, secondVal, thirdVal].filter(Boolean).forEach(id => {
      const f = friends.find(fr => fr.id === id);
      if (f && !playerList.some(p => p.id === f.id)) {
        playerList.push(f);
      }
    });

    if (playerList.length === 0) {
      playerList = friends.slice(0, 4);
    }

    if (weight === 'coop') {
      const outcome = document.getElementById('results-coop-outcome')?.value || 'win';
      const coopPts = outcome === 'win' ? pts.win : pts.loss;
      previewContainer.innerHTML = playerList.map(p => `
        <div class="flex items-center justify-between text-[11px] py-1 border-b border-slate-100 last:border-0">
          <div class="flex items-center gap-1.5 font-bold text-slate-800">
            <span>${p.name}</span>
            <span class="text-[9px] text-slate-400 font-medium">(Misión en equipo)</span>
          </div>
          <span class="font-black ${outcome === 'win' ? 'text-emerald-700 bg-emerald-50 border-emerald-200' : 'text-slate-600 bg-slate-100 border-slate-200'} px-2 py-0.5 rounded-md border text-[10px]">+${coopPts} pts</span>
        </div>
      `).join('');
    } else {
      previewContainer.innerHTML = playerList.map(p => {
        let roleBadge = '';
        let awarded = pts.part;
        let isPodium = false;

        if (p.id === firstVal) {
          roleBadge = '🥇 1º Lugar (Campeón)';
          awarded = pts.first;
          isPodium = true;
        } else if (p.id === secondVal) {
          roleBadge = '🥈 2º Lugar (Subcampeón)';
          awarded = pts.second;
          isPodium = true;
        } else if (p.id === thirdVal) {
          roleBadge = '🥉 3º Lugar (Tercero)';
          awarded = pts.third;
          isPodium = true;
        } else {
          roleBadge = '👥 Participación';
          awarded = pts.part;
          isPodium = false;
        }

        return `
          <div class="flex items-center justify-between text-[11px] py-1 border-b border-slate-100 last:border-0">
            <div class="flex items-center gap-1.5 font-bold text-slate-800">
              <span>${p.name}</span>
              <span class="text-[9.5px] ${isPodium ? 'font-black text-amber-700' : 'text-slate-500 font-medium'}">(${roleBadge})</span>
            </div>
            <span class="font-black ${isPodium ? 'text-amber-800 bg-amber-50 border-amber-200' : 'text-slate-600 bg-slate-100 border-slate-200'} px-2 py-0.5 rounded-md border text-[10px]">+${awarded} pts</span>
          </div>
        `;
      }).join('');
    }
  },

  resetResultsPodiumSelectors() {
    const firstSelect = document.getElementById('results-first-place');
    const secondSelect = document.getElementById('results-second-place');
    const thirdSelect = document.getElementById('results-third-place');
    if (firstSelect) { firstSelect.value = ''; firstSelect.selectedIndex = 0; }
    if (secondSelect) { secondSelect.value = ''; secondSelect.selectedIndex = 0; }
    if (thirdSelect) { thirdSelect.value = ''; thirdSelect.selectedIndex = 0; }
    const firstScore = document.getElementById('results-first-score');
    const secondScore = document.getElementById('results-second-score');
    const thirdScore = document.getElementById('results-third-score');
    if (firstScore) firstScore.value = '';
    if (secondScore) secondScore.value = '';
    if (thirdScore) thirdScore.value = '';
    this.updateResultsPodiumSelectors();
  },

  openSessionResultsModal(sessionId) {
    const sessions = db.getSessions();
    const session = sessions.find(s => s.id === sessionId);
    if (!session) return;

    if (!this.canManageSession(session)) {
      const friends = db.getFriends();
      const creator = friends.find(f => f.id === session.creatorId);
      const creatorName = creator ? creator.name : 'el organizador';
      alert(`Permiso restringido:\n\nSolo ${creatorName} (organizador de la partida) o el administrador del club pueden registrar o modificar el podio, los puntajes y la reseña.`);
      return;
    }

    const games = db.getGames();
    const game = games.find(g => g.id === session.gameId);
    const friends = db.getFriends();

    document.getElementById('results-session-id').value = sessionId;

    // Render game info header
    const infoContainer = document.getElementById('results-game-info');
    if (infoContainer) {
      const coverUrl = getSafeImageUrl(game?.image);
      let cleanTime = session.time || '19:30';
      if (cleanTime.includes('T')) cleanTime = cleanTime.split('T')[1].substring(0, 5);

      infoContainer.innerHTML = `
        <div class="w-12 h-14 rounded-xl overflow-hidden bg-slate-900 shrink-0 shadow-xs">
          ${coverUrl ? `<img src="${coverUrl}" alt="${game?.title || ''}" class="w-full h-full object-cover">` : `<div class="w-full h-full flex items-center justify-center text-brand-300"><i class="fa-solid fa-dice-d20"></i></div>`}
        </div>
        <div class="min-w-0 flex-1">
          <div class="text-[10px] text-brand-600 font-extrabold uppercase tracking-wide">Partida Registrada</div>
          <h4 class="font-black text-sm text-slate-900 truncate">${game?.title || 'Juego de mesa'}</h4>
          <p class="text-[11px] text-slate-500 font-medium">${session.date} • ${cleanTime} hrs • ${session.location || 'Club'}</p>
        </div>
      `;
    }

    // Candidatos: Asistentes a la mesa primero, más el resto de amigos registrados del club
    const rawAttendees = Array.isArray(session.attendees) ? session.attendees : [];
    const attendeeFriends = rawAttendees
      .filter(a => a && a.friendId)
      .map(a => friends.find(f => f.id === a.friendId))
      .filter(Boolean);

    const candidateList = [...attendeeFriends];
    friends.forEach(f => {
      if (!candidateList.some(c => c.id === f.id)) {
        candidateList.push(f);
      }
    });

    // Selectores de Podio: 1º, 2º y 3º lugar (iniciando en blanco limpio)
    const firstSelect = document.getElementById('results-first-place');
    const secondSelect = document.getElementById('results-second-place');
    const thirdSelect = document.getElementById('results-third-place');

    if (firstSelect) {
      firstSelect.innerHTML = `
        <option value="" ${!session.winnerId ? 'selected' : ''}>— Dejar en blanco / Seleccionar 1º Lugar —</option>
        ${candidateList.map(f => `<option value="${f.id}" ${session.winnerId === f.id ? 'selected' : ''}>🥇 ${f.name}</option>`).join('')}
      `;
      firstSelect.value = session.winnerId || '';
      if (!session.winnerId) firstSelect.selectedIndex = 0;
    }

    if (secondSelect) {
      secondSelect.innerHTML = `
        <option value="" ${!session.secondPlaceId ? 'selected' : ''}>— Dejar en blanco / Seleccionar 2º Lugar —</option>
        ${candidateList.map(f => `<option value="${f.id}" ${session.secondPlaceId === f.id ? 'selected' : ''}>🥈 ${f.name}</option>`).join('')}
      `;
      secondSelect.value = session.secondPlaceId || '';
      if (!session.secondPlaceId) secondSelect.selectedIndex = 0;
    }

    if (thirdSelect) {
      thirdSelect.innerHTML = `
        <option value="" ${!session.thirdPlaceId ? 'selected' : ''}>— Dejar en blanco / Seleccionar 3º Lugar —</option>
        ${candidateList.map(f => `<option value="${f.id}" ${session.thirdPlaceId === f.id ? 'selected' : ''}>🥉 ${f.name}</option>`).join('')}
      `;
      thirdSelect.value = session.thirdPlaceId || '';
      if (!session.thirdPlaceId) thirdSelect.selectedIndex = 0;
    }

    // Puntos obtenidos en la partida (puntos del juego / PV)
    const firstScoreInput = document.getElementById('results-first-score');
    if (firstScoreInput) firstScoreInput.value = session.firstPlaceScore || '';

    const secondScoreInput = document.getElementById('results-second-score');
    if (secondScoreInput) secondScoreInput.value = session.secondPlaceScore || '';

    const thirdScoreInput = document.getElementById('results-third-score');
    if (thirdScoreInput) thirdScoreInput.value = session.thirdPlaceScore || '';

    const coopScoreInput = document.getElementById('results-coop-score');
    if (coopScoreInput) coopScoreInput.value = session.coopScore || '';

    // Dificultad / peso coherente
    const weight = this.getSessionWeight(session, game);
    this.setResultsWeight(weight);

    if (session.coopOutcome) {
      this.setResultsCoopOutcome(session.coopOutcome);
    } else {
      this.setResultsCoopOutcome('win');
    }

    const notesInput = document.getElementById('results-notes');
    if (notesInput) {
      notesInput.value = session.resultNotes || '';
    }

    this.openModal('modal-session-results');
  },

  handleSaveSessionResults(event) {
    event.preventDefault();
    const sessionId = document.getElementById('results-session-id').value;
    const sessions = db.getSessions();
    const session = sessions.find(s => s.id === sessionId);
    if (!session) return;

    if (!this.canManageSession(session)) {
      alert('Permiso restringido: Solo el organizador de la partida o el administrador del club pueden guardar o modificar los resultados.');
      return;
    }

    const weight = document.getElementById('results-game-weight')?.value || 'medium';
    const notes = (document.getElementById('results-notes')?.value || '').trim();

    session.gameWeight = weight;
    if (notes) session.resultNotes = notes;
    else delete session.resultNotes;

    // Guardar puntos obtenidos en la partida (opcionales)
    const firstScore = (document.getElementById('results-first-score')?.value || '').trim();
    if (firstScore) session.firstPlaceScore = firstScore;
    else delete session.firstPlaceScore;

    const secondScore = (document.getElementById('results-second-score')?.value || '').trim();
    if (secondScore) session.secondPlaceScore = secondScore;
    else delete session.secondPlaceScore;

    const thirdScore = (document.getElementById('results-third-score')?.value || '').trim();
    if (thirdScore) session.thirdPlaceScore = thirdScore;
    else delete session.thirdPlaceScore;

    const coopScore = (document.getElementById('results-coop-score')?.value || '').trim();
    if (coopScore) session.coopScore = coopScore;
    else delete session.coopScore;

    if (weight === 'coop') {
      const outcome = document.getElementById('results-coop-outcome')?.value || 'win';
      session.coopOutcome = outcome;
      delete session.winnerId;
      delete session.secondPlaceId;
      delete session.thirdPlaceId;
    } else {
      const firstVal = document.getElementById('results-first-place')?.value;
      if (!firstVal) {
        alert('Por favor selecciona quién obtuvo el 1º Lugar (Campeón).');
        return;
      }

      const secondVal = document.getElementById('results-second-place')?.value || '';
      if (secondVal && secondVal === firstVal) {
        alert('El 2º Lugar no puede ser la misma persona que el 1º Lugar.');
        return;
      }

      const thirdVal = document.getElementById('results-third-place')?.value || '';
      if (thirdVal && (thirdVal === firstVal || (secondVal && thirdVal === secondVal))) {
        alert('El 3º Lugar no puede ser la misma persona que el 1º o 2º Lugar.');
        return;
      }

      session.winnerId = firstVal;
      if (secondVal) {
        session.secondPlaceId = secondVal;
      } else {
        delete session.secondPlaceId;
      }

      if (thirdVal) {
        session.thirdPlaceId = thirdVal;
      } else {
        delete session.thirdPlaceId;
      }
      delete session.coopOutcome;

      // Garantizar que los miembros del podio figuren como asistentes confirmados
      if (!Array.isArray(session.attendees)) session.attendees = [];
      [firstVal, secondVal, thirdVal].filter(Boolean).forEach(id => {
        const existing = session.attendees.find(a => a.friendId === id);
        if (existing) {
          existing.status = 'yes';
        } else {
          session.attendees.push({ friendId: id, status: 'yes' });
        }
      });
    }

    db.saveSessions(sessions);
    if (db.getGSheetUrl()) {
      db.pushToGoogleSheets();
    }

    this.closeModal('modal-session-results');
    this.renderSessions();
    this.renderGames();
    this.renderFriends();

    if (navigator.vibrate) navigator.vibrate([40, 60, 40]);

    if (confirm('¡Podio y Puntos Oficiales guardados con éxito!\n\n¿Deseas enviar el anuncio de celebración y podio a WhatsApp ahora?')) {
      this.shareWinnerToWhatsapp(sessionId);
    }
  },

  /* ======================================================== */
  /* WHATSAPP SHARING ENHANCEMENTS */
  /* ======================================================== */
  shareWinnerToWhatsapp(sessionId) {
    const sessions = db.getSessions();
    const session = sessions.find(s => s.id === sessionId);
    if (!session) return;

    const games = db.getGames();
    const game = games.find(g => g.id === session.gameId);
    const friends = db.getFriends();
    const shareUrl = this.getShareUrl();

    const weight = this.getSessionWeight(session, game);
    const pts = this.getWeightPoints(weight);
    const isCoop = weight === 'coop';
    const weightLabel = weight === 'heavy' ? '🐘 Pesado (2-4h)' : weight === 'light' ? '🐰 Ligero / Party' : weight === 'coop' ? '🤝 Cooperativo' : '🦊 Mediano';

    let msg = '';

    if (isCoop) {
      const isWin = session.coopOutcome !== 'loss';
      const attendees = Array.isArray(session.attendees) ? session.attendees.filter(a => a.status === 'yes') : [];
      const teamNames = attendees
        .map(a => friends.find(f => f.id === a.friendId)?.name?.split(' ')[0])
        .filter(Boolean)
        .join(', ');

      msg = `🤝 *¡MISIÓN COOPERATIVA EN EL CLUB!* 🤝%0A%0A` +
        `🔥 *Juego:* *${game?.title || 'Juego de mesa'}* (${weightLabel})%0A` +
        `🎯 *Resultado:* ${isWin ? `🏆 *¡VICTORIA DEL EQUIPO!* ${session.coopScore ? `(${session.coopScore}) ` : ''}(+8 pts c/u)` : `💀 *¡DERROTA ANTE EL JUEGO!* ${session.coopScore ? `(${session.coopScore}) ` : ''}(+2 pts c/u por participar)`}%0A` +
        `📅 *Fecha:* ${session.date}%0A` +
        (teamNames ? `👥 *Escuadrón en mesa:* ${teamNames}%0A` : '') +
        (session.resultNotes ? `💬 *Crónica:* "${session.resultNotes}"%0A%0A` : '%0A') +
        `🎖️ _¡Los Puntos de Liga ya están actualizados en el Salón de la Fama!_%0A%0A` +
        `📲 *Revisa el ranking completo aquí:*%0A${encodeURIComponent(shareUrl)}`;
    } else {
      const winner = friends.find(f => f.id === session.winnerId);
      if (!winner) return;

      const second = session.secondPlaceId ? friends.find(f => f.id === session.secondPlaceId) : null;
      const third = session.thirdPlaceId ? friends.find(f => f.id === session.thirdPlaceId) : null;

      const attendees = Array.isArray(session.attendees) ? session.attendees.filter(a => a.status === 'yes') : [];
      const otherAttendees = attendees
        .filter(a => a.friendId !== session.winnerId && a.friendId !== session.secondPlaceId && a.friendId !== session.thirdPlaceId)
        .map(a => friends.find(f => f.id === a.friendId)?.name?.split(' ')[0])
        .filter(Boolean)
        .join(', ');

      const firstScoreTxt = session.firstPlaceScore ? ` (${session.firstPlaceScore} pts en partida)` : '';
      const secondScoreTxt = session.secondPlaceScore ? ` (${session.secondPlaceScore} pts en partida)` : '';
      const thirdScoreTxt = session.thirdPlaceScore ? ` (${session.thirdPlaceScore} pts en partida)` : '';

      msg = `🏆👑 *¡HABEMUS PODIO OFICIAL EN EL CLUB!* 👑🏆%0A%0A` +
        `🔥 *Juego:* *${game?.title || 'Juego de mesa'}* (${weightLabel})%0A` +
        `🥇 *1º Lugar (Campeón):* *${winner.name}*${firstScoreTxt} (+${pts.first} pts de liga)%0A` +
        (second ? `🥈 *2º Lugar:* ${second.name}${secondScoreTxt} (+${pts.second} pts de liga)%0A` : '') +
        (third ? `🥉 *3º Lugar:* ${third.name}${thirdScoreTxt} (+${pts.third} pts de liga)%0A` : '') +
        `📅 *Fecha:* ${session.date}%0A` +
        (otherAttendees ? `👥 *Participantes:* ${otherAttendees} (+${pts.part} pts c/u por participación)%0A` : '') +
        (session.resultNotes ? `💬 *Crónica:* "${session.resultNotes}"%0A%0A` : '%0A') +
        `🎖️ _¡Los Puntos de Liga ya están registrados en el Salón de la Fama del Club!_%0A%0A` +
        `📲 *Revisa el ranking actualizado aquí:*%0A${encodeURIComponent(shareUrl)}`;
    }

    window.open(`https://api.whatsapp.com/send?text=${msg}`, '_blank');
  },

  shareLeaderboardToWhatsapp() {
    const friends = db.getFriends();
    const shareUrl = this.getShareUrl();

    const ranked = friends.map(f => {
      const stats = this.getPlayerClubStats(f.id);
      return {
        name: f.name,
        points: stats.points,
        wins: stats.wins,
        first: stats.firstPlaces,
        second: stats.secondPlaces,
        third: stats.thirdPlaces,
        attended: stats.attended
      };
    }).sort((a, b) => b.points - a.points || b.wins - a.wins || b.attended - a.attended);

    const medals = ['🥇', '🥈', '🥉', '4️⃣', '5️⃣', '6️⃣', '7️⃣', '8️⃣', '9️⃣', '🔟'];

    let rows = ranked.map((r, i) => {
      const medal = medals[i] || '🎖️';
      return `${medal} *${r.name}* - *${r.points} pts* (${r.wins} vict. • 🥈x${r.second} • 🥉x${r.third})`;
    }).join('%0A');

    let msg = `🏆 *SALÓN DE LA FAMA - TABLA DE POSICIONES* 🏆%0A%0A` +
      `Así va la Liga de Juegos de Mesa del Club:%0A%0A` +
      rows + `%0A%0A` +
      `⚔️ ¿Quién desafiará la cima en el próximo encuentro?%0A%0A` +
      `📲 *Entra al club para organizar la revancha:*%0A${encodeURIComponent(shareUrl)}`;

    window.open(`https://api.whatsapp.com/send?text=${msg}`, '_blank');
  },

  shareGamePollToWhatsapp() {
    const games = db.getGames();
    if (games.length === 0) {
      alert('Aún no hay juegos en la ludoteca para proponer.');
      return;
    }
    const shareUrl = this.getShareUrl();

    const numberEmojis = ['1️⃣', '2️⃣', '3️⃣', '4️⃣', '5️⃣', '6️⃣', '7️⃣', '8️⃣', '9️⃣', '🔟'];
    const gameList = games.slice(0, 10).map((g, i) => {
      const num = numberEmojis[i] || `[${i+1}]`;
      return `${num} *${g.title}* (${g.minPlayers}-${g.maxPlayers} jug. • ~${g.durationMin}m)`;
    }).join('%0A');

    let msg = `🎲 *¿A QUÉ JUGAMOS ESTE FIN DE SEMANA?* 🎲%0A%0A` +
      `Vota con el número de tu juego favorito respondiendo a este mensaje:%0A%0A` +
      gameList + `%0A%0A` +
      `👇 ¡El juego más votado va a la mesa!%0A%0A` +
      `📲 *Revisa la ludoteca completa y las fichas aquí:*%0A${encodeURIComponent(shareUrl)}`;

    window.open(`https://api.whatsapp.com/send?text=${msg}`, '_blank');
  },

  pendingNewGameId: null,

  openNewGameSuccessModal(gameId) {
    this.pendingNewGameId = gameId;
    const games = db.getGames();
    const game = games.find(g => g.id === gameId);
    if (!game) return;

    const friends = db.getFriends();
    const owner = friends.find(f => f.id === game.ownerId) || { name: 'Comunitario' };
    const coverUrl = getSafeImageUrl(game.image);

    const container = document.getElementById('new-game-success-content');
    if (container) {
      container.innerHTML = `
        <div class="bg-gradient-to-r from-brand-50 to-indigo-50 border border-brand-200 p-3.5 rounded-2xl flex items-center gap-3">
          <div class="w-14 h-16 rounded-xl overflow-hidden bg-slate-900 shrink-0 shadow-xs border border-brand-200">
            ${coverUrl ? `<img src="${coverUrl}" alt="${game.title}" class="w-full h-full object-cover">` : `<div class="w-full h-full flex items-center justify-center text-brand-400 text-lg"><i class="fa-solid fa-dice-d20"></i></div>`}
          </div>
          <div class="min-w-0 flex-1">
            <span class="text-[9px] font-black uppercase tracking-wider text-brand-700 bg-brand-100/70 px-2 py-0.5 rounded-full">Ludoteca del Club</span>
            <h4 class="font-black text-sm text-slate-900 truncate mt-1">${game.title}</h4>
            <p class="text-[11px] text-slate-500 font-medium">Aportado por <strong>${owner.name}</strong> • ${game.minPlayers}-${game.maxPlayers} jug. • ~${game.durationMin}m</p>
          </div>
        </div>

        <div class="p-3.5 bg-amber-50 border border-amber-200 rounded-2xl text-xs text-amber-950 space-y-1.5">
          <div class="font-black flex items-center gap-1.5 text-amber-900 text-xs">
            <i class="fa-solid fa-bullhorn text-amber-600"></i>
            <span>«🎉 ¡${game.title} fue agregado con éxito a la Ludoteca!</span>
          </div>
          <p class="text-[11px] text-amber-900 font-medium leading-relaxed">
            ¿Deseas compartir la novedad en el Grupo de WhatsApp para que todos lo conozcan y coordinen una fecha para estrenarlo?»
          </p>
        </div>
      `;
    }

    this.openModal('modal-new-game-success');
  },

  async confirmShareNewGame() {
    const gId = this.pendingNewGameId;
    this.closeModal('modal-new-game-success');
    if (gId) {
      await this.shareNewGameToWhatsapp(gId);
    }
  },

  async shareNewGameToWhatsapp(gameId) {
    const games = db.getGames();
    const game = games.find(g => g.id === gameId);
    if (!game) return;

    const friends = db.getFriends();
    const owner = friends.find(f => f.id === game.ownerId) || { name: 'Comunitario' };
    const shareUrl = this.getShareUrl();

    // Extracto limpio y conciso de la reseña
    let reviewSnippet = (game.description || '').trim();
    if (reviewSnippet.length > 250) {
      reviewSnippet = reviewSnippet.substring(0, 250).trim() + '...';
    }

    const safeCoverUrl = getSafeImageUrl(game.image);

    // Texto con formato limpio y emojis para WhatsApp
    const baseLines = [
      '🎲✨ ¡NUEVO JUEGO EN LA LUDOTECA DEL CLUB! ✨🎲',
      '',
      `🔥 Juego: *${game.title}*`,
      `👤 Aportado por: ${owner.name}`,
      `👥 Jugadores: ${game.minPlayers} - ${game.maxPlayers} jugadores`,
      `⏳ Duración: ~${game.durationMin} min`,
      game.summary ? `💡 Sinopsis: *${game.summary}*` : '',
      reviewSnippet ? `📖 Reseña Temática:\n"${reviewSnippet}"` : '',
      '',
      '🎯 ¿Quién se anima a estrenarlo o aprender a jugarlo?',
      '📲 ¡Revisa la ficha completa y propón la primera partida aquí!:',
      shareUrl
    ].filter(l => l !== null && l !== undefined && l !== '');

    // 1. Intentar convertir la imagen a un archivo real para compartir nativo (WhatsApp con foto adjunta)
    let imageFile = null;
    if (safeCoverUrl) {
      try {
        let fetchTarget = safeCoverUrl;
        if (!safeCoverUrl.startsWith('data:') && !safeCoverUrl.includes('wsrv.nl')) {
          fetchTarget = `https://wsrv.nl/?url=${encodeURIComponent(safeCoverUrl)}&w=800&output=jpg`;
        }
        const imgRes = await fetch(fetchTarget);
        if (imgRes.ok) {
          const imgBlob = await imgRes.blob();
          const cleanName = (game.title || 'juego').replace(/[^a-zA-Z0-9]/g, '_');
          imageFile = new File([imgBlob], `${cleanName}.jpg`, { type: 'image/jpeg' });
        }
      } catch (err) {
        console.warn('No se pudo convertir la imagen para compartir:', err);
      }
    }

    // 2. Método Principal en Celulares: Web Share API con archivo de foto adjunto
    // Al enviar el archivo, WhatsApp abre la pantalla de envío con la FOTO real y el texto como pie de foto
    if (imageFile && navigator.canShare && navigator.canShare({ files: [imageFile] })) {
      try {
        await navigator.share({
          files: [imageFile],
          title: `Nuevo Juego: ${game.title}`,
          text: baseLines.join('\n')
        });
        return;
      } catch (shareErr) {
        if (shareErr.name === 'AbortError') return;
        console.warn('Fallo en navigator.share con imagen, usando fallback:', shareErr);
      }
    }

    // 3. Fallback (PC o navegadores sin Web Share de archivos):
    // Incluir enlace de la portada para que WhatsApp genere la tarjeta visual de previsualización
    const fallbackLines = [...baseLines];
    if (safeCoverUrl && !safeCoverUrl.startsWith('data:')) {
      const idx = fallbackLines.findIndex(l => l.startsWith('🎯'));
      if (idx !== -1) {
        fallbackLines.splice(idx, 0, `🖼️ Portada oficial:\n${safeCoverUrl}`, '');
      } else {
        fallbackLines.push(`🖼️ Portada oficial:\n${safeCoverUrl}`);
      }
    }

    // Opcional en PC: si es posible, copiar también la imagen al portapapeles para facilitar pegar con Ctrl+V
    if (imageFile && navigator.clipboard && window.ClipboardItem) {
      try {
        const pngBlob = await this._convertBlobToPng(imageFile);
        if (pngBlob) {
          await navigator.clipboard.write([new ClipboardItem({ 'image/png': pngBlob })]);
        }
      } catch(e) {}
    }

    const fullMsg = fallbackLines.join('\n');
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(fullMsg)}`, '_blank');
  },

  _convertBlobToPng(blob) {
    return new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      const url = URL.createObjectURL(blob);
      img.onload = () => {
        try {
          const canvas = document.createElement('canvas');
          canvas.width = img.width;
          canvas.height = img.height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0);
          canvas.toBlob((b) => {
            URL.revokeObjectURL(url);
            resolve(b);
          }, 'image/png');
        } catch(e) {
          URL.revokeObjectURL(url);
          resolve(null);
        }
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        resolve(null);
      };
      img.src = url;
    });
  },

  /* GAMES (LUDOTECA) */
  restoreDefaultGames() {
    // 1. Limpiar lista negra de eliminados para que ningún juego quede oculto
    localStorage.removeItem('bg_deleted_games');

    // 2. Obtener respaldo o base
    let recovered = [];
    try {
      const bkp = localStorage.getItem('bg_games_backup');
      if (bkp) recovered = JSON.parse(bkp);
    } catch(e) {}

    let current = [];
    try {
      const curr = localStorage.getItem('bg_games');
      if (curr) current = JSON.parse(curr);
    } catch(e) {}

    // 3. Unir juegos por ID conservando todos los datos
    const map = new Map();
    DEFAULT_GAMES.forEach(g => map.set(g.id, { ...g }));
    if (Array.isArray(recovered)) {
      recovered.forEach(g => { if (g && g.id) map.set(g.id, { ...(map.get(g.id) || {}), ...g }); });
    }
    if (Array.isArray(current)) {
      current.forEach(g => { if (g && g.id) map.set(g.id, { ...(map.get(g.id) || {}), ...g }); });
    }

    // 4. Resucitar cualquier juego referenciado en partidas guardadas (Sessions)
    const sessions = db.getSessions() || [];
    sessions.forEach(s => {
      if (s && s.gameId && !map.has(s.gameId)) {
        const cleanNotes = (s.notes || '').toLowerCase();
        const foundCat = POPULAR_GAMES_CATALOG.find(cat => 
          cat.names.some(n => cleanNotes.includes(n)) || 
          (s.location && s.location.toLowerCase().includes(cat.title.toLowerCase()))
        );
        if (foundCat) {
          map.set(s.gameId, {
            id: s.gameId,
            title: foundCat.title,
            summary: foundCat.description ? foundCat.description.split('.')[0] + '.' : '',
            minPlayers: foundCat.minPlayers,
            maxPlayers: foundCat.maxPlayers,
            durationMin: foundCat.durationMin,
            ownerId: s.creatorId || 'u1',
            image: getSafeImageUrl(foundCat.image),
            description: foundCat.description,
            createdAt: new Date().toISOString()
          });
        }
      }
    });

    const allGames = Array.from(map.values());
    db.saveGames(allGames);
    this.populateModalSelects();
    this.renderGames();
    this.renderSessions();

    if (db.getGSheetUrl()) {
      db.pushToGoogleSheets();
    }

    alert(`✅ ¡Ludoteca restaurada con éxito! Se recuperaron ${allGames.length} juegos.`);
  },

  setPlayerFilter(val) {
    this.activePlayerFilter = val;
    document.querySelectorAll('.filter-chip').forEach(btn => {
      btn.className = 'filter-chip px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap bg-white text-slate-600 border border-slate-200';
    });

    const activeBtn = document.getElementById(val ? `chip-${val}` : 'chip-all');
    if (activeBtn) {
      activeBtn.className = 'filter-chip px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap bg-brand-600 text-white shadow-sm';
    }

    this.renderGames();
  },

  renderGames() {
    const games = db.getGames();
    const friends = db.getFriends();
    const sessions = db.getSessions();
    const todayStr = new Date().toISOString().split('T')[0];
    const search = (document.getElementById('filter-game-search')?.value || '').toLowerCase();
    const filter = this.activePlayerFilter;

    const filtered = games.filter(g => {
      const matchSearch = g.title.toLowerCase().includes(search) || (g.description && g.description.toLowerCase().includes(search));
      const isRecent = this.isGameRecent(g);
      let matchPlayers = true;
      if (filter === 'recent') matchPlayers = isRecent;
      if (filter === '2') matchPlayers = g.minPlayers <= 2;
      if (filter === '4') matchPlayers = g.minPlayers <= 4 && g.maxPlayers >= 4;
      if (filter === '5') matchPlayers = g.maxPlayers >= 5;
      if (filter === '6') matchPlayers = g.maxPlayers >= 6;
      return matchSearch && matchPlayers;
    });

    const container = document.getElementById('games-container');
    if (filtered.length === 0) {
      if (games.length === 0) {
        container.innerHTML = `
          <div class="text-center py-8 px-4 bg-white rounded-2xl border border-dashed border-slate-300 space-y-3">
            <div class="w-12 h-12 mx-auto rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center text-xl shadow-2xs">
              <i class="fa-solid fa-dice-d20"></i>
            </div>
            <div>
              <h4 class="font-black text-sm text-slate-800">Ludoteca lista para restaurar</h4>
              <p class="text-xs text-slate-500 mt-1 max-w-xs mx-auto">No hay juegos cargados en este momento. Puedes recuperarlos con un solo toque desde el catálogo oficial y respaldos.</p>
            </div>
            <button onclick="app.restoreDefaultGames()" class="px-4 py-2.5 bg-brand-600 active:bg-brand-700 text-white font-bold text-xs rounded-xl shadow-xs inline-flex items-center gap-2 transition-transform active:scale-95">
              <i class="fa-solid fa-clock-rotate-left"></i>
              <span>Restaurar Juegos de la Ludoteca</span>
            </button>
          </div>
        `;
      } else {
        container.innerHTML = `
          <div class="text-center py-8 bg-white rounded-2xl border border-dashed border-slate-300">
            <p class="text-xs text-slate-500 font-medium">No se encontraron juegos con esos filtros.</p>
          </div>
        `;
      }
      return;
    }

    container.innerHTML = filtered.map(game => {
      const owner = friends.find(f => f.id === game.ownerId) || { name: 'Comunitario' };
      const coverHtml = this.getGameCoverHtml(game, 'card');
      const descSnippet = game.summary || game.description || 'Sin reseña registrada. Toca modificar para agregar una.';
      const timesPlayed = sessions.filter(s => s.gameId === game.id && Boolean(s.winnerId || (s.gameWeight === 'coop' && s.coopOutcome))).length;
      const canEdit = this.canEditGame(game);
      const isRecent = this.isGameRecent(game);

      return `
        <div class="bg-white rounded-2xl border border-slate-200/90 p-3.5 shadow-xs flex gap-3.5 hover:shadow-sm transition-all ${isRecent ? 'ring-1 ring-amber-300/80 bg-gradient-to-r from-amber-50/20 to-white' : ''}">
          <!-- Game Cover Art (Clickable) -->
          ${coverHtml}

          <!-- Game Info & Actions -->
          <div class="flex-1 min-w-0 flex flex-col justify-between">
            <div>
              <!-- Title & Owner -->
              <div class="flex items-start justify-between gap-1.5">
                <div class="min-w-0 flex items-center gap-1.5 flex-wrap">
                  <h3 onclick="app.showGameDetail('${game.id}')" class="font-bold text-sm text-slate-900 hover:text-brand-600 cursor-pointer truncate" title="Ver reseña">
                    ${game.title}
                  </h3>
                  ${isRecent ? `<span class="shrink-0 text-[8.5px] font-black text-amber-800 bg-amber-100 border border-amber-300 px-1.5 py-0.2 rounded-full shadow-2xs">✨ ¡Nuevo!</span>` : ''}
                </div>
                <span class="text-[10px] text-slate-400 font-medium shrink-0 bg-slate-50 border border-slate-100 px-1.5 py-0.5 rounded-md whitespace-nowrap">
                  De ${owner.name.split(' ')[0]}
                </span>
              </div>

              <!-- Badges de Datos: Jugadores, Duración y Partidas (Fila propia con espacio completo, nunca se distorsiona) -->
              <div class="flex items-center gap-1.5 mt-1 text-[10px] font-bold overflow-x-auto no-scrollbar py-0.5">
                <span class="text-brand-700 bg-brand-50 border border-brand-100 px-2 py-0.5 rounded-md whitespace-nowrap shrink-0 flex items-center gap-1">
                  <i class="fa-solid fa-users text-[9px] text-brand-600"></i>
                  <span>${game.minPlayers}-${game.maxPlayers} jug.</span>
                </span>
                <span class="text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md whitespace-nowrap shrink-0 flex items-center gap-1">
                  <i class="fa-solid fa-stopwatch text-[9px] text-slate-500"></i>
                  <span>~${game.durationMin}m</span>
                </span>
                <span class="text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-md whitespace-nowrap shrink-0 flex items-center gap-1">
                  <i class="fa-solid fa-gamepad text-[9px]"></i>
                  <span>${timesPlayed} ${timesPlayed === 1 ? 'partida' : 'partidas'}</span>
                </span>
              </div>

              <!-- Description / Reseña Snippet -->
              <p onclick="app.showGameDetail('${game.id}')" class="text-[11px] text-slate-600 line-clamp-2 mt-1.5 leading-snug cursor-pointer">
                ${descSnippet}
              </p>
            </div>

            <!-- Fila Inferior: Enlace de reseña a la izquierda y Botones de acción a la derecha -->
            <div class="flex items-center justify-between pt-2 mt-1.5 border-t border-slate-100 gap-2">
              <button onclick="app.showGameDetail('${game.id}')" class="text-[10px] font-bold text-brand-600 hover:underline inline-flex items-center gap-1 shrink-0">
                <span>Ver reseña</span>
                <i class="fa-solid fa-arrow-right text-[8px]"></i>
              </button>

              <!-- Quick Action Buttons -->
              <div class="flex items-center gap-1.5 shrink-0">
                ${canEdit ? `
                <button onclick="app.editGame('${game.id}')" title="Modificar / Editar juego" class="w-7 h-7 rounded-lg bg-slate-100 active:bg-slate-200 text-slate-600 hover:text-brand-600 flex items-center justify-center text-xs transition-colors shrink-0">
                  <i class="fa-solid fa-pen"></i>
                </button>
                <button onclick="app.deleteGame('${game.id}')" title="Eliminar juego" class="w-7 h-7 rounded-lg bg-slate-100 active:bg-rose-100 text-slate-400 hover:text-rose-600 flex items-center justify-center text-xs transition-colors shrink-0">
                  <i class="fa-solid fa-trash-can"></i>
                </button>
                ` : ''}
                ${isRecent ? `
                <button onclick="app.shareNewGameToWhatsapp('${game.id}')" title="Avisar en WhatsApp del Club" class="w-7 h-7 rounded-lg bg-emerald-50 hover:bg-emerald-100 active:bg-emerald-200 text-emerald-700 flex items-center justify-center text-xs transition-colors shrink-0">
                  <i class="fa-brands fa-whatsapp text-xs"></i>
                </button>
                ` : ''}
                <button onclick="app.quickScheduleGame('${game.id}')" title="Programar partida" class="px-2.5 py-1 rounded-lg bg-brand-50 active:bg-brand-100 text-brand-700 font-bold text-xs flex items-center gap-1 transition-colors shrink-0 whitespace-nowrap">
                  <i class="fa-solid fa-calendar-plus text-[10px]"></i>
                  <span>Jugar</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      `;
    }).join('');
  },

  handleCreateOrUpdateGame(event) {
    event.preventDefault();
    const editId = document.getElementById('game-edit-id').value;
    const magicQuery = document.getElementById('game-magic-query')?.value?.trim() || '';
    let title = document.getElementById('game-title').value.trim();
    if (!title && magicQuery) {
      title = magicQuery;
    }
    if (!title) {
      alert('Por favor escribe el nombre completo del juego.');
      const queryEl = document.getElementById('game-magic-query');
      if (queryEl) queryEl.focus();
      return;
    }

    const summary = (document.getElementById('game-summary')?.value || '').trim();
    const minPlayers = parseInt(document.getElementById('game-min').value) || 2;
    const maxPlayers = parseInt(document.getElementById('game-max').value) || 4;
    const durationMin = parseInt(document.getElementById('game-duration').value) || 60;
    const ownerId = document.getElementById('game-owner-id').value;
    let image = document.getElementById('game-image').value.trim();
    let description = document.getElementById('game-desc').value.trim();

    // If image is empty, check if we have a match in the popular catalog
    if (!image) {
      const cleanTitle = title.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
      const match = POPULAR_GAMES_CATALOG.find(cat => 
        cat.names.some(n => cleanTitle.includes(n) || n.includes(cleanTitle))
      );
      if (match) {
        image = match.image;
        if (!description) description = match.description;
      }
    }

    // Sanitize image URL to use WordPress Photon edge CDN
    image = getSafeImageUrl(image);

    let games = db.getGames();
    let createdGameId = null;

    if (editId) {
      // Modificar existente
      const idx = games.findIndex(g => g.id === editId);
      if (idx !== -1) {
        games[idx] = {
          ...games[idx],
          title,
          summary: summary || games[idx].summary || '',
          minPlayers,
          maxPlayers,
          durationMin,
          ownerId,
          image: image || games[idx].image,
          description: description || games[idx].description
        };
      }
    } else {
      // Crear nuevo
      const newGame = {
        id: 'g_' + Date.now(),
        title,
        summary,
        minPlayers,
        maxPlayers,
        durationMin,
        ownerId,
        image,
        description,
        createdAt: new Date().toISOString()
      };
      games.unshift(newGame);
      createdGameId = newGame.id;
    }

    // Limpiar de lista de eliminados si se vuelve a crear o editar
    try {
      let deleted = JSON.parse(localStorage.getItem('bg_deleted_games') || '[]');
      const cleanT = title.trim().toLowerCase();
      deleted = deleted.filter(d => d !== editId && d !== cleanT);
      localStorage.setItem('bg_deleted_games', JSON.stringify(deleted));
    } catch(e) {}

    db.saveGames(games);
    if (db.getGSheetUrl()) {
      db.pushToGoogleSheets();
    }

    this.closeModal('modal-game');
    document.getElementById('form-new-game').reset();
    document.getElementById('game-edit-id').value = '';
    const heading = document.getElementById('modal-game-heading');
    if (heading) heading.textContent = 'Registrar Juego';
    const label = document.getElementById('btn-save-game-label');
    if (label) label.textContent = 'Guardar en Ludoteca';

    const queryInput = document.getElementById('game-magic-query');
    if (queryInput) queryInput.value = '';
    const summaryInput = document.getElementById('game-summary');
    if (summaryInput) summaryInput.value = '';
    const fb = document.getElementById('magic-feedback');
    if (fb) fb.classList.add('hidden');
    const prevBox = document.getElementById('game-image-preview-box');
    if (prevBox) prevBox.classList.add('hidden');

    this.populateModalSelects();
    this.renderGames();
    this.renderSessions();

    // Apartado de aviso inmediato para WhatsApp al agregar un nuevo juego a la ludoteca
    if (!editId && createdGameId) {
      this.openNewGameSuccessModal(createdGameId);
    }
  },

  quickScheduleGame(gameId) {
    this.openModal('modal-session');
    document.getElementById('session-game-id').value = gameId;
  },

  /* FRIENDS */
  populateFriendColorSelect(selectedFigureOrColor = null, currentFriendId = null) {
    const select = document.getElementById('friend-color');
    if (!select) return;
    const friends = db.getFriends();

    select.innerHTML = BOARD_GAME_FIGURES.map(fig => {
      const takenFriend = friends.find(f => f.id !== currentFriendId && (f.figure === fig.id || f.color === fig.color));
      const isSelected = selectedFigureOrColor ? (fig.id === selectedFigureOrColor || fig.color === selectedFigureOrColor) : false;

      if (takenFriend) {
        const tName = takenFriend.name ? String(takenFriend.name).trim().split(' ')[0] : 'Amigo';
        return `<option value="${fig.id}" disabled class="text-slate-400 bg-slate-100">${fig.name} (En uso por ${tName})</option>`;
      }
      return `<option value="${fig.id}" ${isSelected ? 'selected' : ''}>${fig.name}</option>`;
    }).join('');

    const isCurrentTaken = friends.some(f => f.id !== currentFriendId && (f.figure === selectedFigureOrColor || f.color === selectedFigureOrColor));
    if (!selectedFigureOrColor || isCurrentTaken) {
      const firstAvailable = BOARD_GAME_FIGURES.find(fig => !friends.some(f => f.id !== currentFriendId && (f.figure === fig.id || f.color === fig.color)));
      if (firstAvailable) select.value = firstAvailable.id;
    } else {
      select.value = selectedFigureOrColor;
    }
  },

  renderFriends() {
    const friends = db.getFriends();
    const games = db.getGames();
    const sessions = db.getSessions();
    const container = document.getElementById('friends-container');
    if (!container) return;

    if (friends.length === 0) {
      container.innerHTML = `
        <div class="text-center py-10 px-4 bg-white rounded-2xl border border-dashed border-slate-300">
          <i class="fa-solid fa-users text-3xl text-slate-300 mb-2"></i>
          <h4 class="font-bold text-xs text-slate-700">No hay amigos registrados</h4>
          <p class="text-[11px] text-slate-400 mt-0.5">Agrega a los miembros de tu grupo de juegos.</p>
          <button onclick="app.openNewFriendModal()" class="mt-3 px-3.5 py-2 bg-brand-600 text-white rounded-xl text-xs font-bold">
            + Agregar Amigo
          </button>
        </div>
      `;
      return;
    }

    const friendsWithStats = friends.map(f => {
      const owned = games.filter(g => g.ownerId === f.id).length;
      const stats = this.getPlayerClubStats(f.id);
      return { ...f, owned, ...stats };
    });

    // Sort primarily by Liga points descending, then wins, then winRate, then attended
    const rankedFriends = [...friendsWithStats].sort((a, b) => b.points - a.points || b.wins - a.wins || b.winRate - a.winRate || b.attended - a.attended);
    const hasAnyActivity = rankedFriends.some(f => f.points > 0 || f.attended > 0 || f.wins > 0);

    let podiumHtml = '';
    if (hasAnyActivity) {
      const top1 = rankedFriends[0];
      const top2 = rankedFriends.length > 1 ? rankedFriends[1] : null;
      const top3 = rankedFriends.length > 2 ? rankedFriends[2] : null;

      podiumHtml = `
        <div class="bg-gradient-to-br from-amber-500 via-amber-600 to-yellow-600 rounded-3xl p-4 text-white shadow-md space-y-3 mb-2">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2">
              <i class="fa-solid fa-trophy text-amber-200 text-base"></i>
              <h3 class="font-black text-sm uppercase tracking-wider text-amber-100">Salón de la Fama del Club</h3>
            </div>
            <button onclick="app.shareLeaderboardToWhatsapp()" class="px-2.5 py-1 bg-white/20 hover:bg-white/30 active:bg-white/40 backdrop-blur-md rounded-xl text-[10px] font-black flex items-center gap-1 transition-colors">
              <i class="fa-brands fa-whatsapp"></i> Compartir
            </button>
          </div>

          <div class="grid grid-cols-3 gap-2 items-end pt-1">
            <!-- 2nd Place -->
            <div class="bg-white/15 backdrop-blur-md rounded-2xl p-2.5 flex flex-col items-center text-center">
              <span class="text-xs font-black text-slate-200">🥈 2º</span>
              <div class="my-1.5">${top2 ? getMeepleSvg(top2, 24) : '—'}</div>
              <div class="font-extrabold text-xs truncate w-full">${top2 ? top2.name.split(' ')[0] : '—'}</div>
              <div class="text-[12px] text-amber-200 font-black">${top2 ? `${top2.points} pts` : '0 pts'}</div>
              <div class="text-[9px] text-amber-100/80 font-bold">${top2 ? `${top2.wins} vict.` : ''}</div>
            </div>

            <!-- 1st Place (Champion) -->
            <div class="bg-white/25 backdrop-blur-md rounded-2xl p-3 flex flex-col items-center text-center -translate-y-1 ring-2 ring-amber-300 shadow-md">
              <div class="text-amber-200 text-sm leading-none mb-0.5"><i class="fa-solid fa-crown animate-pulse"></i></div>
              <span class="text-xs font-black text-amber-100">🥇 1º</span>
              <div class="my-1.5 scale-110">${top1 ? getMeepleSvg(top1, 28) : '—'}</div>
              <div class="font-black text-xs truncate w-full">${top1 ? top1.name.split(' ')[0] : '—'}</div>
              <div class="text-[14px] text-amber-100 font-black">${top1 ? `${top1.points} pts` : '0 pts'}</div>
              <div class="text-[9.5px] text-amber-200 font-bold">${top1 ? `${top1.wins} victorias` : ''}</div>
            </div>

            <!-- 3rd Place -->
            <div class="bg-white/15 backdrop-blur-md rounded-2xl p-2.5 flex flex-col items-center text-center">
              <span class="text-xs font-black text-amber-200/90">🥉 3º</span>
              <div class="my-1.5">${top3 ? getMeepleSvg(top3, 24) : '—'}</div>
              <div class="font-extrabold text-xs truncate w-full">${top3 ? top3.name.split(' ')[0] : '—'}</div>
              <div class="text-[12px] text-amber-200 font-black">${top3 ? `${top3.points} pts` : '0 pts'}</div>
              <div class="text-[9px] text-amber-100/80 font-bold">${top3 ? `${top3.wins} vict.` : ''}</div>
            </div>
          </div>
        </div>
      `;
    }

    const cardsHtml = rankedFriends.map((f, idx) => {
      const isMe = f.id === this.currentUserId;

      return `
        <div class="bg-white rounded-2xl border border-slate-200 p-3.5 shadow-2xs flex items-center justify-between gap-3">
          <div class="flex items-center gap-3 min-w-0 flex-1">
            <div class="w-10 h-10 rounded-2xl bg-slate-50 border border-slate-200 shadow-2xs flex items-center justify-center shrink-0 relative">
              ${getMeepleSvg(f, 24)}
              ${idx < 3 && f.points > 0 ? `
                <span class="absolute -top-1.5 -left-1.5 text-xs">
                  ${idx === 0 ? '🥇' : idx === 1 ? '🥈' : '🥉'}
                </span>
              ` : ''}
            </div>
            <div class="min-w-0 flex-1">
              <div class="flex items-center gap-1.5">
                <h4 class="font-bold text-xs text-slate-900 truncate">${f.name}</h4>
                ${isMe ? '<span class="text-[9px] font-extrabold bg-brand-100 text-brand-700 px-1.5 py-0.5 rounded-full shrink-0">Tú</span>' : ''}
              </div>
              <div class="flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-0.5 text-[10px] text-slate-500">
                <span class="font-black text-amber-700 bg-amber-50 px-1.5 py-0.2 rounded-md border border-amber-200"><i class="fa-solid fa-trophy text-[9px] text-amber-500"></i> ${f.points} pts</span>
                <span>•</span>
                <span class="font-bold text-slate-700"><i class="fa-solid fa-crown text-[9px] text-amber-500"></i> ${f.wins} vict.</span>
                <span>•</span>
                <span><i class="fa-solid fa-calendar-check text-[9px] text-slate-400"></i> ${f.attended} part.</span>
                ${f.secondPlaces > 0 || f.thirdPlaces > 0 ? `
                <span>•</span>
                <span class="text-slate-400">🥈x${f.secondPlaces} 🥉x${f.thirdPlaces}</span>
                ` : ''}
              </div>
            </div>
          </div>

          <div class="flex items-center gap-1.5 shrink-0">
            <button onclick="app.openEditFriendModal('${f.id}')" title="Modificar nombre o color" class="w-8 h-8 rounded-xl bg-slate-100 hover:bg-brand-50 active:bg-brand-100 text-slate-600 hover:text-brand-600 flex items-center justify-center text-xs transition-colors">
              <i class="fa-solid fa-pen-to-square"></i>
            </button>
            <button onclick="app.deleteFriend('${f.id}')" title="Eliminar del club" class="w-8 h-8 rounded-xl bg-slate-100 hover:bg-rose-50 active:bg-rose-100 text-slate-600 hover:text-rose-600 flex items-center justify-center text-xs transition-colors">
              <i class="fa-solid fa-trash-can"></i>
            </button>
          </div>
        </div>
      `;
    }).join('');

    container.innerHTML = podiumHtml + cardsHtml;
  },

  openNewFriendModal() {
    const form = document.getElementById('form-new-friend');
    if (form) form.reset();
    const idInput = document.getElementById('friend-id');
    if (idInput) idInput.value = '';
    const phoneInput = document.getElementById('friend-phone');
    if (phoneInput) phoneInput.value = '';

    const heading = document.getElementById('modal-friend-heading');
    if (heading) heading.textContent = 'Agregar Amigo al Club';
    const icon = document.getElementById('modal-friend-icon');
    if (icon) icon.innerHTML = '<i class="fa-solid fa-user-plus text-brand-600"></i>';
    const label = document.getElementById('btn-save-friend-label');
    if (label) label.textContent = 'Registrar Amigo';

    this.populateFriendColorSelect();

    this.openModal('modal-friend');
    setTimeout(() => {
      const nameInput = document.getElementById('friend-name');
      if (nameInput) nameInput.focus();
    }, 100);
  },

  openEditFriendModal(friendId) {
    const friends = db.getFriends();
    const friend = friends.find(f => f.id === friendId);
    if (!friend) return;

    document.getElementById('friend-id').value = friend.id;
    document.getElementById('friend-name').value = friend.name;
    const phoneInput = document.getElementById('friend-phone');
    if (phoneInput) phoneInput.value = friend.phone || '';
    this.populateFriendColorSelect(friend.color, friend.id);

    const heading = document.getElementById('modal-friend-heading');
    if (heading) heading.textContent = 'Modificar Amigo';
    const icon = document.getElementById('modal-friend-icon');
    if (icon) icon.innerHTML = '<i class="fa-solid fa-user-pen text-brand-600"></i>';
    const label = document.getElementById('btn-save-friend-label');
    if (label) label.textContent = 'Guardar Cambios';

    this.openModal('modal-friend');
    setTimeout(() => {
      const nameInput = document.getElementById('friend-name');
      if (nameInput) nameInput.focus();
    }, 100);
  },

  handleSaveFriend(event) {
    event.preventDefault();
    const id = document.getElementById('friend-id').value.trim();
    const name = document.getElementById('friend-name').value.trim();
    const figId = document.getElementById('friend-color').value;
    const figObj = getFigure(figId);
    const phone = (document.getElementById('friend-phone')?.value || '').trim();

    if (!name) return;

    const friends = db.getFriends();
    const isTaken = friends.some(f => f.id !== id && (f.figure === figObj.id || f.color === figObj.color));
    if (isTaken) {
      const takenBy = friends.find(f => f.id !== id && (f.figure === figObj.id || f.color === figObj.color));
      alert(`⚠️ La figura "${figObj.name}" ya está en uso por ${takenBy ? takenBy.name : 'otro amigo'}.\n\nCada jugador del club debe tener una figura exclusiva.`);
      return;
    }

    const parts = name.split(' ').filter(Boolean);
    const initials = parts.length > 1 
      ? (parts[0][0] + parts[1][0]).toUpperCase()
      : name.substring(0, 2).toUpperCase();

    if (id) {
      const idx = friends.findIndex(f => f.id === id);
      if (idx !== -1) {
        friends[idx].name = name;
        friends[idx].figure = figObj.id;
        friends[idx].color = figObj.color;
        friends[idx].initials = initials;
        friends[idx].phone = phone;
      }
    } else {
      const newFriend = {
        id: 'u_' + Date.now(),
        name,
        figure: figObj.id,
        color: figObj.color,
        initials,
        phone,
        pin: '1234',
        role: 'member'
      };
      friends.push(newFriend);
    }

    db.saveFriends(friends);
    if (db.getGSheetUrl()) {
      db.pushToGoogleSheets();
    }

    this.closeModal('modal-friend');
    const form = document.getElementById('form-new-friend');
    if (form) form.reset();

    this.populateModalSelects();
    this.updateUserHeader();
    this.renderFriends();
    this.renderGames();
    this.renderSessions();
  },

  deleteFriend(friendId) {
    const friends = db.getFriends();
    if (friends.length <= 1) {
      alert('Debe haber al menos 1 amigo registrado en el club.');
      return;
    }

    const friend = friends.find(f => f.id === friendId);
    if (!friend) return;

    const me = friends.find(f => f.id === this.currentUserId);
    const isAdmin = me && (me.role === 'admin' || me.id === 'u1');
    if (!isAdmin && this.currentUserId !== friendId) {
      alert('Solo el administrador o el propio usuario pueden eliminar este perfil.');
      return;
    }

    if (!confirm(`¿Estás seguro de que deseas eliminar a "${friend.name}" del club?`)) {
      return;
    }

    const updatedFriends = friends.filter(f => f.id !== friendId);
    if (this.currentUserId === friendId) {
      this.currentUserId = updatedFriends[0].id;
      db.setCurrentUserId(this.currentUserId);
    }

    db.saveFriends(updatedFriends);

    // Eliminar inmediatamente en Google Sheets por ID
    const url = db.getGSheetUrl();
    if (url) {
      db.fetchJsonp(url, { action: 'delete_friend', id: friendId }).catch(() => {});
    }

    this.populateModalSelects();
    this.updateUserHeader();
    this.renderFriends();
    this.renderGames();
    this.renderSessions();
  },

  /* ======================================================== */
  /* RULETA DE LA SUERTE EN VIVO (EN LA MESA) */
  /* ======================================================== */
  rouletteFilter: '',
  rouletteCandidates: [],
  rouletteAngle: 0,
  isRouletteSpinning: false,

  openRouletteModal() {
    this.setRouletteFilter('');
    const resBox = document.getElementById('roulette-result-box');
    if (resBox) {
      resBox.classList.add('hidden');
      resBox.innerHTML = '';
    }
    const spinBtn = document.getElementById('btn-spin-wheel');
    if (spinBtn) {
      spinBtn.disabled = false;
      const lbl = document.getElementById('btn-spin-label');
      if (lbl) lbl.textContent = '¡Girar Ruleta de la Suerte!';
    }
    this.openModal('modal-roulette');
    setTimeout(() => this.drawRouletteWheel(), 50);
  },

  setRouletteFilter(val) {
    this.rouletteFilter = val;
    document.querySelectorAll('.rf-chip').forEach(btn => {
      btn.className = 'rf-chip px-2.5 py-1 rounded-xl text-xs font-bold bg-slate-100 text-slate-700';
    });
    const active = document.getElementById(val ? `rf-${val}` : 'rf-all');
    if (active) {
      active.className = 'rf-chip px-2.5 py-1 rounded-xl text-xs font-bold bg-brand-600 text-white shadow-xs';
    }

    const games = db.getGames();
    this.rouletteCandidates = games.filter(g => {
      if (!val) return true;
      if (val === '2') return g.minPlayers <= 2 && g.maxPlayers >= 2;
      if (val === '3') return g.minPlayers <= 3 && g.maxPlayers >= 3;
      if (val === '4') return g.minPlayers <= 4 && g.maxPlayers >= 4;
      if (val === '5') return g.maxPlayers >= 5;
      return true;
    });

    const countEl = document.getElementById('roulette-games-count');
    if (countEl) {
      countEl.textContent = `${this.rouletteCandidates.length} juego${this.rouletteCandidates.length !== 1 ? 's' : ''}`;
    }

    this.drawRouletteWheel();
  },

  drawRouletteWheel() {
    const canvas = document.getElementById('roulette-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    const cx = width / 2;
    const cy = height / 2;
    const radius = width / 2 - 4;

    ctx.clearRect(0, 0, width, height);

    const candidates = this.rouletteCandidates;
    if (!candidates || candidates.length === 0) {
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, 2 * Math.PI);
      ctx.fillStyle = '#1e293b';
      ctx.fill();
      ctx.fillStyle = '#94a3b8';
      ctx.font = 'bold 11px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('Sin juegos disponibles', cx, cy);
      return;
    }

    const numSlices = candidates.length;
    const sliceAngle = (2 * Math.PI) / numSlices;
    const colors = [
      '#6366f1', '#ec4899', '#10b981', '#f59e0b',
      '#8b5cf6', '#06b6d4', '#f97316', '#3b82f6',
      '#14b8a6', '#e11d48', '#84cc16', '#a855f7'
    ];

    for (let i = 0; i < numSlices; i++) {
      const startAngle = this.rouletteAngle + i * sliceAngle;
      const endAngle = startAngle + sliceAngle;

      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, radius, startAngle, endAngle);
      ctx.closePath();
      ctx.fillStyle = colors[i % colors.length];
      ctx.fill();

      // Border between slices
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = '#ffffff40';
      ctx.stroke();

      // Text label
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(startAngle + sliceAngle / 2);
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#ffffff';
      ctx.shadowColor = 'rgba(0,0,0,0.6)';
      ctx.shadowBlur = 3;
      ctx.font = 'bold 10px system-ui, sans-serif';

      let title = candidates[i].title || 'Juego';
      if (title.length > 15) title = title.substring(0, 14) + '…';
      ctx.fillText(title, radius - 14, 0);
      ctx.restore();
    }

    // Outer border ring
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, 2 * Math.PI);
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#ffffff60';
    ctx.stroke();
  },

  spinRoulette() {
    if (this.isRouletteSpinning) return;
    if (!this.rouletteCandidates || this.rouletteCandidates.length === 0) {
      alert('No hay juegos disponibles para la cantidad de jugadores seleccionada.');
      return;
    }

    this.isRouletteSpinning = true;
    const spinBtn = document.getElementById('btn-spin-wheel');
    if (spinBtn) spinBtn.disabled = true;
    const lbl = document.getElementById('btn-spin-label');
    if (lbl) lbl.textContent = '¡Girando la suerte! 🎲';

    const resBox = document.getElementById('roulette-result-box');
    if (resBox) resBox.classList.add('hidden');

    const candidates = this.rouletteCandidates;
    const numSlices = candidates.length;
    const sliceAngle = (2 * Math.PI) / numSlices;

    const winnerIndex = Math.floor(Math.random() * numSlices);
    const winnerGame = candidates[winnerIndex];

    // Pointer is at the top: angle -Math.PI / 2.
    // Center of slice i is at (angle + i * sliceAngle + sliceAngle / 2).
    const targetSliceCenter = -Math.PI / 2 - (winnerIndex * sliceAngle + sliceAngle / 2);
    const fullSpins = (5 + Math.floor(Math.random() * 3)) * (2 * Math.PI);
    
    // Normalize current angle
    const currentNorm = this.rouletteAngle % (2 * Math.PI);
    const delta = (targetSliceCenter - currentNorm) + fullSpins;
    const startAngle = this.rouletteAngle;
    const endAngle = startAngle + delta;

    const duration = 3800;
    const startTime = performance.now();
    let lastVibeAngle = startAngle;

    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease out cubic
      const ease = 1 - Math.pow(1 - progress, 3);
      this.rouletteAngle = startAngle + (endAngle - startAngle) * ease;
      this.drawRouletteWheel();

      // Subtle haptic tick when passing a slice
      if (Math.abs(this.rouletteAngle - lastVibeAngle) >= sliceAngle) {
        lastVibeAngle = this.rouletteAngle;
        if (navigator.vibrate) navigator.vibrate(8);
      }

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        this.isRouletteSpinning = false;
        if (spinBtn) spinBtn.disabled = false;
        if (lbl) lbl.textContent = '¡Girar de nuevo!';
        this.finishRouletteSpin(winnerGame);
      }
    };

    requestAnimationFrame(animate);
  },

  finishRouletteSpin(winnerGame) {
    if (navigator.vibrate) navigator.vibrate([40, 60, 40, 100]);
    const resBox = document.getElementById('roulette-result-box');
    if (!resBox) return;

    const coverUrl = getSafeImageUrl(winnerGame.image);
    resBox.innerHTML = `
      <div class="flex items-center gap-3">
        <div class="w-12 h-14 rounded-xl overflow-hidden bg-slate-900 shrink-0 shadow-xs border border-amber-300">
          ${coverUrl ? `<img src="${coverUrl}" alt="${winnerGame.title}" class="w-full h-full object-cover">` : `<div class="w-full h-full flex items-center justify-center text-amber-500"><i class="fa-solid fa-dice-d20"></i></div>`}
        </div>
        <div class="min-w-0 flex-1 text-left">
          <span class="text-[9px] font-black uppercase tracking-wider text-amber-700 bg-amber-100 px-1.5 py-0.5 rounded-full">🎉 ¡Juego Elegido!</span>
          <h4 class="font-black text-sm text-slate-900 truncate mt-0.5">${winnerGame.title}</h4>
          <p class="text-[10px] text-slate-600 font-medium">${winnerGame.minPlayers}-${winnerGame.maxPlayers} jug. • ~${winnerGame.durationMin} min</p>
        </div>
      </div>
      <div class="pt-1">
        <button onclick="app.quickScheduleFromDetail('${winnerGame.id}'); app.closeModal('modal-roulette');" class="w-full py-2 bg-brand-600 active:bg-brand-700 text-white font-black text-xs rounded-xl shadow-xs flex items-center justify-center gap-1.5 transition-all">
          <i class="fa-solid fa-calendar-plus text-[11px]"></i>
          <span>Programar Partida con este Juego</span>
        </button>
      </div>
    `;
    resBox.classList.remove('hidden');
  },

  /* ======================================================== */
  /* SELECTOR DE PRIMER TURNO ("¿QUIÉN EMPIEZA?") */
  /* ======================================================== */
  fpTouches: new Map(),
  fpCountdownTimer: null,
  fpCountdownSecs: 3,
  fpWinnerTouchId: null,
  fpColors: ['#ef4444', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#06b6d4', '#ec4899', '#f97316'],

  openFirstPlayerModal() {
    this.fpTouches.clear();
    this.fpWinnerTouchId = null;
    if (this.fpCountdownTimer) {
      clearInterval(this.fpCountdownTimer);
      this.fpCountdownTimer = null;
    }
    const zone = document.getElementById('fp-touch-zone');
    if (zone) {
      zone.querySelectorAll('.fp-circle').forEach(el => el.remove());
      const overlay = document.getElementById('fp-countdown-overlay');
      if (overlay) overlay.remove();
    }
    const hint = document.getElementById('fp-touch-hint');
    if (hint) hint.classList.remove('hidden');
    this.setFirstPlayerMode('touch');
    this.openModal('modal-first-player');
    this.initTouchZone();
  },

  setFirstPlayerMode(mode) {
    const tabTouch = document.getElementById('tab-fp-touch');
    const tabFriends = document.getElementById('tab-fp-friends');
    const panelTouch = document.getElementById('fp-panel-touch');
    const panelFriends = document.getElementById('fp-panel-friends');

    if (mode === 'touch') {
      if (tabTouch) tabTouch.className = 'py-1.5 px-3 rounded-xl font-black bg-white text-slate-950 shadow-xs flex items-center gap-1.5 transition-all';
      if (tabFriends) tabFriends.className = 'py-1.5 px-3 rounded-xl text-slate-400 hover:text-white flex items-center gap-1.5 transition-all';
      if (panelTouch) panelTouch.classList.remove('hidden');
      if (panelFriends) panelFriends.classList.add('hidden');
    } else {
      if (tabTouch) tabTouch.className = 'py-1.5 px-3 rounded-xl text-slate-400 hover:text-white flex items-center gap-1.5 transition-all';
      if (tabFriends) tabFriends.className = 'py-1.5 px-3 rounded-xl font-black bg-white text-slate-950 shadow-xs flex items-center gap-1.5 transition-all';
      if (panelTouch) panelTouch.classList.add('hidden');
      if (panelFriends) panelFriends.classList.remove('hidden');
      this.populateFirstPlayerFriends();
    }
  },

  initTouchZone() {
    const zone = document.getElementById('fp-touch-zone');
    if (!zone || zone.dataset.initialized) return;
    zone.dataset.initialized = 'true';

    const handleTouches = (e) => {
      e.preventDefault();
      const rect = zone.getBoundingClientRect();
      const activeTouches = e.touches;

      // Reset winner state if fingers change
      if (this.fpWinnerTouchId && activeTouches.length === 0) {
        this.fpWinnerTouchId = null;
      }

      // Clear non-active touches
      const activeIds = new Set();
      for (let i = 0; i < activeTouches.length; i++) {
        activeIds.add(activeTouches[i].identifier);
      }
      for (const [id] of this.fpTouches) {
        if (!activeIds.has(id)) {
          this.fpTouches.delete(id);
        }
      }

      // Add or update touches
      for (let i = 0; i < activeTouches.length; i++) {
        const touch = activeTouches[i];
        const id = touch.identifier;
        const x = touch.clientX - rect.left;
        const y = touch.clientY - rect.top;

        if (!this.fpTouches.has(id)) {
          const colorIdx = this.fpTouches.size % this.fpColors.length;
          this.fpTouches.set(id, { x, y, color: this.fpColors[colorIdx] });
        } else {
          const obj = this.fpTouches.get(id);
          obj.x = x;
          obj.y = y;
        }
      }

      this.renderTouchCircles();

      // Countdown handling: start if >= 2 fingers placed and no winner yet
      if (this.fpTouches.size >= 2 && !this.fpWinnerTouchId) {
        if (!this.fpCountdownTimer) {
          if (navigator.vibrate) navigator.vibrate(30);
          this.startTouchCountdown();
        }
      } else {
        if (this.fpCountdownTimer) {
          clearInterval(this.fpCountdownTimer);
          this.fpCountdownTimer = null;
          const overlay = document.getElementById('fp-countdown-overlay');
          if (overlay) overlay.remove();
        }
      }
    };

    zone.addEventListener('touchstart', handleTouches, { passive: false });
    zone.addEventListener('touchmove', handleTouches, { passive: false });
    zone.addEventListener('touchend', handleTouches, { passive: false });
    zone.addEventListener('touchcancel', handleTouches, { passive: false });
  },

  renderTouchCircles() {
    const zone = document.getElementById('fp-touch-zone');
    const hint = document.getElementById('fp-touch-hint');
    if (!zone) return;

    // Remove existing touch circle elements
    zone.querySelectorAll('.fp-circle').forEach(el => el.remove());

    if (this.fpTouches.size === 0) {
      if (hint) hint.classList.remove('hidden');
      return;
    }

    if (hint) hint.classList.add('hidden');

    for (const [id, t] of this.fpTouches) {
      const isWinner = this.fpWinnerTouchId === id;
      const isLoser = this.fpWinnerTouchId && !isWinner;

      const circle = document.createElement('div');
      circle.className = `fp-circle absolute rounded-full flex flex-col items-center justify-center transition-all pointer-events-none select-none ${
        isWinner 
          ? 'w-28 h-28 -ml-14 -mt-14 ring-4 ring-amber-300 shadow-[0_0_40px_rgba(245,158,11,0.8)] scale-110 z-30 animate-pulse' 
          : isLoser 
            ? 'w-16 h-16 -ml-8 -mt-8 opacity-20 scale-90' 
            : 'w-24 h-24 -ml-12 -mt-12 ring-4 ring-white/70 shadow-2xl scale-100'
      }`;
      circle.style.left = `${t.x}px`;
      circle.style.top = `${t.y}px`;
      circle.style.backgroundColor = isWinner ? '#f59e0b' : t.color;

      if (isWinner) {
        circle.innerHTML = `
          <span class="text-3xl text-white drop-shadow-md">👑</span>
          <span class="text-[9px] font-black uppercase text-white tracking-wider mt-0.5 drop-shadow">¡EMPIEZA!</span>
        `;
      } else if (isLoser) {
        circle.innerHTML = '<span class="w-3 h-3 rounded-full bg-white/40"></span>';
      } else {
        circle.innerHTML = `
          <div class="w-5 h-5 rounded-full bg-white/90 shadow-md animate-ping"></div>
        `;
      }

      zone.appendChild(circle);
    }
  },

  startTouchCountdown() {
    this.fpCountdownSecs = 2.5;
    const zone = document.getElementById('fp-touch-zone');

    const countdownOverlay = document.createElement('div');
    countdownOverlay.id = 'fp-countdown-overlay';
    countdownOverlay.className = 'absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-40 bg-black/40 backdrop-blur-2xs';
    countdownOverlay.innerHTML = '<span class="text-3xl font-black text-white/90 tracking-wide drop-shadow-lg">¡No suelten el dedo!...</span>';
    zone.appendChild(countdownOverlay);

    let step = 0;
    this.fpCountdownTimer = setInterval(() => {
      step++;
      if (navigator.vibrate) navigator.vibrate(20);

      if (step === 1) {
        countdownOverlay.innerHTML = '<span class="text-7xl font-black text-amber-400 scale-125 animate-bounce drop-shadow-[0_0_30px_rgba(245,158,11,0.8)]">3</span>';
      } else if (step === 2) {
        countdownOverlay.innerHTML = '<span class="text-7xl font-black text-amber-400 scale-125 animate-bounce drop-shadow-[0_0_30px_rgba(245,158,11,0.8)]">2</span>';
      } else if (step === 3) {
        countdownOverlay.innerHTML = '<span class="text-7xl font-black text-amber-400 scale-125 animate-bounce drop-shadow-[0_0_30px_rgba(245,158,11,0.8)]">1</span>';
      } else if (step >= 4) {
        clearInterval(this.fpCountdownTimer);
        this.fpCountdownTimer = null;
        countdownOverlay.remove();
        this.selectTouchWinner();
      }
    }, 450);
  },

  selectTouchWinner() {
    const ids = Array.from(this.fpTouches.keys());
    if (ids.length === 0) return;
    const randomId = ids[Math.floor(Math.random() * ids.length)];
    this.fpWinnerTouchId = randomId;
    this.renderTouchCircles();

    if (navigator.vibrate) navigator.vibrate([100, 60, 200, 60, 300]);
  },

  populateFirstPlayerFriends() {
    const container = document.getElementById('fp-friends-list');
    if (!container) return;
    const friends = db.getFriends();

    container.innerHTML = friends.map(f => `
      <label class="p-2.5 rounded-2xl border border-slate-200 bg-white hover:border-brand-300 cursor-pointer flex items-center gap-2 transition-all">
        <input type="checkbox" name="fp-friend-check" value="${f.id}" checked class="rounded text-brand-600 focus:ring-brand-500 w-4 h-4">
        <div class="w-6 h-6 rounded-lg bg-slate-50 flex items-center justify-center shrink-0">
          ${getMeepleSvg(f.color, 16)}
        </div>
        <span class="font-bold text-xs text-slate-800 truncate">${f.name}</span>
      </label>
    `).join('');
  },

  spinFirstPlayerFriends() {
    const checked = Array.from(document.querySelectorAll('input[name="fp-friend-check"]:checked')).map(el => el.value);
    if (checked.length === 0) {
      alert('Por favor selecciona al menos a 1 amigo para el sorteo.');
      return;
    }

    const friends = db.getFriends().filter(f => checked.includes(f.id));
    const resBox = document.getElementById('fp-friends-result');
    if (!resBox) return;

    resBox.classList.remove('hidden');
    let counter = 0;
    const interval = setInterval(() => {
      const temp = friends[counter % friends.length];
      resBox.innerHTML = `
        <div class="font-bold text-xs text-slate-500">Mezclando Meeples...</div>
        <div class="flex items-center justify-center gap-1.5 text-sm font-black text-slate-800">
          ${getMeepleSvg(temp.color, 18)}
          <span>${temp.name}</span>
        </div>
      `;
      counter++;
      if (navigator.vibrate) navigator.vibrate(10);
    }, 100);

    setTimeout(() => {
      clearInterval(interval);
      const winner = friends[Math.floor(Math.random() * friends.length)];
      if (navigator.vibrate) navigator.vibrate([60, 60, 100]);

      resBox.innerHTML = `
        <div class="text-[10px] font-black uppercase tracking-wider text-amber-700 bg-amber-100 py-0.5 px-2 rounded-full inline-block">👑 ¡Primer Jugador (Turno 1)!</div>
        <div class="flex items-center justify-center gap-2 text-base font-black text-amber-950 mt-1">
          ${getMeepleSvg(winner.color, 24)}
          <span>${winner.name}</span>
        </div>
        <p class="text-[10px] text-amber-800 font-medium">Comienza la ronda con el primer turno.</p>
      `;
    }, 1500);
  },

  /* ======================================================== */
  /* SORTEO OFICIAL A DISTANCIA Y CERTIFICADO */
  /* ======================================================== */
  currentDrawSessionId: null,

  openSessionDrawModal(sessionId) {
    this.currentDrawSessionId = sessionId;
    const sessions = db.getSessions();
    const session = sessions.find(s => s.id === sessionId);
    if (!session) return;

    const games = db.getGames();
    const game = games.find(g => g.id === session.gameId);

    const infoBox = document.getElementById('session-draw-info');
    if (infoBox) {
      let cleanTime = session.time || '19:30';
      if (cleanTime.includes('T')) cleanTime = cleanTime.split('T')[1].substring(0, 5);
      infoBox.innerHTML = `
        <div class="font-black text-slate-900 text-xs">Partida Programada:</div>
        <div class="text-[11px] text-slate-600 font-medium">📅 ${session.date} a las ${cleanTime} hrs • 📍 ${session.location || 'Club'}</div>
        <div class="text-[11px] text-brand-700 font-bold mt-0.5">🎮 Juego actual registrado: ${game ? game.title : 'Por definir'}</div>
      `;
    }

    const resBox = document.getElementById('session-draw-result-box');
    const btnDraw = document.getElementById('btn-execute-session-draw');

    if (session.drawData) {
      let drawInfo = null;
      try { drawInfo = typeof session.drawData === 'string' ? JSON.parse(session.drawData) : session.drawData; } catch(e){}
      if (drawInfo && resBox) {
        const drawnDate = drawInfo.drawnAt ? new Date(drawInfo.drawnAt).toLocaleString('es-ES') : 'Fecha registrada';
        resBox.innerHTML = `
          <div class="w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto text-lg mb-1 shadow-xs">
            <i class="fa-solid fa-shield-halved"></i>
          </div>
          <span class="text-[9px] font-black uppercase text-indigo-700 bg-indigo-100 px-2 py-0.5 rounded-full">Sorteo Oficial Certificado</span>
          <h4 class="font-black text-base text-slate-900 mt-1">${drawInfo.gameTitle || (game ? game.title : 'Juego')}</h4>
          <div class="p-2 bg-white/80 rounded-xl border border-indigo-100 text-[10px] text-slate-600 text-left space-y-0.5 my-1">
            <div><strong class="text-slate-800">Certificado por:</strong> ${drawInfo.drawnByName}</div>
            <div><strong class="text-slate-800">Fecha y Hora:</strong> ${drawnDate}</div>
            <div><strong class="text-slate-800">Código de Validación:</strong> <code class="font-mono font-bold text-brand-600">${drawInfo.drawCode}</code></div>
          </div>
          <button type="button" onclick="app.shareSessionDrawToWhatsapp('${session.id}')" class="w-full py-2 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-bold text-xs rounded-xl shadow-xs flex items-center justify-center gap-1.5 transition-colors">
            <i class="fa-brands fa-whatsapp text-sm"></i>
            <span>Compartir Certificado en WhatsApp</span>
          </button>
        `;
        resBox.classList.remove('hidden');
      }
      if (btnDraw) {
        btnDraw.disabled = true;
        btnDraw.innerHTML = '<i class="fa-solid fa-lock"></i><span>Sorteo Ya Certificado e Inalterable</span>';
      }
    } else {
      if (resBox) resBox.classList.add('hidden');
      if (btnDraw) {
        btnDraw.disabled = false;
        btnDraw.innerHTML = '<i class="fa-solid fa-lock"></i><span>Sortear y Certificar Oficialmente 🎲</span>';
      }
    }

    this.openModal('modal-session-draw');
  },

  executeOfficialSessionDraw() {
    const sessionId = this.currentDrawSessionId;
    if (!sessionId) return;

    const sessions = db.getSessions();
    const session = sessions.find(s => s.id === sessionId);
    if (!session) return;

    if (session.drawData) {
      alert('Esta partida ya cuenta con un sorteo oficial certificado e inalterable.');
      return;
    }

    const friends = db.getFriends();
    const currentFriend = friends.find(f => f.id === this.currentUserId);
    if (!currentFriend) {
      alert('Por favor selecciona tu perfil o ingresa con tu PIN para realizar el sorteo oficial.');
      this.openUserGate(true);
      return;
    }

    const games = db.getGames();
    if (games.length === 0) {
      alert('No hay juegos disponibles en la ludoteca para sortear.');
      return;
    }

    if (!confirm(`¿Confirmas que deseas realizar el Sorteo Oficial a Distancia?\n\nTu nombre (${currentFriend.name}) y la fecha/hora exacta quedarán sellados en Google Sheets como respaldo inalterable para todos los amigos.`)) {
      return;
    }

    // Filter candidate games matching confirmed attendees or general
    const attendees = Array.isArray(session.attendees) ? session.attendees.filter(a => a.status === 'yes') : [];
    const count = attendees.length > 0 ? attendees.length : 4;
    let pool = games.filter(g => g.minPlayers <= count && g.maxPlayers >= count);
    if (pool.length === 0) pool = games;

    const winnerGame = pool[Math.floor(Math.random() * pool.length)];
    const drawCode = 'CERT-' + Math.random().toString(36).substring(2, 8).toUpperCase();

    const drawData = {
      gameId: winnerGame.id,
      gameTitle: winnerGame.title,
      drawnAt: new Date().toISOString(),
      drawnByUserId: currentFriend.id,
      drawnByName: currentFriend.name,
      drawCode
    };

    session.gameId = winnerGame.id;
    session.drawData = JSON.stringify(drawData);

    db.saveSessions(sessions);
    if (db.getGSheetUrl()) {
      db.pushToGoogleSheets();
    }

    this.renderSessions();
    this.openSessionDrawModal(sessionId);

    if (navigator.vibrate) navigator.vibrate([60, 60, 100]);

    if (confirm(`¡Sorteo Oficial Exitoso!\n\nJuego seleccionado: ${winnerGame.title}\nCódigo: ${drawCode}\n\n¿Deseas enviar el certificado a WhatsApp ahora?`)) {
      this.shareSessionDrawToWhatsapp(sessionId);
    }
  },

  shareSessionDrawToWhatsapp(sessionId) {
    const session = db.getSessions().find(s => s.id === sessionId);
    if (!session || !session.drawData) return;

    let drawInfo = null;
    try { drawInfo = typeof session.drawData === 'string' ? JSON.parse(session.drawData) : session.drawData; } catch(e){}
    if (!drawInfo) return;

    const games = db.getGames();
    const game = games.find(g => g.id === session.gameId) || { title: drawInfo.gameTitle || 'Juego de mesa', minPlayers: 2, maxPlayers: 4, durationMin: 60 };
    const shareUrl = this.getShareUrl();

    let cleanTime = session.time || '19:30';
    if (cleanTime.includes('T')) cleanTime = cleanTime.split('T')[1].substring(0, 5);

    const drawTime = drawInfo.drawnAt ? new Date(drawInfo.drawnAt).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }) : '';
    const drawDate = drawInfo.drawnAt ? new Date(drawInfo.drawnAt).toLocaleDateString('es-ES') : '';

    let msg = `🎲📜 *CERTIFICADO DE SORTEO OFICIAL - CLUB DE JUEGOS* 📜🎲%0A%0A` +
      `¡La suerte ha hablado! El juego seleccionado para la partida es:%0A%0A` +
      `🔥 *JUEGO SORTEADO:* *${game.title}*%0A` +
      `👥 *Jugadores:* ${game.minPlayers}-${game.maxPlayers} jug. (~${game.durationMin} min)%0A` +
      `📅 *Fecha de la Partida:* ${session.date} a las ${cleanTime} hrs%0A` +
      `📍 *Lugar:* ${session.location || 'Club'}%0A%0A` +
      `🛡️ *CERTIFICACIÓN INALTERABLE:*%0A` +
      `👤 *Sorteado por:* ${drawInfo.drawnByName}%0A` +
      `⏰ *Sellado el:* ${drawDate} ${drawTime} hrs%0A` +
      `🔒 *Código de Validación:* \`${drawInfo.drawCode}\`%0A` +
      `📋 *Registrado en Base de Datos Google Sheets*%0A%0A` +
      `📲 *Revisa la ficha del juego y confirma tu asistencia:*%0A${encodeURIComponent(shareUrl)}`;

    window.open(`https://api.whatsapp.com/send?text=${msg}`, '_blank');
  }
};

document.addEventListener('DOMContentLoaded', () => {
  app.init();

  // Close suggestions box if tapped outside
  document.addEventListener('click', (e) => {
    const input = document.getElementById('game-magic-query');
    const box = document.getElementById('game-suggestions-box');
    if (box && !box.classList.contains('hidden')) {
      if (input && !input.contains(e.target) && !box.contains(e.target)) {
        box.classList.add('hidden');
      }
    }
  });
});
