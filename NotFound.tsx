import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

const NotFound = () => {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-4 bg-[#FAF9F6] dark:bg-zinc-950 font-sans">
      <SEO title="Record Not Found" description="The requested page does not exist in the Mobula ledger." />
      <div className="text-red-600 font-mono text-xl mb-4 uppercase tracking-widest font-bold border-b border-red-600 pb-2">
        Error 404
      </div>
      <h1 className="font-serif text-4xl md:text-5xl font-bold text-zinc-900 dark:text-white mb-6">
        Record Not Found
      </h1>
      <p className="text-zinc-600 dark:text-zinc-400 max-w-lg mb-8 leading-relaxed">
        The location, dossier, or page you are looking for does not exist in the active ledger.
      </p>
      <Link
        to="/"
        className="bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-bold uppercase tracking-widest text-sm px-8 py-4 transition-colors"
      >
        Return to Home &rarr;
      </Link>
    </div>
  );
};

export default NotFound;
