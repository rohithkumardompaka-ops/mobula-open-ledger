import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

const Safety = () => {
  return (
    <div className="bg-[#FAF9F6] dark:bg-zinc-950 min-h-screen font-sans text-zinc-900 dark:text-zinc-100 pb-20">
      <SEO title="Safety & Privacy Guidelines" description="How to contribute environmental hazard reports safely and anonymously on Mobula." />

      <header className="bg-zinc-950 text-white pt-16 pb-12 px-4 sm:px-6 lg:px-8 border-b-4 border-red-600">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-6">Safety & Privacy Guidelines</h1>
          <p className="text-xl text-zinc-400 font-light leading-relaxed">
            Your safety is more important than our data. You do not need to reveal your identity to report a polluted
            place, and you should never put yourself in danger to collect evidence.
          </p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        <div className="bg-white dark:bg-zinc-900 border-l-4 border-emerald-500 p-6">
          <h2 className="font-bold text-emerald-700 dark:text-emerald-400 text-lg mb-2">Anonymous by Default</h2>
          <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
            You never need an account to submit a report. Choosing anonymous reporting ensures no personal details are
            attached to the public ledger.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800 p-6 space-y-3">
            <h3 className="font-serif text-2xl font-bold">Photo Metadata (EXIF)</h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Smartphones embed GPS coordinates and device details inside photos. Before uploading sensitive evidence,
              strip location data in your phone's photo settings or upload a screenshot of the image.
            </p>
          </div>
          <div className="bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800 p-6 space-y-3">
            <h3 className="font-serif text-2xl font-bold">Physical Safety</h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Never trespass onto private or industrial property, handle toxic waste, or confront security personnel.
              Document hazards only from safe, public vantage points.
            </p>
          </div>
        </div>

        <div className="text-center pt-6">
          <Link to="/report" className="inline-block bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-bold uppercase tracking-widest text-sm px-8 py-4">
            Report a Hazard Safely &rarr;
          </Link>
        </div>
      </main>
    </div>
  );
};

export default Safety;
