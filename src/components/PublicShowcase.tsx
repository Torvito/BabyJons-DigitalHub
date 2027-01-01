import React from 'react';
import { Sparkles, MessageSquare, Music, Radio } from 'lucide-react';
import { TikTokShowcase } from './TikTokShowcase';
import { waLink } from '../data/initialData';

export const PublicShowcase: React.FC = () => {
  return (
    <div className="space-y-12">
      {/* Hero Banner with Baby Jons Neon Portrait & Value Proposition */}
      <div id="inicio" className="relative bg-gradient-to-b from-slate-900 via-[#0E1524] to-slate-950 p-6 sm:p-10 lg:p-12 rounded-3xl border border-slate-800 overflow-hidden glow-card">
        {/* Glow ambient background orbs */}
        <div className="absolute -right-24 -bottom-24 w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -left-20 -top-20 w-80 h-80 bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Text Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-bold px-3.5 py-1.5 rounded-full">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>CREADOR · INFLUENCER · MÚSICA URBANA — ZARAGOZA</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight uppercase">
              Promociono negocios de Zaragoza{' '}
              <span className="gradient-text italic">ante la comunidad latina</span>
            </h1>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
              Baby Jons — creador, influencer y cantante de música urbana. Visita, contenido y música en una sola pieza para tu negocio. Presupuesto solo por WhatsApp.
            </p>

            {/* Quick credibility stats */}
            <div className="grid grid-cols-3 gap-3 pt-1 border-t border-slate-800/80">
              <div>
                <span className="text-xl sm:text-2xl font-black text-amber-400 block">20,5 mil</span>
                <span className="text-[11px] text-slate-400">seguidores en TikTok (28-12-2026)</span>
              </div>
              <div>
                <span className="text-xl sm:text-2xl font-black text-indigo-400 block">245,7 mil</span>
                <span className="text-[11px] text-slate-400">me gusta acumulados</span>
              </div>
              <div>
                <span className="text-xl sm:text-2xl font-black text-emerald-400 block">Zaragoza</span>
                <span className="text-[11px] text-slate-400">comunidad nicaragüense y latina</span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a href={waLink('Hola Baby Jons, quiero presupuesto para promocionar mi negocio en Zaragoza.')} target="_blank" rel="noopener noreferrer" className="bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition flex items-center gap-2">
                <MessageSquare className="w-4 h-4" /><span>Pedir presupuesto por WhatsApp</span>
              </a>
              <a href="#musica" className="bg-slate-800/90 hover:bg-slate-700 text-slate-200 text-xs sm:text-sm font-semibold px-5 py-3.5 rounded-xl border border-slate-700 transition flex items-center gap-2">
                <Music className="w-4 h-4 text-indigo-400" /><span>Escuchar mi música</span>
              </a>
            </div>
          </div>

          {/* Baby Jons Profile Art Card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative group max-w-sm w-full">
              {/* Outer Neon Glow Ring */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-3xl blur-lg opacity-60 group-hover:opacity-100 transition duration-500 animate-pulse" />
              
              <div className="relative bg-slate-950 rounded-3xl p-3 border border-indigo-500/40 overflow-hidden shadow-2xl">
                <div className="relative aspect-square rounded-2xl overflow-hidden bg-slate-900">
                  <img
                    src="/tiktok/profile-avatar.jpg"
                    alt="Baby Jons, imagen de perfil actual de TikTok"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-[25%_30%] group-hover:scale-105 transition duration-700"
                    style={{ objectPosition: '25% 30%' }}
                  />
                  {/* Neon overlay badge */}
                  <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-indigo-500/40 flex items-center gap-2">
                    <Radio className="w-3 h-3 text-red-400 animate-ping" />
                    <span className="text-[10px] font-extrabold text-white tracking-wider">@BABYJONS EN TIKTOK</span>
                  </div>

                  <div className="absolute bottom-3 inset-x-3 bg-slate-950/90 backdrop-blur-md p-3 rounded-xl border border-slate-800">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-xs font-bold text-white uppercase tracking-wider">Baby Jons</h4>
                        <p className="text-[10px] text-slate-400">Creador · Música urbana</p>
                      </div>
                      <a
                        href="https://www.tiktok.com/@babyjons"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-emerald-600 hover:bg-emerald-500 text-white text-[10px] font-bold px-2.5 py-1.5 rounded-lg transition flex items-center gap-1"
                      >
                        <span>TikTok</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      <TikTokShowcase />
    </div>
  );
};
