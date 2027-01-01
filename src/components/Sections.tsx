import React, { useState } from 'react';
import { Music, Youtube, MessageSquare, Check, HelpCircle, Sparkles } from 'lucide-react';
import { MEDIA_KIT_STATS, STATS_CAPTURE_DATE, PACKAGES, PUBLISHABLE_CASES, waLink } from '../data/initialData';

const card = 'bg-[#101726] rounded-3xl border border-slate-800 p-6 sm:p-8';
const h2 = 'text-2xl sm:text-3xl font-black text-white tracking-tight';

export const MediaKit = () => (
  <section id="media-kit" className={card}>
    <h2 className={h2}>Media kit</h2>
    <p className="text-slate-300 text-sm mt-2 max-w-2xl">
      La voz de la comunidad nicaragüense y latina en Zaragoza: comunidad, música urbana y humor cercano.
      Tu negocio no compra impresiones genéricas; compra una cara conocida y de confianza dentro de esa comunidad.
    </p>
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-6">
      {MEDIA_KIT_STATS.map((s) => (
        <div key={s.label} className="bg-slate-950 rounded-2xl border border-slate-800 p-4">
          <span className="text-2xl font-black text-amber-400 block">{s.value}</span>
          <span className="text-[11px] text-slate-400">{s.label}</span>
        </div>
      ))}
    </div>
    <p className="text-[11px] text-slate-500 mt-4">
      Datos públicos de TikTok capturados el {STATS_CAPTURE_DATE}. Las cifras cambian; pide las actualizadas por WhatsApp.
    </p>
  </section>
);

export const MusicSection = () => (
  <section id="musica" className={card}>
    <h2 className={h2}>Mi música</h2>
    <div className="grid sm:grid-cols-2 gap-4 mt-6">
      <div className="bg-slate-950 rounded-2xl border border-slate-800 p-5">
        <Music className="w-6 h-6 text-indigo-400" />
        <h3 className="text-white font-extrabold mt-2">«Otra Navidad»</h3>
        <p className="text-xs text-slate-400 mt-1">Single propio publicado en Apple Music el 9-11-2026 y fijado en TikTok (29,1 mil vistas al {STATS_CAPTURE_DATE}).</p>
      </div>
      <div className="bg-slate-950 rounded-2xl border border-slate-800 p-5">
        <Music className="w-6 h-6 text-indigo-400" />
        <h3 className="text-white font-extrabold mt-2">«LA VECINA»</h3>
        <p className="text-xs text-slate-400 mt-1">Single de 2025 en Apple Music. Más música en la playlist «mi musica» de TikTok (12 publicaciones).</p>
      </div>
    </div>
    <div className="flex flex-wrap gap-3 mt-5">
      <a href="https://www.tiktok.com/@babyjons" target="_blank" rel="noopener noreferrer" className="bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl">TikTok @babyjons</a>
      <a href="https://www.youtube.com/@babyjons37" target="_blank" rel="noopener noreferrer" className="bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-2"><Youtube className="w-4 h-4" /> YouTube @babyjons37</a>
    </div>
    <div className="mt-6 bg-indigo-950/40 border border-indigo-500/30 rounded-2xl p-5">
      <h3 className="text-white font-extrabold">Actuaciones y presencia en eventos</h3>
      <p className="text-xs text-slate-300 mt-1">Mini-show, presentación y contenido del evento en tu local o fiesta. Cuéntanos fecha y espacio por WhatsApp y te pasamos presupuesto.</p>
      <a href={waLink('Hola Baby Jons, quiero presupuesto para un evento/actuación.')} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 mt-3 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-4 py-2.5 rounded-xl"><MessageSquare className="w-4 h-4" /> Pedir presupuesto por WhatsApp</a>
    </div>
  </section>
);

