// Módulo compartido para Vista Web (index.html) y Vista Celular Portátil (movil.html)

export const LOCAL_STORAGE_KEY = 'fibex_catalog_master_v1';

export const ICONS = {
    grid: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>',
    wifi: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>',
    film: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="2"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/></svg>',
    home: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
    gamepad: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="6" y1="12" x2="10" y2="12"/><line x1="8" y1="10" x2="8" y2="14"/><rect x="2" y="6" width="20" height="12" rx="2"/></svg>',
    building: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="9" y1="6" x2="9.01" y2="6"/><line x1="15" y1="6" x2="15.01" y2="6"/><line x1="9" y1="10" x2="9.01" y2="10"/><line x1="15" y1="10" x2="15.01" y2="10"/></svg>',
    router: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="14" width="20" height="8" rx="2"/><path d="M15 10v4"/><path d="M17.84 7.17a4 4 0 0 0-5.66 0"/></svg>',
    sparkles: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z"/></svg>',
    check: '<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
    wrench: '<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
    wa: '<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>'
};

export const CATEGORIES = {
    'Todos': { hex: '#26FEBF', icon: 'grid', bg: 'linear-gradient(135deg, #000C56, #02081A)' },
    'Conectados': { hex: '#00D4FF', icon: 'wifi', bg: 'linear-gradient(135deg, #002D72, #02081A)' },
    'Cinéfilos': { hex: '#f472b6', icon: 'film', bg: 'linear-gradient(135deg, #681343, #02081A)' },
    'Familiar': { hex: '#26FEBF', icon: 'home', bg: 'linear-gradient(135deg, #094D41, #02081A)' },
    'Gamer': { hex: '#fb7185', icon: 'gamepad', bg: 'linear-gradient(135deg, #69142B, #02081A)' },
    'Empresas / PyMEs': { hex: '#60a5fa', icon: 'building', bg: 'linear-gradient(135deg, #132C78, #02081A)' },
    'Equipos & Hardware': { hex: '#fbbf24', icon: 'router', bg: 'linear-gradient(135deg, #5A360B, #02081A)' },
    'Ecosistema & Alianzas': { hex: '#a78bfa', icon: 'sparkles', bg: 'linear-gradient(135deg, #2D1E6B, #02081A)' }
};

