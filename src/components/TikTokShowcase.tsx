import React from 'react';
import { ArrowUpRight, Play } from 'lucide-react';

const TIKTOK_PROFILE_URL = 'https://www.tiktok.com/@babyjons';

const clips = [
  {
    image: '/tiktok/content-product.jpg',
    title: 'Producto & bienestar',
    description: 'Demostración de producto en formato vertical.'
  },
  {
    image: '/tiktok/content-beverages.jpg',
    title: 'Consumo & retail',
    description: 'Contenido de producto pensado para el scroll.'
  },
  {
    image: '/tiktok/content-tech.jpg',
    title: 'Tecnología & campañas',
    description: 'Presentación directa para audiencias sociales.'
  }
];

export const TikTokShowcase: React.FC = () => {
  return (
    <section
      aria-labelledby="tiktok-showcase-title"
      className="relative overflow-hidden rounded-3xl border border-fuchsia-500/20 bg-gradient-to-br from-[#171329] via-[#111a30] to-[#0b1824] p-6 sm:p-8 glow-card"
    >
      <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-fuchsia-600/20 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-cyan-500/15 blur-3xl pointer-events-none" />

      <div className="relative z-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(320px,0.9fr)] lg:items-center">
        <div className="max-w-xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-fuchsia-400/30 bg-fuchsia-500/10 px-3 py-1.5 text-[11px] font-bold text-fuchsia-200">
            <span className="flex h-5 w-5 items-center justify-center rounded-md bg-white text-[10px] font-black text-slate-950">♪</span>
            CONTENIDO REAL DEL CANAL
          </div>

          <div className="space-y-2">
            <h2 id="tiktok-showcase-title" className="text-2xl font-black tracking-tight text-white sm:text-3xl">
              Creatividad que ya se mueve en TikTok
            </h2>
            <p className="text-sm leading-relaxed text-slate-300">
              El estilo visual de Baby Jons parte de formatos cortos, demostraciones de producto y contenido social para hacer que las pymes se vean actuales en Zaragoza, Nicaragua y donde esté su audiencia.
            </p>
          </div>

          <a
            href={TIKTOK_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-xs font-extrabold text-slate-950 transition hover:bg-fuchsia-100"
          >
            <Play className="h-4 w-4 fill-current" />
            Ver @babyjons en TikTok
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {clips.map((clip) => (
            <a
              key={clip.title}
              href={TIKTOK_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-[9/16] overflow-hidden rounded-2xl border border-white/15 bg-slate-900 shadow-xl transition hover:-translate-y-1 hover:border-fuchsia-300/60"
              aria-label={`Ver ${clip.title} en el perfil de TikTok de Baby Jons`}
            >
              <img
                src={clip.image}
                alt={clip.title}
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950 via-slate-950/75 to-transparent p-3 pt-10">
                <p className="text-[10px] font-extrabold leading-tight text-white sm:text-xs">{clip.title}</p>
                <p className="mt-1 hidden text-[9px] leading-snug text-slate-300 sm:block">{clip.description}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
