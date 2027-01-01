// Baby Jons — datos públicos verificados. Sin datos de muestra, sin precios, sin PIN.
// Presupuesto solo por WhatsApp (decisión de Victor, 2026-12-28).
// El WhatsApp lo responde Baby Jons o un bot de atención.
export const WA_PHONE_BABY_JONS = '34631920479';
export const WA_DISPLAY = '+34 631 920 479';
export const waLink = (text: string) =>
  `https://wa.me/${WA_PHONE_BABY_JONS}?text=${encodeURIComponent(text)}`;

// Estadísticas públicas de TikTok capturadas el 28-12-2026 (auditoría CUE).
// No afirmar: cuenta verificada, media de vistas, % de audiencia por ciudad/edad.
export const STATS_CAPTURE_DATE = '28-12-2026';
export const MEDIA_KIT_STATS = [
  { value: '20,5 mil', label: 'seguidores en TikTok (@babyjons)' },
  { value: '245,7 mil', label: 'me gusta acumulados' },
  { value: '93,3 mil', label: 'vistas — publicación fijada de comunidad nicaragüense' },
  { value: '29,1 mil', label: 'vistas — «Otra Navidad», single propio fijado' },
];

export const PACKAGES = [
  {
    id: 'A', name: 'Pieza visita', badge: 'Para empezar',
    desc: 'Una pieza de TikTok grabada en tu negocio: visita, uso real del producto, mención, ubicación y llamada a la acción.',
    includes: ['1 pieza publicada en @babyjons', 'Enlace y captura de estadísticas a los 7 días', 'Tu negocio puede republicar la pieza en sus redes'],
  },
  {
    id: 'B', name: 'Presentación + seguimiento', badge: 'Recomendado',
    desc: 'Dos piezas: presentación de tu negocio y seguimiento 1–2 semanas después, para que la comunidad te recuerde.',
    includes: ['2 piezas publicadas en @babyjons', 'Comentario fijado con tu WhatsApp o enlace de reserva', 'Apartado en esta web con tu oferta y botón de WhatsApp', 'Informe de estadísticas a los 7 y 30 días'],
  },
  {
    id: 'C', name: 'Evento / lanzamiento', badge: 'Música en directo',
    desc: 'Anuncio del evento, presencia o actuación en directo según acuerdo y pieza resumen. Para aperturas, fiestas latinas y activaciones.',
    includes: ['Pieza de anuncio del evento', 'Presencia/actuación en directo según acuerdo', 'Pieza resumen posterior'],
  },
];

// Plantilla de casos reales: solo se publica un caso con permisos confirmados.
// Duo Latino: material recibido 28-12-2026, pendiente de permiso — NO se muestra en público.
export interface RealCase {
  id: string; business: string; sector: string; barrio?: string;
  deliverables: string[]; date?: string; videoUrl?: string;
  documentedResult?: string; testimonial?: string;
  permissions: { logo: boolean; testimonial: boolean; videoEmbed: boolean; results: boolean };
  pilot: boolean;
}
export const REAL_CASES: RealCase[] = [
  {
    id: 'duo-latino-pendiente', business: 'Restaurante Duo Latino', sector: 'Restaurante latino',
    deliverables: ['Vídeo ruta por Zaragoza hasta el restaurante'],
    permissions: { logo: false, testimonial: false, videoEmbed: false, results: false },
    pilot: true,
  },
];
export const PUBLISHABLE_CASES = REAL_CASES.filter(
  (c) => c.permissions.logo && c.permissions.videoEmbed,
);