export const DEFAULT_CATALOG = {
    config: {
        companyName: 'Fibex Telecom Oficial',
        centralPhone: '584120000000',
        pin: '2026'
    },
    advisors: [
        { id: 'adv-val01', name: 'Carlos Mendoza', phone: '584121112233', zone: 'Carabobo I • Valencia', code: 'AS-VAL01' },
        { id: 'adv-gua02', name: 'María Fernanda Rojas', phone: '584142223344', zone: 'Carabobo II • Los Guayos', code: 'AS-GUA02' }
    ],
    carousel: [
        {
            id: 'sl-1', active: true, tag: 'PROMO ACTIVA • FIBRA FTTH',
            title: 'Instalación GRATIS en Planes Fibra',
            desc: 'Conecta tu hogar a 100% fibra óptica con instalación bonificada en planes seleccionados Conectados y Cinéfilos.',
            price: 'Desde $25/mes', installCost: 'GRATIS', oldInstallCost: '$40',
            image: 'https://fibextelecom.com/wp-content/uploads/2023/11/hero-background-01.jpg'
        },
        {
            id: 'sl-2', active: true, tag: 'PROMO ACTIVA • GAMING',
            title: 'Promo Gamer + Router Wi-Fi 6',
            desc: '1 Gbps simétrico de baja latencia + equipo Wi-Fi 6 configurado con 50% de descuento en instalación.',
            price: '$55/mes', installCost: '$20 Promo', oldInstallCost: '$40',
            image: 'https://fibextelecom.com/wp-content/uploads/2023/11/hombre-sentado-audifonos.png'
        },
        {
            id: 'sl-3', active: true, tag: 'PROMO ACTIVA • FIBEX PLAY',
            title: 'Combo Familiar + Fibex Play',
            desc: '600 Mbps de alta cobertura para toda la casa con acceso a entretenimiento en vivo y streaming 4K.',
            price: '$38/mes', installCost: '$15 Promo', oldInstallCost: '$40',
            image: 'https://fibextelecom.com/wp-content/uploads/2023/11/background-fibex-play-1.png'
        },
        {
            id: 'sl-4', active: true, tag: 'PROMO ACTIVA • COBERTURA NACIONAL',
            title: 'Upgrade Empresas PyME Dedicado',
            desc: 'Impulsa tu negocio con fibra corporativa, soporte prioritario 24/7 e instalación incluida en planes anuales.',
            price: '$75/mes', installCost: 'Incluida', oldInstallCost: '$60',
            image: 'https://fibextelecom.com/wp-content/uploads/2023/11/mapa-ciudades-1.png'
        }
    ],
    plans: [
        { id: 'p-1', name: 'Plan Conectados 300', category: 'Conectados', speed: '300 Mbps Fibra Óptica', price: '25', oldPrice: '30', period: '/mes', installCost: 'Gratis', oldInstallCost: '$40', badge: 'Promo Mes', image: 'https://fibextelecom.com/wp-content/uploads/2023/11/mujer-rulos-laptop-1.png', benefits: ['100% Fibra óptica hasta tu hogar', 'Ideal para teletrabajo y clases online', 'Soporte técnico 24/7'] },
        { id: 'p-2', name: 'Plan Conectados 400', category: 'Conectados', speed: '400 Mbps Fibra Óptica', price: '30', oldPrice: '', period: '/mes', installCost: '$15 Promo', oldInstallCost: '$40', badge: '', image: './assets/conectados-400.jpg', benefits: ['Navegación fluida en múltiples equipos', 'Estabilidad garantizada ante lluvias', 'Instalación rápida certificada'] },
        { id: 'p-3', name: 'Plan Cinéfilos 500 + Play', category: 'Cinéfilos', speed: '500 Mbps + Fibex Play', price: '35', oldPrice: '42', period: '/mes', installCost: 'Gratis', oldInstallCost: '$35', badge: 'Más Popular', image: 'https://fibextelecom.com/wp-content/uploads/2023/11/fibex-play-02.png', benefits: ['Incluye Fibex Play 1er mes gratis', 'Streaming 4K Ultra HD sin cortes', 'Compatible con Smart TV y Roku'] },
        { id: 'p-4', name: 'Plan Cinéfilos Ultra 700', category: 'Cinéfilos', speed: '700 Mbps + Fibex Play Full', price: '45', oldPrice: '', period: '/mes', installCost: '$15 Promo', oldInstallCost: '$35', badge: 'Cine 4K', image: 'https://fibextelecom.com/wp-content/uploads/2023/11/background-fibex-play-1.png', benefits: ['Canales en vivo y catálogo On-Demand', 'Hasta 4 pantallas simultáneas en 4K', 'Cero buffering en deportes en vivo'] },
        { id: 'p-5', name: 'Plan Familiar 600 Wi-Fi 6', category: 'Familiar', speed: '600 Mbps Alta Cobertura', price: '38', oldPrice: '45', period: '/mes', installCost: '$15 Promo', oldInstallCost: '$40', badge: 'Promo Hogar', image: './assets/familiar-600.jpg', benefits: ['Más de 15 dispositivos simultáneos', 'Optimizado para Router Wi-Fi 6', 'Acceso a beneficios Club Fibex'] },
        { id: 'p-6', name: 'Plan Familiar Total 800', category: 'Familiar', speed: '800 Mbps Multi-Dispositivo', price: '48', oldPrice: '', period: '/mes', installCost: '$20 Promo', oldInstallCost: '$40', badge: '', image: './assets/familiar-800.jpg', benefits: ['Máximo rendimiento para hogares grandes', 'Videollamadas, streaming y gaming a la vez', 'Soporte técnico prioritario'] },
        { id: 'p-7', name: 'Plan Gamer Pro 1 Gbps', category: 'Gamer', speed: '1 Gbps Simétrico', price: '55', oldPrice: '65', period: '/mes', installCost: '$20 Promo', oldInstallCost: '$40', badge: 'Baja Latencia', image: 'https://fibextelecom.com/wp-content/uploads/2023/11/hombre-sentado-audifonos.png', benefits: ['Velocidad 100% simétrica', 'Ruteo optimizado para ping ultra bajo', 'Ideal para Twitch, Kick y eSports'] },
        { id: 'p-8', name: 'Plan Gamer Stream 600', category: 'Gamer', speed: '600 Mbps Simétricos', price: '42', oldPrice: '', period: '/mes', installCost: '$25', oldInstallCost: '', badge: 'eSports', image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=900&q=80', benefits: ['Cero pérdida de paquetes', 'Descarga juegos AAA en minutos', 'Asistencia avanzada para NAT'] },
        { id: 'p-9', name: 'Fibex PyME Pro 500', category: 'Empresas / PyMEs', speed: '500 Mbps Corporativo', price: '75', oldPrice: '90', period: '/mes', installCost: '$35', oldInstallCost: '$60', badge: 'Empresarial', image: 'https://fibextelecom.com/wp-content/uploads/2023/11/mapa-ciudades-1.png', benefits: ['Soporte técnico prioritario', 'Ideal para puntos de venta y nube', 'Facturación fiscal y asesor dedicado'] },
        { id: 'p-10', name: 'Fibex Dedicado 1 Gbps', category: 'Empresas / PyMEs', speed: '1 Gbps + IP Dedicada', price: '160', oldPrice: '', period: '/mes', installCost: 'Incluida', oldInstallCost: '$100', badge: 'SLA 99.9%', image: './assets/dedicado-1gbps.jpg', benefits: ['IP pública fija incluida', 'Acuerdo de nivel de servicio (SLA)', 'Monitoreo proactivo 24/7'] },
        { id: 'p-11', name: 'Router Wi-Fi 6 ONT Dual Band', category: 'Equipos & Hardware', speed: 'AX3000 • 4 Puertos Gigabit', price: '65', oldPrice: '80', period: 'Pago único', installCost: 'Incluida', oldInstallCost: '', badge: 'WiFi 360', image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=800&q=80', benefits: ['Aprovecha hasta 1 Gbps por Wi-Fi', 'Mayor alcance y menor interferencia', 'Configuración incluida'] },
        { id: 'p-12', name: 'Mini UPS Respaldo Eléctrico', category: 'Equipos & Hardware', speed: 'Hasta 6 Horas Autonomía', price: '32', oldPrice: '38', period: 'Pago único', installCost: 'Incluida', oldInstallCost: '', badge: 'Esencial', image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=800&q=80', benefits: ['Mantén tu fibra activa sin luz', 'Compatible con ONT y Router', 'Protección contra fluctuaciones'] },
        { id: 'p-13', name: 'Roku Express 4K', category: 'Equipos & Hardware', speed: 'Streaming 4K HDR', price: '48', oldPrice: '58', period: 'Pago único', installCost: 'Incluida', oldInstallCost: '', badge: 'Streaming', image: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&w=800&q=80', benefits: ['Convierte tu TV en Smart TV 4K', 'Listo para Fibex Play', 'Plug & Play inmediato'] },
        { id: 'p-14', name: 'Oficina Móvil + Credix Fibex', category: 'Ecosistema & Alianzas', speed: 'Autogestión + Cuotas 0%', price: '15', oldPrice: '', period: 'Inicial', installCost: 'Financiada', oldInstallCost: '', badge: 'Alianza Credix', image: 'https://fibextelecom.com/wp-content/uploads/2023/09/mockup-app-fibex.png', benefits: ['Financia instalación y equipo Wi-Fi 6', 'Gestiona tu saldo desde Oficina Móvil', 'Aprobación inmediata'] },
        { id: 'p-15', name: 'Club Fibex + Seguros', category: 'Ecosistema & Alianzas', speed: 'Fibex Play + Protección', price: '10', oldPrice: '15', period: '/mes adicional', installCost: 'Gratis', oldInstallCost: '', badge: 'Club Fibex', image: 'https://fibextelecom.com/wp-content/uploads/2023/11/mujer-club-fibex-02.png', benefits: ['Asistencia con La Internacional de Seguros', 'Descuentos en comercios Club Fibex', 'Acceso a Fibex Play incluido'] },
        { id: 'p-16', name: 'Cámara Indooria 360° Visión Nocturna', category: 'Ecosistema & Alianzas', speed: '3MP • 360° Horiz. / 120° Vert.', price: '45', oldPrice: '', period: 'Pago único', installCost: 'Config. en App', oldInstallCost: '', badge: 'Cámaras 360°', image: './assets/niu-indooria-360.jpg', benefits: ['Visión nocturna IR 10m y audio bidireccional', 'Diferencia personas, mascotas y sirena integrada', 'Nube segura 7-30 días • WiFi 2.4 GHz'] },
        { id: 'p-17', name: 'Cámara Outdooria Exterior IP65', category: 'Ecosistema & Alianzas', speed: '2MP Full HD • Batería 5000 mAh', price: '70', oldPrice: '', period: 'Pago único', installCost: 'Autoinstalable', oldInstallCost: '', badge: 'Exterior IP65', image: './assets/niu-outdooria-ip65.jpg', benefits: ['Exterior IP65 adaptable a panel solar', 'Sensor PIR de alta precisión (hasta 85m)', 'Audio bidireccional, sirena y visión nocturna'] },
        { id: 'p-18', name: 'Video Timbre Inteligente Niu', category: 'Ecosistema & Alianzas', speed: 'Detección Paquetes + Chime', price: '89', oldPrice: '', period: 'Pago único', installCost: 'Fácil Config.', oldInstallCost: '', badge: 'Smart Entry', image: './assets/niu-video-timbre.jpg', benefits: ['Detección de paquetes y alertas vía App', 'Respuestas automáticas de voz y videomensajes', 'Visión clara en baja luz y cambio de voz'] },
        { id: 'p-19', name: 'Kit Alarma Casa Protegida', category: 'Ecosistema & Alianzas', speed: '50 Zonas • Sirena 105 dB + SMS', price: '279', oldPrice: '', period: 'Pago único', installCost: 'Respaldo 4h', oldInstallCost: '', badge: '50 Zonas', image: './assets/niu-kit-alarma.jpg', benefits: ['Controla hasta 50 sensores inalámbricos', 'Alertas inmediatas por SMS y App iOS/Android', 'Incluye sensor puerta/ventana y 2 controles'] },
        { id: 'p-20', name: 'Combo Pack Blindaje Total', category: 'Ecosistema & Alianzas', speed: 'Indooria Nocturna + Outdooria IP65', price: '100', oldPrice: '115', period: 'Combo Dúo', installCost: 'Fácil Config.', oldInstallCost: '', badge: 'Combo Top', image: './assets/niu-combo-blindaje.jpg', benefits: ['Protección interior 360° + exterior IP65', 'Batería de respaldo exterior 5000 mAh', 'Control unificado desde la App Niu'] },
        { id: 'p-21', name: 'Plan Full Seguridad Niu Protector', category: 'Ecosistema & Alianzas', speed: 'Outdooria + Kit T1SPRO + 30d Nube', price: '391', oldPrice: '', period: 'Paquete Integral', installCost: 'Incluida', oldInstallCost: '', badge: 'Plan Full 24/7', image: './assets/niu-plan-full.jpg', benefits: ['30 días de monitoreo y reacción motorizada 24/7', '30 días de grabación en la nube y soporte técnico', 'Servicio de instalación profesional incluido'] }
    ]
};

export const BOOK_PAGES = [
    { id: 'cover', title: 'Portada Oficial', short: 'Portada', section: 'cover', desc: 'Bienvenida e información oficial de Fibex Telecom.' },
    { id: 'offers', title: 'Promociones & Índice', short: 'Ofertas', section: 'offers', desc: 'Ofertas activas e índice clasificado por categoría.' },
    { id: 'cat-conectados', title: 'Planes Conectados', short: 'Conectados', section: 'catalog', category: 'Conectados', desc: 'Teletrabajo, estudios y navegación estable 100% fibra óptica.' },
    { id: 'cat-cinefilos', title: 'Planes Cinéfilos', short: 'Cinéfilos', section: 'catalog', category: 'Cinéfilos', desc: 'Streaming 4K Ultra HD sin cortes con Fibex Play incluido.' },
    { id: 'cat-familiar', title: 'Planes Familiar', short: 'Familiar', section: 'catalog', category: 'Familiar', desc: 'Alta cobertura Wi-Fi 6 para múltiples dispositivos en el hogar.' },
    { id: 'cat-gamer', title: 'Planes Gamer', short: 'Gamer', section: 'catalog', category: 'Gamer', desc: 'Velocidad simétrica hasta 1 Gbps con ruteo de baja latencia.' },
    { id: 'cat-empresas', title: 'Empresas / PyMEs', short: 'Empresas', section: 'catalog', category: 'Empresas / PyMEs', desc: 'Conectividad corporativa con SLA, IP dedicada y soporte prioritario.' },
    { id: 'cat-equipos', title: 'Equipos & Hardware', short: 'Equipos', section: 'catalog', category: 'Equipos & Hardware', desc: 'Routers Wi-Fi 6, Mini UPS de respaldo eléctrico y Streaming 4K.' },
    { id: 'cat-alianzas', title: 'Ecosistema & Alianzas', short: 'Alianzas', section: 'catalog', category: 'Ecosistema & Alianzas', desc: 'Credix Fibex, Club Fibex + Seguros y seguridad SmartBuy / Niu Protector.' },
    { id: 'all', title: 'Catálogo Completo', short: 'Todo', section: 'catalog', category: 'Todos', desc: 'Buscador global y comparación completa de todas las categorías.' }
];

export const CLASSIFIED_GROUPS = [
    {
        id: 'residencial',
        title: 'Planes Residenciales • Fibra Óptica Hogar',
        subtitle: 'Velocidades simétricas ilimitadas diseñadas para cada estilo de conexión',
        accent: '#00D4FF',
        categories: [
            { name: 'Conectados', desc: 'Teletrabajo, estudios y navegación estable 100% fibra.' },
            { name: 'Cinéfilos', desc: 'Streaming 4K Ultra HD sin cortes con Fibex Play incluido.' },
            { name: 'Familiar', desc: 'Alta cobertura Wi-Fi 6 para múltiples dispositivos en casa.' },
            { name: 'Gamer', desc: '1 Gbps simétrico con ruteo optimizado de baja latencia.' }
        ]
    },
    {
        id: 'corporativo',
        title: 'Soluciones Corporativas y Equipamiento',
        subtitle: 'Infraestructura dedicada para negocios y hardware optimizado para tu red',
        accent: '#3b82f6',
        categories: [
            { name: 'Empresas / PyMEs', desc: 'Conectividad empresarial con SLA, IP dedicada y soporte 24/7.' },
            { name: 'Equipos & Hardware', desc: 'Routers Wi-Fi 6, Mini UPS de respaldo eléctrico y Streaming 4K.' }
        ]
    },
    {
        id: 'ecosistema',
        title: 'Beneficios, Ecosistema & Alianzas',
        subtitle: 'Financiamiento Credix, Club Fibex + Seguros y seguridad inteligente Niu Protector',
        accent: '#a78bfa',
        categories: [
            { name: 'Ecosistema & Alianzas', desc: 'Alianzas comerciales, cámaras inteligentes, alarmas y planes de protección.' }
        ]
    }
];

export function cloneDefaultCatalog() {
    return JSON.parse(JSON.stringify(DEFAULT_CATALOG));
}

export function loadLocalCatalog() {
    try {
        const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
        if (!raw) return cloneDefaultCatalog();
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.plans)) return parsed;
    } catch {}
    return cloneDefaultCatalog();
}

export function saveLocalCatalog(data) {
    try {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(data));
    } catch {}
}

export function getAppBaseDir() {
    const clean = window.location.href.split('?')[0].split('#')[0];
    return clean.replace(/[^/]*$/, '');
}

export function getWebCatalogUrl(advId = null) {
    const base = `${getAppBaseDir()}index.html`;
    return advId ? `${base}?asesor=${encodeURIComponent(advId)}` : base;
}

export function getMobileCatalogUrl(advId = null) {
    const base = `${getAppBaseDir()}movil.html`;
    return advId ? `${base}?asesor=${encodeURIComponent(advId)}` : base;
}

export function extractAdvisorParam() {
    const params = new URLSearchParams(window.location.search);
    let id = params.get('asesor');
    if (!id && window.location.hash.includes('asesor=')) {
        id = window.location.hash.split('asesor=')[1].split('&')[0];
    }
    return {
        advisorId: id ? decodeURIComponent(id).trim() : null,
        vista: (params.get('vista') || '').toLowerCase()
    };
}

export function isCutoutImage(url) {
    if (!url) return false;
    const lower = url.toLowerCase();
    return lower.endsWith('.png') && !lower.includes('background-fibex-play');
}

export function esc(str) {
    return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

export function buildPlanWhatsAppURL(catalogData, adv, p, clientName = '', clientZone = '') {
    const phone = adv ? adv.phone : ((catalogData.config && catalogData.config.centralPhone) || '584120000000');
    let msg = `¡Hola${adv ? ' ' + adv.name : ''}! Me interesa solicitar el *${p.name}* (${p.speed})\n`;
    msg += `• Categoría: ${p.category}\n`;
    msg += `• Mensualidad: *$${p.price} ${p.period}*\n`;
    msg += `• Costo de Instalación: *${p.installCost}*\n`;
    if (adv) msg += `• Asesor: ${adv.name} (${adv.code})\n`;
    if (clientName) msg += `• Cliente: ${clientName}\n`;
    if (clientZone) msg += `• Zona / Sector: ${clientZone}\n`;
    msg += `\n¿Podrías confirmarme disponibilidad en mi zona?`;
    return `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
}

let currentManifestBlobUrl = null;
export function updateDynamicManifest(adv, surfaceLabel = 'web') {
    const manifestLink = document.getElementById('app-manifest-link');
    const appleTitle = document.getElementById('apple-app-title');
    const appName = adv ? `Fibex • ${adv.name}` : 'Fibex Telecom • Catálogo Portátil';
    const shortName = adv ? `Fibex ${adv.name.split(' ')[0]}` : 'Fibex Catálogo';
    const startUrl = getMobileCatalogUrl(adv ? adv.id : null);

    document.title = adv
        ? `${adv.name} | Catálogo ${surfaceLabel === 'movil' ? 'Celular' : 'Web'} Fibex Telecom`
        : (surfaceLabel === 'movil' ? 'Fibex Portátil | App Celular Oficial' : 'Catálogo Digital Oficial | Fibex Telecom');

    if (appleTitle) appleTitle.setAttribute('content', shortName);

    if (manifestLink) {
        try {
            const baseHref = getAppBaseDir();
            const iconAbs = `${baseHref}assets/fibex-app-icon.png`;
            const manifestObj = {
                name: appName,
                short_name: shortName,
                description: 'Catálogo Digital Portátil 100% Fibra Óptica FTTH de Fibex Telecom.',
                start_url: startUrl,
                scope: baseHref,
                display: 'standalone',
                orientation: 'portrait-primary',
                background_color: '#02081A',
                theme_color: '#02081A',
                lang: 'es',
                icons: [{ src: iconAbs, sizes: '512x512', type: 'image/png', purpose: 'any maskable' }]
            };
            if (currentManifestBlobUrl) URL.revokeObjectURL(currentManifestBlobUrl);
            const blob = new Blob([JSON.stringify(manifestObj)], { type: 'application/manifest+json' });
            currentManifestBlobUrl = URL.createObjectURL(blob);
            manifestLink.href = currentManifestBlobUrl;
        } catch {}
    }
}

export function generateQRCardPNG(activeQRContext, qrContainerEl, notify) {
    const qrCanvas = qrContainerEl.querySelector('canvas');
    const qrImg = qrContainerEl.querySelector('img');
    const source = qrCanvas || qrImg;
    if (!source) {
        if (notify) notify('Generando QR, intenta de nuevo');
        return;
    }

    const canvas = document.createElement('canvas');
    canvas.width = 720;
    canvas.height = 960;
    const ctx = canvas.getContext('2d');

    const grad = ctx.createLinearGradient(0, 0, 720, 960);
    grad.addColorStop(0, '#000C56');
    grad.addColorStop(0.55, '#02081A');
    grad.addColorStop(1, '#051E4A');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 720, 960);

    ctx.strokeStyle = 'rgba(0, 212, 255, 0.08)';
    ctx.lineWidth = 1;
    for (let x = 0; x <= 720; x += 48) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 960); ctx.stroke();
    }
    for (let y = 0; y <= 960; y += 48) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(720, y); ctx.stroke();
    }

    const borderGrad = ctx.createLinearGradient(0, 0, 720, 960);
    borderGrad.addColorStop(0, '#26FEBF');
    borderGrad.addColorStop(1, '#00D4FF');
    ctx.strokeStyle = borderGrad;
    ctx.lineWidth = 6;
    ctx.strokeRect(24, 24, 672, 912);

    ctx.fillStyle = '#26FEBF';
    ctx.font = 'bold 22px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('CATÁLOGO PORTÁTIL OFICIAL • FTTH', 360, 95);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 50px Plus Jakarta Sans, sans-serif';
    ctx.fillText('FIBEX TELECOM', 360, 155);

    ctx.shadowColor = 'rgba(38, 254, 191, 0.35)';
    ctx.shadowBlur = 32;
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.roundRect(160, 210, 400, 400, 28);
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.drawImage(source, 195, 245, 330, 330);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 34px Plus Jakarta Sans, sans-serif';
    ctx.fillText(activeQRContext.title, 360, 685);

    ctx.fillStyle = '#26FEBF';
    ctx.font = '600 22px Inter, sans-serif';
    ctx.fillText(activeQRContext.subtitle, 360, 730);

    ctx.fillStyle = '#00D4FF';
    ctx.font = '600 21px monospace';
    ctx.fillText(activeQRContext.phoneText, 360, 778);

    ctx.fillStyle = 'rgba(38, 254, 191, 0.14)';
    ctx.beginPath();
    ctx.roundRect(100, 825, 520, 64, 18);
    ctx.fill();
    ctx.strokeStyle = 'rgba(38, 254, 191, 0.45)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 20px Inter, sans-serif';
    ctx.fillText('Escanea el QR para abrir en tu celular', 360, 864);

    const link = document.createElement('a');
    link.download = `QR-Fibex-${activeQRContext.title.replace(/\s+/g, '-')}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    if (notify) notify('Tarjeta QR descargada en PNG');
}
