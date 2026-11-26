import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

const About = () => {
  return (
    <div className="bg-[#FAF9F6] dark:bg-zinc-950 min-h-screen font-sans text-zinc-900 dark:text-zinc-100 pb-20">
      <SEO title="About Mobula" description="Why Mobula was built as a decentralized environmental accountability ledger for India." />

      <header className="bg-zinc-950 text-white pt-16 pb-12 px-4 sm:px-6 lg:px-8 border-b-4 border-red-600">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-6">About Mobula</h1>
          <p className="text-xl text-zinc-400 font-light leading-relaxed">
            Named after the Mobula ray—filter feeders that gather in groups to clean the waters around them—Mobula is an
            independent public ledger for environmental accountability across India.
          </p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 text-zinc-700 dark:text-zinc-300 leading-relaxed">
        <p>
          Traditional municipal complaint portals trap environmental issues inside closed bureaucratic queues. Mobula
          flips that model: it treats verified pollution hazards as open public records, tracks which authority is
          responsible, exposes stalled remediation, and enables NGOs and citizen groups to coordinate action.
        </p>
        <p>
          Built with React, TypeScript, Tailwind CSS, Leaflet, and Gemini multimodal triage architecture, Mobula is
          designed to be fast, transparent, and honest about data gaps.
        </p>
        <div className="pt-4 flex gap-4">
          <Link to="/explore" className="bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 text-xs font-bold uppercase tracking-widest px-6 py-3">
            Explore the Ledger
          </Link>
          <Link to="/methodology" className="border border-zinc-400 text-xs font-bold uppercase tracking-widest px-6 py-3">
            Read Methodology
          </Link>
        </div>
      </main>
    </div>
  );
};

export default About;
