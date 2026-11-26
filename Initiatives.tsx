import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { mobulaSeedData } from '../data/seedData';
import SEO from '../components/SEO';

type InitiativeType = 'Government' | 'Court' | 'Research' | 'Municipal' | 'Industry' | 'All Types';
type InitiativeStatus = 'Ongoing' | 'Stalled' | 'Completed' | 'Planned' | 'All Statuses';

const Initiatives = () => {
  const [typeFilter, setTypeFilter] = useState<InitiativeType>('All Types');
  const [statusFilter, setStatusFilter] = useState<InitiativeStatus>('All Statuses');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const allInitiatives = useMemo(() => {
    return mobulaSeedData.flatMap((site) =>
      site.initiatives.map((init) => ({
        ...init,
        connectedSites: [
          {
            id: site.id,
            name: site.placeName,
            location: `${site.district}, ${site.state}`,
            actualStatus: site.status,
            severity: site.severity,
          },
        ],
      }))
    );
  }, []);

  const filteredInitiatives = useMemo(() => {
    return allInitiatives.filter((init) => {
      const matchType = typeFilter === 'All Types' || init.type === typeFilter;
      const matchStatus = statusFilter === 'All Statuses' || init.status === statusFilter;
      return matchType && matchStatus;
    });
  }, [allInitiatives, typeFilter, statusFilter]);

  return (
    <div className="bg-[#FAF9F6] dark:bg-zinc-950 min-h-screen font-sans text-zinc-900 dark:text-zinc-100 pb-20">
      <SEO title="Active Initiatives & Orders" description="Track government programmes, court orders, and remediation initiatives connected to polluted sites." />

      <header className="bg-zinc-950 text-white pt-16 pb-12 px-4 sm:px-6 lg:px-8 border-b-4 border-red-600">
        <div className="max-w-6xl mx-auto">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-6">Active Initiatives & Orders</h1>
          <p className="text-xl text-zinc-400 max-w-3xl font-light mb-8">
            Tracking the government programs, court mandates, and organizational commitments assigned to remediate
            India's polluted environments.
          </p>

          <div className="bg-amber-950/40 border-l-4 border-amber-500 p-5 max-w-4xl">
            <h4 className="text-amber-400 font-bold uppercase tracking-widest text-xs mb-2">Editorial Standard</h4>
            <p className="text-sm text-amber-100 leading-relaxed">
              <strong>An active initiative does not equate to a solved problem.</strong> Always cross-reference the
              initiative status with the verified on-the-ground status of each connected site.
            </p>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 pb-6 border-b border-zinc-300 dark:border-zinc-800 gap-4">
          <h2 className="font-serif text-2xl font-bold">Initiative Database</h2>
          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <select
              className="bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 px-3 py-2 text-sm"
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value as InitiativeType)}
            >
              <option>All Types</option>
              <option>Government</option>
              <option>Court</option>
              <option>Municipal</option>
              <option>Industry</option>
              <option>Research</option>
            </select>

            <select
              className="bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 px-3 py-2 text-sm"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as InitiativeStatus)}
            >
              <option>All Statuses</option>
              <option>Ongoing</option>
              <option>Stalled</option>
              <option>Planned</option>
              <option>Completed</option>
            </select>
          </div>
        </div>

        <div className="space-y-4">
          {filteredInitiatives.map((init) => {
            const isExpanded = expandedId === init.id;
            return (
              <div key={init.id} className="bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800">
                <div
                  className="p-6 cursor-pointer flex flex-col md:flex-row justify-between gap-6"
                  onClick={() => setExpandedId(isExpanded ? null : init.id)}
                >
                  <div className="md:w-3/4">
                    <div className="flex flex-wrap items-center gap-3 mb-3">
                      <span className="text-[10px] font-bold uppercase tracking-widest bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 px-2 py-1">
                        {init.type}
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-1 border border-zinc-400">
                        STATUS: {init.status}
                      </span>
                      <span className="text-xs font-mono text-zinc-500">EST. {init.yearStarted}</span>
                    </div>
                    <h3 className="font-serif text-2xl font-bold mb-2">{init.name}</h3>
                    <div className="text-sm font-bold text-zinc-500 mb-3">{init.organization}</div>
                    <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed max-w-3xl">
                      {init.description}
                    </p>
                  </div>

                  <div className="md:w-1/4 flex flex-col justify-between items-start md:items-end border-t md:border-t-0 md:border-l border-zinc-200 dark:border-zinc-800 pt-4 md:pt-0 md:pl-6">
                    <div className="text-center md:text-right w-full">
                      <div className="text-4xl font-serif font-bold">{init.connectedSites.length}</div>
                      <div className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 mt-1">
                        Connected Sites
                      </div>
                    </div>
                    <span className="text-xs font-bold uppercase tracking-widest text-red-600 dark:text-red-400 mt-4 md:mt-0">
                      {isExpanded ? 'Close Dossier ↑' : 'Open Dossier ↓'}
                    </span>
                  </div>
                </div>

                {isExpanded && (
                  <div className="bg-zinc-50 dark:bg-zinc-950 border-t border-zinc-300 dark:border-zinc-800 p-6">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-4">
                      On-The-Ground Reality (Connected Sites)
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {init.connectedSites.map((site) => (
                        <Link to={`/site/${site.id}`} key={site.id} className="block group">
                          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-4 hover:border-zinc-400">
                            <h5 className="font-serif font-bold text-lg group-hover:underline mb-1">{site.name}</h5>
                            <div className="text-xs text-zinc-500 mb-3">{site.location}</div>
                            <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest border-t border-zinc-100 dark:border-zinc-800 pt-2">
                              <span>Actual Status: {site.actualStatus}</span>
                              <span>{site.severity}</span>
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
};

export default Initiatives;
