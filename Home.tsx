import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { mobulaSeedData } from '../data/seedData';
import SEO from '../components/SEO';

const Home = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/explore?q=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      navigate('/explore');
    }
  };

  return (
    <div className="bg-[#FAF9F6] dark:bg-zinc-950 min-h-screen font-sans text-zinc-900 dark:text-zinc-100">
      <SEO
        title="Who is fixing India's polluted places?"
        description="Mobula is an open environmental ledger tracking polluted places across India, responsible authorities, remediation progress, and citizen reports."
      />

      {/* Hero Section */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 text-center">
        <h1 className="font-serif text-5xl md:text-7xl font-bold tracking-tight mb-8 text-zinc-950 dark:text-white">
          Who is fixing India's polluted places?
        </h1>

        <p className="max-w-3xl mx-auto text-lg md:text-xl text-zinc-700 dark:text-zinc-300 leading-relaxed mb-12">
          Mobula documents polluted environments across India. We track who is responsible for fixing them, monitor
          remediation progress, verify when information was last checked, and help citizens report new hazards or file
          formal complaints.
        </p>

        {/* Functional Search Bar */}
        <form onSubmit={handleSearch} className="max-w-2xl mx-auto mb-10 relative">
          <div className="flex items-center border-b-2 border-zinc-900 dark:border-zinc-100 py-2">
            <svg className="w-6 h-6 text-zinc-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by city, river, district, state, or polluted place..."
              aria-label="Search polluted places"
              className="appearance-none bg-transparent border-none w-full text-zinc-900 dark:text-zinc-100 mr-3 py-2 px-2 leading-tight focus:outline-none text-lg placeholder-zinc-400"
            />
            <button
              type="submit"
              className="flex-shrink-0 bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-zinc-200 text-sm py-2.5 px-6 font-bold uppercase tracking-wider transition-colors"
            >
              Search
            </button>
          </div>
        </form>

        {/* Call to Action Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link
            to="/explore"
            className="bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 px-8 py-4 font-bold uppercase tracking-widest hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors text-sm"
          >
            Explore Polluted Places
          </Link>
          <Link
            to="/report"
            className="border-2 border-red-600 text-red-600 dark:text-red-500 px-8 py-4 font-bold uppercase tracking-widest hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors text-sm"
          >
            Report a Place
          </Link>
        </div>
      </section>

      {/* Statistics Bar */}
      <section className="border-y border-zinc-300 dark:border-zinc-800 bg-white dark:bg-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-5 divide-x divide-zinc-200 dark:divide-zinc-800 text-center">
            <div className="py-6 px-4">
              <div className="text-3xl font-serif font-bold">1,245</div>
              <div className="text-xs uppercase tracking-widest text-zinc-500 mt-1">Documented Places</div>
            </div>
            <div className="py-6 px-4">
              <div className="text-3xl font-serif font-bold">28</div>
              <div className="text-xs uppercase tracking-widest text-zinc-500 mt-1">States Covered</div>
            </div>
            <div className="py-6 px-4">
              <div className="text-3xl font-serif font-bold text-emerald-700 dark:text-emerald-400">312</div>
              <div className="text-xs uppercase tracking-widest text-zinc-500 mt-1">Work Underway</div>
            </div>
            <div className="py-6 px-4">
              <div className="text-3xl font-serif font-bold text-amber-600 dark:text-amber-400">156</div>
              <div className="text-xs uppercase tracking-widest text-zinc-500 mt-1">Awaiting Verification</div>
            </div>
            <div className="py-6 px-4 col-span-2 md:col-span-1">
              <div className="text-3xl font-serif font-bold">8,432</div>
              <div className="text-xs uppercase tracking-widest text-zinc-500 mt-1">Public Reports</div>
            </div>
          </div>
        </div>
      </section>

      {/* India Map Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-b border-zinc-300 dark:border-zinc-800">
        <div className="flex justify-between items-end mb-6">
          <h2 className="font-serif text-3xl font-bold">National Hazard Map</h2>
          <Link to="/map" className="text-sm font-bold uppercase tracking-wider text-red-600 hover:text-red-800">
            Open Interactive Map &rarr;
          </Link>
        </div>
        <Link
          to="/map"
          className="block w-full h-[360px] bg-zinc-200 dark:bg-zinc-900 flex items-center justify-center border border-zinc-300 dark:border-zinc-800 relative overflow-hidden group"
        >
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#000_1px,transparent_1px)] dark:bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
          <div className="text-center z-10 px-4">
            <svg className="w-12 h-12 text-zinc-500 mx-auto mb-3 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
            </svg>
            <p className="font-mono text-zinc-700 dark:text-zinc-300 uppercase tracking-widest text-sm font-bold">
              Launch Interactive India Hazard Map ({mobulaSeedData.length} Featured Sites)
            </p>
            <p className="text-xs text-zinc-500 mt-2">Click to inspect geospatial pins, severity tiers, and regional filters</p>
          </div>
        </Link>
      </section>

      {/* Recently Documented Places */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex justify-between items-end mb-8">
          <h2 className="font-serif text-3xl font-bold">Recently Reviewed Sites</h2>
          <Link to="/explore" className="text-sm font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white">
            View All Records &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {mobulaSeedData.slice(0, 4).map((site) => (
            <article
              key={site.id}
              className="bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800 p-6 flex flex-col justify-between hover:border-zinc-500 transition-colors"
            >
              <div>
                <div className="flex justify-between items-start mb-2">
                  <span className="text-[10px] uppercase tracking-widest font-bold text-zinc-500">
                    {site.category} • {site.id}
                  </span>
                  <span
                    className={`text-[10px] uppercase tracking-widest font-bold px-2 py-1 ${
                      site.severity === 'Severe'
                        ? 'bg-red-700 text-white'
                        : site.severity === 'High'
                        ? 'bg-orange-600 text-white'
                        : 'bg-amber-400 text-black'
                    }`}
                  >
                    {site.severity}
                  </span>
                </div>
                <h3 className="font-serif text-2xl font-bold mb-2">
                  <Link to={`/site/${site.id}`} className="hover:underline decoration-2 underline-offset-4">
                    {site.placeName}
                  </Link>
                </h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 line-clamp-2">{site.description}</p>
              </div>
              <div className="mt-5 pt-4 border-t border-zinc-200 dark:border-zinc-800 text-xs text-zinc-500 grid grid-cols-2 gap-2">
                <div><strong>Loc:</strong> {site.district}, {site.state}</div>
                <div><strong>Checked:</strong> {site.lastReviewed}</div>
                <div className="col-span-2 truncate">
                  <strong>Status:</strong> <span className="font-semibold text-zinc-800 dark:text-zinc-200">{site.status}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Methodology & Disclaimer Section */}
      <section className="bg-zinc-900 text-zinc-400 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-2xl text-white mb-4">Understanding Mobula's Data</h2>
          <p className="mb-6 leading-relaxed">
            Mobula relies on AI-triaged citizen reports, public documents, and verified on-the-ground updates to track
            environmental degradation. Our ledger is continuously growing, but it is not exhaustive.
          </p>
          <div className="bg-amber-900/30 border border-amber-700/50 p-4 text-amber-200 text-sm inline-block">
            <strong>Important Context:</strong> If a specific area, river, or neighborhood has no reports on our map,
            <span className="underline decoration-amber-500 ml-1">
              that does NOT necessarily mean the place is clean.
            </span>{' '}
            It simply means no hazard has been documented or verified in our ledger yet.
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-zinc-950 text-zinc-500 py-12 border-t border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest mb-4 text-xs">Platform</h4>
            <ul className="space-y-2">
              <li><Link to="/explore" className="hover:text-white transition-colors">Explore</Link></li>
              <li><Link to="/map" className="hover:text-white transition-colors">Map</Link></li>
              <li><Link to="/states" className="hover:text-white transition-colors">States Data</Link></li>
              <li><Link to="/report" className="hover:text-white transition-colors">Report a Place</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest mb-4 text-xs">Information</h4>
            <ul className="space-y-2">
              <li><Link to="/initiatives" className="hover:text-white transition-colors">Initiatives</Link></li>
              <li><Link to="/data" className="hover:text-white transition-colors">Download Data</Link></li>
              <li><Link to="/methodology" className="hover:text-white transition-colors">Methodology</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest mb-4 text-xs">Organization</h4>
            <ul className="space-y-2">
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/safety" className="hover:text-white transition-colors">Safety Guidelines</Link></li>
              <li><Link to="/admin/dashboard" className="hover:text-white transition-colors">Maintainer Portal</Link></li>
            </ul>
          </div>
          <div>
            <div className="font-serif text-2xl font-bold text-white mb-2">MOBULA</div>
            <p className="text-xs leading-relaxed">
              A decentralized public ledger for tracking and remediating environmental hazards across India.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
