import { Service, CaseStudy, Testimonial } from './types';

export const SERVICES: Service[] = [
  {
    id: 'video-ads',
    title: 'Video Ads',
    description: 'Creamos anuncios de video impactantes que capturan la atención y generan conversiones.',
    icon: '🎬',
    benefits: [
      'Storytelling visual atractivo',
      'Optimización para múltiples plataformas',
      'A/B testing de creativos',
      'Métricas de engagement avanzadas',
    ],
  },
  {
    id: 'social-media',
    title: 'Social Media Marketing',
    description: 'Estrategias integrales en redes sociales que construyen comunidad y aumentan el alcance.',
    icon: '📱',
    benefits: [
      'Gestión de contenido orgánico',
      'Campañas pagadas optimizadas',
      'Community management',
      'Análisis de audiencia detallado',
    ],
  },
  {
    id: 'google-meta',
    title: 'Google & Meta Ads',
    description: 'Campañas PPC de alto rendimiento que maximizan el retorno de inversión publicitaria.',
    icon: '🎯',
    benefits: [
      'Optimización de pujas automática',
      'Segmentación de audiencia avanzada',
      'Remarketing personalizado',
      'Reportes de rendimiento en tiempo real',
    ],
  },
  {
    id: 'creative-strategy',
    title: 'Estrategia Creativa',
    description: 'Desarrollo de conceptos creativos que conectan emocionalmente con tu audiencia objetivo.',
    icon: '✨',
    benefits: [
      'Brand positioning estratégico',
      'Conceptos creativos únicos',
      'Adaptación multicultural',
      'Testing de mensajes',
    ],
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'ecommerce-fashion',
    company: 'ModaExpress',
    industry: 'E-commerce de Moda',
    challenge: 'Baja tasa de conversión en campañas de Meta Ads y alto costo por adquisición.',
    solution: 'Implementamos estrategia de remarketing personalizado con creativos optimizados para cada etapa del funnel.',
    metrics: {
      before: {
        roas: 2.1,
        cpa: 450,
        conversionRate: 1.2,
      },
      after: {
        roas: 6.8,
        cpa: 180,
        conversionRate: 3.8,
      },
    },
    image: '/images/case-study-1.jpg',
  },
  {
    id: 'saas-b2b',
    company: 'TechFlow',
    industry: 'Software B2B',
    challenge: 'Dificultad para generar leads cualificados en Google Ads con presupuesto limitado.',
    solution: 'Creamos campañas de búsqueda con palabras clave long-tail y landing pages optimizadas para conversión.',
    metrics: {
      before: {
        roas: 1.5,
        cpa: 1200,
        conversionRate: 2.1,
      },
      after: {
        roas: 4.2,
        cpa: 380,
        conversionRate: 8.7,
      },
    },
    image: '/images/case-study-2.jpg',
  },
  {
    id: 'food-delivery',
    company: 'SaborRápido',
    industry: 'Delivery de Comida',
    challenge: 'Necesidad de aumentar órdenes en horarios pico con presupuesto eficiente.',
    solution: 'Implementamos campañas de TikTok Ads con contenido viral y segmentación por ubicación y horarios.',
    metrics: {
      before: {
        roas: 1.8,
        cpa: 280,
        conversionRate: 4.5,
      },
      after: {
        roas: 3.9,
        cpa: 120,
        conversionRate: 12.3,
      },
    },
    image: '/images/case-study-3.jpg',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'testimonial-1',
    name: 'María González',
    company: 'ModaExpress',
    role: 'CEO & Fundadora',
    content: 'Digit Ads transformó completamente nuestro marketing digital. En solo 6 meses, aumentamos nuestro ROAS de 2.1x a 6.8x. Su equipo no solo entiende los números, sino que crea estrategias creativas que realmente conectan con nuestra audiencia.',
    avatar: '/images/avatar-1.jpg',
    rating: 5,
  },
  {
    id: 'testimonial-2',
    name: 'Carlos Mendoza',
    company: 'TechFlow',
    role: 'Director de Marketing',
    content: 'La calculadora de ROI nos ayudó a entender exactamente qué esperar de nuestras campañas. Los resultados superaron nuestras expectativas: redujimos nuestro CPA en un 68% y triplicamos nuestra tasa de conversión. Altamente recomendado.',
    avatar: '/images/avatar-2.jpg',
    rating: 5,
  },
  {
    id: 'testimonial-3',
    name: 'Ana Rodríguez',
    company: 'SaborRápido',
    role: 'CMO',
    content: 'El enfoque en TikTok Ads fue brillante. Digit Ads entendió perfectamente nuestra audiencia joven y creó contenido que se volvió viral. Nuestras órdenes aumentaron un 173% en horarios pico.',
    avatar: '/images/avatar-3.jpg',
    rating: 5,
  },
];
