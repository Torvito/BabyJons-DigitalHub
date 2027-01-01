import React from 'react';
import { MessageSquare } from 'lucide-react';
import { waLink } from '../data/initialData';

const LINKS = [['#media-kit','Media kit'],['#musica','Música'],['#paquetes','Paquetes'],['#casos','Casos'],['#faq','FAQ']];
export const Navbar: React.FC = () => (
  <header className="sticky top-0 z-40 bg-slate-950/90 backdrop-blur-md border-b border-slate-800/80">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-20">
      <a href="#inicio" className="flex items-center gap-3">
        <img src="/tiktok/profile-avatar.jpg" alt="Baby Jons" className="w-12 h-12 rounded-2xl object-cover border-2 border-indigo-500/40" />
        <span>
          <span className="text-xl font-extrabold text-white tracking-tight block">BABY JONS</span>
          <span className="text-[11px] text-slate-400">Creador · Influencer · Música urbana — Zaragoza</span>
        </span>
      </a>
      <nav className="hidden md:flex items-center gap-4 text-xs font-bold text-slate-300">
        {LINKS.map(([href,label]) => <a key={href} href={href} className="hover:text-white">{label}</a>)}
      </nav>
      <a href={waLink('Hola Baby Jons, quiero presupuesto para promocionar mi negocio en Zaragoza.')} target="_blank" rel="noopener noreferrer" className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-2">
        <MessageSquare className="w-4 h-4" /><span className="hidden sm:inline">WhatsApp</span>
      </a>
    </div>
  </header>
);