export const Packages = () => (
  <section id="paquetes" className={card}>
    <h2 className={h2}>Promociona tu negocio en Zaragoza</h2>
    <p className="text-slate-300 text-sm mt-2">Sin precios en la web: cada negocio es distinto. Pide presupuesto por WhatsApp — te responde Baby Jons o su asistente.</p>
    <div className="grid md:grid-cols-3 gap-4 mt-6">
      {PACKAGES.map((p) => (
        <div key={p.id} className="bg-slate-950 rounded-2xl border border-slate-800 p-5 flex flex-col">
          <span className="text-[10px] font-extrabold text-indigo-300 uppercase tracking-wider">{p.badge}</span>
          <h3 className="text-white font-extrabold text-lg mt-1">{p.name}</h3>
          <p className="text-xs text-slate-400 mt-2">{p.desc}</p>
          <ul className="mt-4 space-y-2 flex-1">
            {p.includes.map((i) => (
              <li key={i} className="text-xs text-slate-300 flex gap-2"><Check className="w-4 h-4 text-emerald-400 shrink-0" />{i}</li>
            ))}
          </ul>
          <a href={waLink(`Hola Baby Jons, quiero presupuesto del paquete «${p.name}» para mi negocio en Zaragoza.`)} target="_blank" rel="noopener noreferrer" className="mt-5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-4 py-3 rounded-xl text-center">Pedir presupuesto por WhatsApp</a>
        </div>
      ))}
    </div>
    <p className="text-[11px] text-slate-500 mt-4">Proceso: 1) WhatsApp → 2) visita y grabación → 3) publicación → 4) informe de estadísticas. Sin promesas de ventas: visibilidad ante su comunidad, medida y documentada.</p>
  </section>
);

export const Portfolio = () => (
  <section id="casos" className={card}>
    <h2 className={h2}>Casos reales</h2>
    {PUBLISHABLE_CASES.length === 0 ? (
      <div className="mt-4 text-sm text-slate-300 space-y-3">
        <p>Estamos abriendo <strong className="text-white">3–5 colaboraciones piloto fundadoras</strong> con negocios de Zaragoza: pieza completa a cambio de permiso para publicar el caso, testimonio y compartir resultados.</p>
        <p className="text-slate-400 text-xs">Aquí solo aparecerán casos reales con permiso confirmado. Nada de clientes inventados ni resultados de muestra.</p>
        <a href={waLink('Hola Baby Jons, quiero información de la colaboración piloto para mi negocio en Zaragoza.')} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-4 py-2.5 rounded-xl"><Sparkles className="w-4 h-4" /> Quiero ser negocio piloto</a>
      </div>
    ) : (
      <div className="grid md:grid-cols-2 gap-4 mt-6">
        {PUBLISHABLE_CASES.map((c) => (
          <div key={c.id} className="bg-slate-950 rounded-2xl border border-slate-800 p-5">
            <h3 className="text-white font-extrabold">{c.business}</h3>
            <p className="text-xs text-slate-400">{c.sector}{c.pilot ? ' · Colaboración piloto' : ''}</p>
            {c.permissions.results && c.documentedResult && <p className="text-xs text-slate-300 mt-2">{c.documentedResult}</p>}
            {c.permissions.testimonial && c.testimonial && <blockquote className="text-xs text-slate-300 mt-2">«{c.testimonial}»</blockquote>}
          </div>
        ))}
      </div>
    )}
  </section>
);

const FAQS = [
  ['¿Cómo funciona?', 'Escríbenos por WhatsApp, acordamos visita y grabación en tu negocio, publicamos la pieza en @babyjons y te enviamos enlace e informe de estadísticas.'],
  ['¿Cuánto cuesta?', 'Presupuesto solo por WhatsApp, según paquete, fecha y desplazamiento. Sin precios cerrados en la web.'],
  ['¿Quién responde el WhatsApp?', 'Baby Jons o su asistente. Cuéntanos tu negocio, barrio y objetivo y te respondemos con propuesta.'],
  ['¿Puedo republicar el vídeo?', 'Sí, en las redes de tu negocio. Uso en publicidad pagada: acuerdo aparte.'],
  ['¿Qué resultados puedo esperar?', 'Visibilidad ante la comunidad latina de Zaragoza, medida con estadísticas reales. No prometemos ventas.'],
  ['¿Zona de cobertura?', 'Zaragoza. Fuera de Zaragoza, consultar por WhatsApp.'],
];

