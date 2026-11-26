import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

const Methodology = () => {
  return (
    <div className="bg-[#FAF9F6] dark:bg-zinc-950 min-h-screen font-sans text-zinc-900 dark:text-zinc-100 pb-20">
      <SEO title="Methodology" description="How Mobula defines, verifies, and tracks environmental hazards across India." />

      <header className="bg-zinc-950 text-white pt-16 pb-12 px-4 sm:px-6 lg:px-8 border-b-4 border-red-600">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-6">Methodology</h1>
          <p className="text-xl text-zinc-400 font-light leading-relaxed">
            Transparency is the foundation of Mobula. This page explains how we define, verify, and track environmental
            hazards, as well as the limitations of our dataset.
          </p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        <section className="bg-amber-50 dark:bg-amber-950/30 border-l-4 border-amber-500 p-6 text-sm text-amber-950 dark:text-amber-200 space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-widest">What Mobula Is Not</h2>
          <p>• <strong>Not a Definitive Ranking:</strong> High report counts often indicate active communities rather than worse pollution.</p>
          <p>• <strong>Blank Spots ≠ Clean:</strong> Unmapped regions simply lack verified documentation.</p>
          <p>• <strong>Not a Government Regulator:</strong> Mobula is an independent civic ledger tracking public accountability.</p>
        </section>

        <section className="space-y-4">
          <h2 className="font-serif text-3xl font-bold">1. Verification & AI Triage</h2>
          <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
            Incoming citizen reports are first triaged using Gemini multimodal analysis to check visual-text consistency,
            classify the ecosystem category, and propose a severity index. Every submission remains in a pending queue
            until a human maintainer corroborates it with visual evidence, news reports, NGO studies, or official orders.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-serif text-3xl font-bold">2. Status & Accountability</h2>
          <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
            Status tags (Reported, Under review, Verified, Action taken, Stalled, Completed) reflect physical on-the-ground
            progress rather than announcements. Every site displays a Last Checked timestamp so readers know how fresh
            the verification is.
          </p>
        </section>

        <div className="bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800 p-6">
          <h3 className="font-bold text-lg mb-2">Spot an error? Help us fix it.</h3>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-4">
            Submit an update if a site has been remediated or if jurisdictional details need correction.
          </p>
          <Link to="/report" className="inline-block bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-bold uppercase tracking-widest text-xs px-6 py-3">
            Submit a Correction &rarr;
          </Link>
        </div>
      </main>
    </div>
  );
};

export default Methodology;
