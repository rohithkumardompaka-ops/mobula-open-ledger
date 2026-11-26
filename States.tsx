import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { mockStatesData } from '../data/seedData';
import SEO from '../components/SEO';

const States = () => {
  const [activeRegion, setActiveRegion] = useState<string>('All');
  const regions = ['All', 'North', 'South', 'East', 'West', 'Central', 'Northeast'];

  const filteredStates =
    activeRegion === 'All' ? mockStatesData : mockStatesData.filter((s) => s.region === activeRegion);

  return (
    <div className="bg-[#FAF9F6] dark:bg-zinc-950 min-h-screen font-sans text-zinc-900 dark:text-zinc-100">
      <SEO title="State Level Data" description="Explore environmental hazard coverage across Indian states and union territories." />

      <section className="bg-zinc-950 text-white pt-16 pb-12 px-4 sm:px-6 lg:px-8 border-b-4 border-red-600">
        <div className="max-w-7xl mx-auto">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">State Level Data</h1>
          <p className="text-zinc-400 max-w-2xl text-lg">
            Track environmental degradation and remediation efforts across India's states and union territories. Low
            counts indicate reporting gaps, not clean environments.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <h2 className="font-serif text-3xl font-bold">State Database</h2>
          <div className="flex flex-wrap gap-2">
            {regions.map((region) => (
              <button
                key={region}
                type="button"
                onClick={() => setActiveRegion(region)}
                className={`text-xs font-bold uppercase tracking-widest px-4 py-2 border ${
                  activeRegion === region
                    ? 'bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 border-zinc-900 dark:border-white'
                    : 'bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border-zinc-300 dark:border-zinc-700'
                }`}
              >
                {region}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredStates.map((state) => {
            const isNoData = state.siteCount === 0;
            const isLowData = state.siteCount > 0 && state.siteCount < 10;

            return (
              <Link to={`/state/${state.id}`} key={state.id} className="group block h-full">
                <article className="bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800 h-full flex flex-col hover:border-zinc-500 transition-all">
                  <div className="p-5 border-b border-zinc-200 dark:border-zinc-800">
                    <h3 className="font-serif text-2xl font-bold group-hover:underline decoration-2 underline-offset-4">
                      {state.name}
                    </h3>
                    <div className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">
                      {state.region} Region
                    </div>
                  </div>

                  <div className="p-5 flex-grow bg-[#FAF9F6] dark:bg-zinc-950">
                    {isNoData ? (
                      <div className="bg-zinc-100 dark:bg-zinc-900 border-l-4 border-zinc-400 p-4 h-full flex flex-col justify-center text-zinc-600 dark:text-zinc-400">
                        <div className="font-bold text-sm uppercase tracking-widest mb-1">Status: Unmapped</div>
                        <div className="text-sm">Nobody has looked yet. Zero verified reports exist for this state.</div>
                      </div>
                    ) : isLowData ? (
                      <div className="bg-amber-50 dark:bg-amber-950/30 border-l-4 border-amber-500 p-4 h-full text-amber-900 dark:text-amber-200">
                        <div className="font-bold text-sm uppercase tracking-widest mb-1">Status: Insufficient Data</div>
                        <div className="text-sm mb-3">
                          Only {state.siteCount} documented sites. This indicates a lack of reporting, not a clean
                          environment.
                        </div>
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 gap-y-6 gap-x-4">
                        <div>
                          <div className="text-3xl font-serif font-bold">{state.siteCount}</div>
                          <div className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 border-t border-zinc-200 dark:border-zinc-800 pt-1 mt-1">
                            Verified Sites
                          </div>
                        </div>
                        <div>
                          <div className="text-3xl font-serif font-bold">{state.typesCount}</div>
                          <div className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 border-t border-zinc-200 dark:border-zinc-800 pt-1 mt-1">
                            Pollution Types
                          </div>
                        </div>
                        <div>
                          <div className="text-lg font-mono font-bold text-zinc-600 dark:text-zinc-300">{state.publicReports}</div>
                          <div className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 border-t border-zinc-200 dark:border-zinc-800 pt-1 mt-1">
                            Public Reports
                          </div>
                        </div>
                        <div>
                          <div className="text-lg font-mono font-bold text-amber-600 dark:text-amber-400">{state.pendingReports}</div>
                          <div className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 border-t border-zinc-200 dark:border-zinc-800 pt-1 mt-1">
                            Pending Review
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="px-5 py-3 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-xs font-bold uppercase tracking-widest text-red-600 dark:text-red-400 flex justify-between items-center">
                    <span>View State Dossier</span>
                    <span>&rarr;</span>
                  </div>
                </article>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default States;