export const Faq = () => (
  <section id="faq" className={card}>
    <h2 className={h2}>Preguntas frecuentes</h2>
    <div className="mt-5 space-y-4">
      {FAQS.map(([q, a]) => (
        <div key={q}>
          <h3 className="text-white font-bold text-sm flex items-center gap-2"><HelpCircle className="w-4 h-4 text-indigo-400" />{q}</h3>
          <p className="text-xs text-slate-400 mt-1 ml-6">{a}</p>
        </div>
      ))}
    </div>
  </section>
);

export const LeadForm = () => {
  const [f, setF] = useState({ nombre: '', negocio: '', sector: '', barrio: '', objetivo: '', paquete: 'Pieza visita', telefono: '', consent: false });
  const [saved, setSaved] = useState(false);
  const set = (k: string, v: string | boolean) => setF((p) => ({ ...p, [k]: v }));
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!f.consent) return;
    // Sin backend todavía: guardamos localmente y abrimos WhatsApp con los datos,
    // para que la solicitud no se pierda si WhatsApp no se completa.
    try {
      const prev = JSON.parse(localStorage.getItem('bj_lead_requests') || '[]');
      prev.push({ ...f, date: new Date().toISOString() });
      localStorage.setItem('bj_lead_requests', JSON.stringify(prev));
    } catch { /* ignore */ }
    setSaved(true);
    const text = `Hola Baby Jons, soy ${f.nombre} de ${f.negocio} (${f.sector}, ${f.barrio}). Objetivo: ${f.objetivo}. Paquete: ${f.paquete}. Mi WhatsApp: ${f.telefono}. Quiero presupuesto.`;
    window.open(waLink(text), '_blank', 'noopener');
  };
  const input = 'w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500';
  return (
    <section id="contacto" className={card}>
      <h2 className={h2}>Pide tu presupuesto</h2>
      <p className="text-slate-300 text-sm mt-2">Rellena esto y se abre WhatsApp con tu solicitud lista para enviar. Te responde Baby Jons o su asistente.</p>
      <form onSubmit={submit} className="grid sm:grid-cols-2 gap-3 mt-6">
        <input required placeholder="Tu nombre" className={input} value={f.nombre} onChange={(e) => set('nombre', e.target.value)} />
        <input required placeholder="Nombre del negocio" className={input} value={f.negocio} onChange={(e) => set('negocio', e.target.value)} />
        <input placeholder="Sector (restaurante, barbería…)" className={input} value={f.sector} onChange={(e) => set('sector', e.target.value)} />
        <input placeholder="Barrio en Zaragoza" className={input} value={f.barrio} onChange={(e) => set('barrio', e.target.value)} />
        <input placeholder="Objetivo (clientes, reservas, evento…)" className={input} value={f.objetivo} onChange={(e) => set('objetivo', e.target.value)} />
        <select className={input} value={f.paquete} onChange={(e) => set('paquete', e.target.value)}>
          {PACKAGES.map((p) => <option key={p.id}>{p.name}</option>)}
          <option>Colaboración piloto</option>
        </select>
        <input required placeholder="Tu WhatsApp" className={input} value={f.telefono} onChange={(e) => set('telefono', e.target.value)} />
        <label className="text-xs text-slate-400 flex items-start gap-2">
          <input type="checkbox" required checked={f.consent} onChange={(e) => set('consent', e.target.checked)} className="mt-0.5" />
          Acepto que se usen mis datos para responder a esta solicitud de presupuesto.
        </label>
        <button type="submit" className="sm:col-span-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm py-3.5 rounded-xl">Enviar por WhatsApp</button>
        {saved && <p className="sm:col-span-2 text-xs text-emerald-400">Solicitud preparada. Si WhatsApp no se abrió, escríbenos directamente al +34 631 920 479.</p>}
      </form>
    </section>
  );
};
