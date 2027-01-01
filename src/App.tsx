import React from 'react';
import { Navbar } from './components/Navbar';
import { PublicShowcase } from './components/PublicShowcase';
import { MediaKit, MusicSection, Packages, Portfolio, Faq, LeadForm } from './components/Sections';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0B0F17] text-slate-100 antialiased selection:bg-indigo-500 selection:text-white">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <div className="space-y-12">
          <PublicShowcase />
          <MediaKit />
          <MusicSection />
          <Packages />
          <Portfolio />
          <LeadForm />
          <Faq />
        </div>
      </main>
      <Footer />
    </div>
  );
}
