export const PRODUCT_IMAGES = [
  'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=300&h=400&fit=crop',
  'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=300&h=400&fit=crop',
  'https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?w=300&h=400&fit=crop',
  'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?w=300&h=400&fit=crop',
  'https://images.unsplash.com/photo-1477884213360-7e9d7dcc1e48?w=300&h=400&fit=crop',
  'https://images.unsplash.com/photo-1560807707-8cc77767d783?w=300&h=400&fit=crop',
  'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=300&h=400&fit=crop',
  'https://images.unsplash.com/photo-1552053831-71594a27632d?w=300&h=400&fit=crop',
  'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=300&h=400&fit=crop',
  'https://images.unsplash.com/photo-1561037404-61cd46aa615b?w=300&h=400&fit=crop',
]

export const PRODUCT_IMGS_WIDE = [
  'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=400&h=300&fit=crop',
  'https://images.unsplash.com/photo-1591337676887-a217a6970a8a?w=400&h=300&fit=crop',
  'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop',
  'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop',
  'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=400&h=300&fit=crop',
  'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=300&fit=crop',
  'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=400&h=300&fit=crop',
  'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&h=300&fit=crop',
]

export interface ProductCandidate {
  id: string
  name: string
  category: string
  market: string
  image: string
  demand_score: number
  saturation_score: number
  margin_score: number
  market_fit_score: number
  trend_score: number
  overall_score: number
  sources_detected: string[]
  summary_reason: string
  growth_data: number[]
  stats: { value: string; label: string }[]
}

export const DISCOVERY_PRODUCTS: ProductCandidate[] = [
  {
    id: 'p1',
    name: 'Cepillo eléctrico limpiador para mascotas',
    category: 'Mascotas',
    market: 'PE · MX',
    image: PRODUCT_IMAGES[0],
    demand_score: 87,
    saturation_score: 34,
    margin_score: 72,
    market_fit_score: 91,
    trend_score: 85,
    overall_score: 88,
    sources_detected: ['Kalodata', 'Minea', 'TikTok'],
    summary_reason: 'Detectado en 3 fuentes. Crecimiento sostenido en Kalodata. Saturación media-baja. Buen fit para Perú.',
    growth_data: [12, 19, 24, 31, 28, 38, 45, 52, 61, 74, 82, 88],
    stats: [{ value: '12.4k', label: 'ventas' }, { value: '38%', label: 'margen' }, { value: '4.1★', label: 'rating' }],
  },
  {
    id: 'p2',
    name: 'Collar GPS sin suscripción mensual',
    category: 'Mascotas',
    market: 'MX · CO',
    image: PRODUCT_IMAGES[5],
    demand_score: 93,
    saturation_score: 41,
    margin_score: 61,
    market_fit_score: 88,
    trend_score: 92,
    overall_score: 91,
    sources_detected: ['Minea', 'Facebook', 'TikTok', 'Kalodata'],
    summary_reason: 'Top 5 en Facebook Ads Library. Validado en 4 fuentes. Demanda muy alta, saturación media.',
    growth_data: [22, 31, 40, 45, 55, 63, 71, 76, 82, 88, 91, 93],
    stats: [{ value: '34.7k', label: 'ventas' }, { value: '29%', label: 'margen' }, { value: '#5', label: 'rank FB' }],
  },
  {
    id: 'p3',
    name: 'Bebedero automático portátil para viajes',
    category: 'Mascotas',
    market: 'PE · MX · CO',
    image: PRODUCT_IMAGES[3],
    demand_score: 81,
    saturation_score: 22,
    margin_score: 85,
    market_fit_score: 94,
    trend_score: 78,
    overall_score: 86,
    sources_detected: ['FastMoss', 'Kalodata'],
    summary_reason: 'Baja saturación, margen excelente. Crecimiento del 18% en el último mes. Detectado en FastMoss.',
    growth_data: [8, 14, 18, 22, 27, 33, 38, 44, 51, 58, 67, 78],
    stats: [{ value: '21.2k', label: 'ventas' }, { value: '51%', label: 'margen' }, { value: '↑18%', label: 'crecimiento' }],
  },
  {
    id: 'p4',
    name: 'Cortaúñas con luz LED para perros',
    category: 'Mascotas',
    market: 'PE · AR',
    image: PRODUCT_IMAGES[1],
    demand_score: 74,
    saturation_score: 28,
    margin_score: 79,
    market_fit_score: 83,
    trend_score: 71,
    overall_score: 79,
    sources_detected: ['Minea', 'Facebook'],
    summary_reason: 'Detectado en Minea y FB Ads. Saturación baja. Margen sólido. Oportunidad para mercados LATAM.',
    growth_data: [5, 11, 16, 22, 27, 31, 37, 42, 48, 55, 62, 71],
    stats: [{ value: '8.1k', label: 'ventas' }, { value: '44%', label: 'margen' }, { value: '#23', label: 'rank FB' }],
  },
  {
    id: 'p5',
    name: 'Dispensador de premios interactivo',
    category: 'Mascotas',
    market: 'MX · CL',
    image: PRODUCT_IMAGES[4],
    demand_score: 69,
    saturation_score: 45,
    margin_score: 66,
    market_fit_score: 77,
    trend_score: 65,
    overall_score: 71,
    sources_detected: ['Kalodata', 'TikTok'],
    summary_reason: 'Tendencia estable en TikTok. Saturación media. Buenas señales para México y Chile.',
    growth_data: [14, 18, 21, 24, 26, 29, 32, 35, 38, 42, 47, 65],
    stats: [{ value: '9.3k', label: 'ventas' }, { value: '36%', label: 'margen' }, { value: '3.9★', label: 'rating' }],
  },
  {
    id: 'p6',
    name: 'Cama elevada de enfriamiento para verano',
    category: 'Mascotas',
    market: 'PE · MX',
    image: PRODUCT_IMAGES[7],
    demand_score: 82,
    saturation_score: 31,
    margin_score: 78,
    market_fit_score: 89,
    trend_score: 88,
    overall_score: 85,
    sources_detected: ['FastMoss', 'Kalodata', 'TikTok'],
    summary_reason: 'Crecimiento del 31% MoM. Temporada alta. Detectado en 3 fuentes con métricas sólidas.',
    growth_data: [10, 15, 22, 29, 35, 41, 50, 59, 67, 74, 82, 88],
    stats: [{ value: '18k', label: 'ventas' }, { value: '47%', label: 'margen' }, { value: '↑31%', label: 'crecimiento' }],
  },
  {
    id: 'p7',
    name: 'Manta ortopédica para mascotas senior',
    category: 'Mascotas',
    market: 'PE · CO',
    image: PRODUCT_IMAGES[6],
    demand_score: 63,
    saturation_score: 19,
    margin_score: 71,
    market_fit_score: 74,
    trend_score: 60,
    overall_score: 68,
    sources_detected: ['Pipiads', 'Facebook'],
    summary_reason: 'Saturación muy baja, nicho específico. CPA estimado competitivo. Buena oportunidad de entrada.',
    growth_data: [6, 9, 13, 17, 20, 23, 27, 31, 36, 42, 51, 60],
    stats: [{ value: '5.8k', label: 'ventas' }, { value: '42%', label: 'margen' }, { value: '$12', label: 'CPA est.' }],
  },
  {
    id: 'p8',
    name: 'Shampoo en espuma seca para gatos',
    category: 'Mascotas',
    market: 'MX · AR · CL',
    image: PRODUCT_IMAGES[8],
    demand_score: 76,
    saturation_score: 27,
    margin_score: 88,
    market_fit_score: 81,
    trend_score: 73,
    overall_score: 78,
    sources_detected: ['Pipiads', 'FastMoss'],
    summary_reason: 'Margen excelente (55%). Baja saturación. Señales positivas en pipiads. Fit para gatos alto.',
    growth_data: [11, 16, 21, 28, 33, 39, 44, 51, 57, 63, 69, 73],
    stats: [{ value: '6.2k', label: 'ventas' }, { value: '55%', label: 'margen' }, { value: '$8', label: 'CPA est.' }],
  },
]

