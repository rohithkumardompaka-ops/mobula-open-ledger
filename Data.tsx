import React from 'react';
import { mobulaSeedData } from '../data/seedData';
import SEO from '../components/SEO';

const Data = () => {
  const handleDownload = () => {
    const headers = [
      'id',
      'place_name',
      'state',
      'district',
      'pollution_category',
      'causes',
      'severity',
      'status',
      'coordinates',
      'affected_population',
      'first_reported_date',
      'last_reviewed_date',
    ].join(',');

    const escapeCsv = (val: string) => `"${val.replace(/"/g, '""')}"`;

    const rows = mobulaSeedData.map((s) =>
      [
        s.id,
        escapeCsv(s.placeName),
        escapeCsv(s.state),
        escapeCsv(s.district),
        s.category,
        escapeCsv(s.causes),
        s.severity,
        escapeCsv(s.status),
        escapeCsv(`[${s.coordinates[0]}, ${s.coordinates[1]}]`),
        escapeCsv(s.affectedPopulation),
        s.firstReported,
        s.lastReviewed,
      ].join(',')
    );

    const csvContent = [headers, ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', 'mobula_ledger_export.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-[#FAF9F6] dark:bg-zinc-950 min-h-screen font-sans text-zinc-900 dark:text-zinc-100 pb-20">
      <SEO title="Open Data Access" description="Download the Mobula verified environmental pollution CSV dataset and inspect the schema." />

      <header className="bg-zinc-950 text-white pt-16 pb-12 px-4 sm:px-6 lg:px-8 border-b-4 border-red-600">
        <div className="max-w-5xl mx-auto">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-6">Open Data Access</h1>
          <p className="text-xl text-zinc-400 max-w-3xl font-light mb-8">
            Mobula is an open ledger. Download our verified database as CSV for independent research, journalism, or analysis.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 pt-6 border-t border-zinc-800">
            <div>
              <div className="text-3xl font-serif font-bold">{mobulaSeedData.length}</div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Seed Sites Ready</div>
            </div>
            <div>
              <div className="text-3xl font-serif font-bold">28</div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">States & UTs Tracked</div>
            </div>
            <div>
              <div className="text-xl font-mono">2026-09-15</div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Last Updated</div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        <div className="bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800 p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h2 className="font-serif text-2xl font-bold mb-2">Download Complete Ledger CSV</h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Includes place names, coordinates, causes, severity, remediation status, and review timestamps. License: CC BY-SA 4.0.
            </p>
          </div>
          <button
            type="button"
            onClick={handleDownload}
            className="bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-bold uppercase tracking-widest text-xs px-6 py-4 hover:opacity-90 shrink-0"
          >
            Download CSV
          </button>
        </div>

        <section className="bg-amber-50 dark:bg-amber-950/30 border-l-4 border-amber-600 p-6 md:p-8 text-amber-950 dark:text-amber-200">
          <h2 className="font-serif text-2xl font-bold mb-4">What this data can (and cannot) tell you</h2>
          <p className="text-sm leading-relaxed mb-3">
            Mobula documents known, discrete pollution hazards—not continuous ambient air or water quality across every
            kilometer of India.
          </p>
          <p className="text-sm font-bold">
            An empty area on our map does NOT mean the environment there is clean. It only means no hazard has been
            documented and verified yet.
          </p>
        </section>
      </main>
    </div>
  );
};

export default Data;
