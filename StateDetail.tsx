import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { mockStatesData, mobulaSeedData } from '../data/seedData';
import SEO from '../components/SEO';

const StateDetail = () => {
  const { stateId } = useParams();
  const stateInfo = mockStatesData.find((s) => s.id === stateId) || mockStatesData[0];
  const stateSites = mobulaSeedData.filter((s) => s.stateId === stateInfo.id);

  return (
    <div className="bg-[#FAF9F6] dark:bg-zinc-950 min-h-screen font-sans text-zinc-900 dark:text-zinc-100 pb-20">
      <SEO title={`${stateInfo.name} Environmental Dossier`} description={stateInfo.overview} />

      <header className="bg-zinc-950 text-white pt-16 pb-16 px-4 sm:px-6 lg:px-8 border-b-4 border-red-600">
        <div className="max-w-5xl mx-auto">
          <Link to="/states" className="text-xs font-bold uppercase tracking-widest text-zinc-400 hover:text-white mb-6 inline-block">
            &larr; All States
          </Link>
          <div className="text-sm font-bold uppercase tracking-widest text-zinc-500 mb-2">{stateInfo.region} Region</div>
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6">{stateInfo.name}</h1>
          <p className="text-xl text-zinc-300 leading-relaxed border-l-4 border-zinc-700 pl-4 max-w-3xl">
            {stateInfo.overview}
          </p>
        </div>
      </header>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-b border-zinc-300 dark:border-zinc-800 flex flex-col md:flex-row gap-8">
        <div className="md:w-1/2 flex gap-4">
          <div className="bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800 p-6 flex-1 text-center">
            <div className="text-5xl font-serif font-bold mb-2">{stateInfo.siteCount}</div>
            <div className="text-xs font-bold uppercase tracking-widest text-zinc-500 border-t border-zinc-200 dark:border-zinc-800 pt-2">
              Verified Sites
            </div>
          </div>
          <div className="bg-white dark:bg-zinc-900 border border-emerald-500 p-6 flex-1 text-center">
            <div className="text-5xl font-serif font-bold text-emerald-600 dark:text-emerald-400 mb-2">
              {stateInfo.publicReports}
            </div>
            <div className="text-xs font-bold uppercase tracking-widest text-emerald-800 dark:text-emerald-300 border-t border-emerald-200 dark:border-emerald-900 pt-2">
              Public Reports
            </div>
          </div>
        </div>

        <div className="md:w-1/2 bg-zinc-100 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800 p-6">
          <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-4 border-b border-zinc-300 dark:border-zinc-700 pb-2">
            Responsible Pollution Control Board
          </h2>
          <h3 className="font-bold text-lg mb-2">{stateInfo.pcb.name}</h3>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-6 font-mono">{stateInfo.pcb.address}</p>

          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href="https://pgportal.gov.in/"
              target="_blank"
              rel="noreferrer"
              className="bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 text-xs font-bold uppercase tracking-widest px-4 py-3 text-center hover:opacity-90 transition-opacity flex-1"
            >
              File via CPGRAMS
            </a>
            <a
              href={stateInfo.pcb.website}
              target="_blank"
              rel="noreferrer"
              className="bg-white dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-700 text-xs font-bold uppercase tracking-widest px-4 py-3 text-center hover:border-zinc-500 transition-colors flex-1"
            >
              Visit Official PCB
            </a>
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex justify-between items-end mb-6 border-b border-zinc-300 dark:border-zinc-800 pb-2">
          <h3 className="font-serif text-2xl font-bold">Documented Sites in {stateInfo.name}</h3>
          <Link
            to={`/explore?state=${encodeURIComponent(stateInfo.name)}`}
            className="text-xs font-bold uppercase tracking-widest text-red-600 dark:text-red-400 hover:underline"
          >
            Search All in Ledger &rarr;
          </Link>
        </div>

        {stateSites.length === 0 ? (
          <div className="bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800 p-8 text-center">
            <p className="text-zinc-500 mb-4">No seed sites documented for {stateInfo.name} yet.</p>
            <Link
              to="/report"
              className="inline-block bg-red-600 text-white text-xs font-bold uppercase tracking-widest px-6 py-3"
            >
              Report a Site in {stateInfo.name}
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {stateSites.map((site) => (
              <Link to={`/site/${site.id}`} key={site.id} className="block group">
                <article className="bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800 p-5 hover:border-zinc-500 transition-colors flex flex-col sm:flex-row justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-[10px] font-bold uppercase tracking-widest bg-red-700 text-white px-2 py-1">
                        {site.severity}
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">
                        {site.category}
                      </span>
                    </div>
                    <h4 className="font-serif text-xl font-bold group-hover:underline decoration-2 mb-1">
                      {site.placeName}
                    </h4>
                    <div className="text-xs text-zinc-500">{site.district}</div>
                  </div>
                  <div className="sm:text-right flex flex-col justify-between">
                    <div className="text-xs font-bold uppercase tracking-widest">{site.status}</div>
                    <div className="text-xs text-zinc-500 font-mono mt-4 sm:mt-0">ID: {site.id}</div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default StateDetail;