export const SOURCES = ['TikTok', 'Facebook', 'Kalodata', 'Minea', 'FastMoss', 'Pipiads']

export const ANGLE_TYPES = ['Problema/Solución', 'Demostración', 'Wow Factor', 'UGC', 'Testimonial', 'Oferta', 'Before/After']

export interface Creative {
  id: string
  product_id: string
  platform: string
  thumbnail: string
  duration: string
  hook_text: string
  angle_type: string
  views: string
  date: string
  selected: boolean
}

export function generateCreatives(productId: string, count = 12): Creative[] {
  const platforms = ['TikTok', 'Facebook', 'Kalodata', 'Minea', 'FastMoss', 'Pipiads']
  const angles = ANGLE_TYPES
  const hooks = [
    'Tu mascota lo necesita y no lo sabe',
    '¿Por qué todos los dueños de perros están comprando esto?',
    'Lo probé por 7 días y esto pasó',
    'El error que cometen el 90% de dueños de mascotas',
    'Mi perro nunca había estado tan tranquilo hasta que...',
    'Esto cambió mi vida como dueño de mascota',
    'Nadie te dice esto sobre el cuidado de mascotas',
    '3 razones por las que necesitas este producto hoy',
  ]
  const durations = ['0:15', '0:22', '0:30', '0:45', '1:02', '0:18', '0:35', '0:28']
  const viewsCounts = ['2.4M', '1.1M', '890k', '3.2M', '540k', '1.8M', '720k', '410k', '2.1M', '660k']
  const dates = ['Hace 2 días', 'Hace 5 días', 'Hace 1 semana', 'Hace 2 semanas', 'Hace 3 semanas', 'Hace 1 mes']

  return Array.from({ length: count }, (_, i) => ({
    id: `${productId}_c${i + 1}`,
    product_id: productId,
    platform: platforms[i % platforms.length],
    thumbnail: PRODUCT_IMAGES[i % PRODUCT_IMAGES.length],
    duration: durations[i % durations.length],
    hook_text: hooks[i % hooks.length],
    angle_type: angles[i % angles.length],
    views: viewsCounts[i % viewsCounts.length],
    date: dates[i % dates.length],
    selected: false,
  }))
}
