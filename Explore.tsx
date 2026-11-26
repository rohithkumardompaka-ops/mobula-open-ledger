import React, { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  mobulaSeedData,
  PollutionCategory,
  SeverityLevel,
  TicketStatus,
  Duration,
  Scale,
  Region,
} from '../data/seedData';
import SEO from '../components/SEO';

const Explore = () => {
  const [searchParams] = useSearchParams();

  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || searchParams.get('state') || '');
  const [categoryFilter, setCategoryFilter] = useState<PollutionCategory | 'All Categories'>('All Categories');
  const [severityFilter, setSeverityFilter] = useState<SeverityLevel | 'All Severities'>('All Severities');
  const [statusFilter, setStatusFilter] = useState<TicketStatus | 'All Statuses'>('All Statuses');
  const [durationFilter, setDurationFilter] = useState<Duration | 'All Durations'>('All Durations');
  const [scaleFilter, setScaleFilter] = useState<Scale | 'All Scales'>('All Scales');
  const [regionFilter, setRegionFilter] = useState<Region | 'All Regions'>('All Regions');

  useEffect(() => {
    const q = searchParams.get('q') || searchParams.get('state');
    if (q !== null) setSearchQuery(q);
  }, [searchParams]);

  const filteredData = useMemo(() => {
    return mobulaSeedData.filter((ticket) => {
      const query = searchQuery.toLowerCase();
      const matchesSearch =
        ticket.placeName.toLowerCase().includes(query) ||
        ticket.district.toLowerCase().includes(query) ||
        ticket.state.toLowerCase().includes(query) ||
        ticket.category.toLowerCase().includes(query) ||
        ticket.causes.toLowerCase().includes(query);

      const matchesCategory = categoryFilter === 'All Categories' || ticket.category === categoryFilter;
      const matchesSeverity = severityFilter === 'All Severities' || ticket.severity === severityFilter;
      const matchesStatus = statusFilter === 'All Statuses' || ticket.status === statusFilter;
      const matchesDuration = durationFilter === 'All Durations' || ticket.duration === durationFilter;
      const matchesScale = scaleFilter === 'All Scales' || ticket.scale === scaleFilter;
      const matchesRegion = regionFilter === 'All Regions' || ticket.region === regionFilter;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesSeverity &&
        matchesStatus &&
        matchesDuration &&
        matchesScale &&
        matchesRegion
      );
    });
  }, [searchQuery, categoryFilter, severityFilter, statusFilter, durationFilter, scaleFilter, regionFilter]);

  const getSeverityColor = (severity: SeverityLevel) => {
    switch (severity) {
      case 'Severe':
        return 'bg-red-800 text-red-50';
      case 'High':
        return 'bg-red-600 text-white';
      case 'Moderate':
        return 'bg-amber-500 text-black';
      case 'Low':
        return 'bg-yellow-200 text-black';
    }
  };

  return (
    <div className="bg-[#FAF9F6] dark:bg-zinc-950 min-h-screen font-sans text-zinc-900 dark:text-zinc-100">
      <SEO
        title="Explore the Ledger"
        description="Search and filter verified environmental pollution sites across India by category, severity, status, and region."
      />

      {/* Header & Search Section */}
      <section className="bg-zinc-950 text-white pt-16 pb-12 px-4 sm:px-6 lg:px-8 border-b-4 border-red-600">
        <div className="max-w-7xl mx-auto">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-6">Explore the Ledger</h1>
          <div className="relative max-w-4xl">
            <svg className="absolute left-4 top-4 h-6 w-6 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by place, district, state, pollution type, or cause..."
              aria-label="Filter ledger by keyword"
              className="w-full bg-zinc-900 border border-zinc-700 text-white pl-14 pr-4 py-4 text-lg focus:outline-none focus:border-red-500 transition-colors placeholder-zinc-500"
            />
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col lg:flex-row gap-8">
        {/* Filters Sidebar */}
        <aside className="lg:w-1/4 flex-shrink-0">
          <div className="bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800 p-6 sticky top-24">
            <h2 className="font-bold uppercase tracking-widest text-sm border-b border-zinc-200 dark:border-zinc-800 pb-3 mb-4">
              Database Filters
            </h2>

            <div className="space-y-5 text-sm">
              <div>
                <label className="block text-zinc-500 font-bold mb-1">Pollution Category</label>
                <select
                  className="w-full border border-zinc-300 dark:border-zinc-700 p-2 bg-[#FAF9F6] dark:bg-zinc-950"
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value as any)}
                >
                  <option>All Categories</option>
                  <option>Air</option>
                  <option>River</option>
                  <option>Industrial</option>
                  <option>Landfill</option>
                  <option>Wetland</option>
                </select>
              </div>

              <div>
                <label className="block text-zinc-500 font-bold mb-1">Severity</label>
                <select
                  className="w-full border border-zinc-300 dark:border-zinc-700 p-2 bg-[#FAF9F6] dark:bg-zinc-950"
                  value={severityFilter}
                  onChange={(e) => setSeverityFilter(e.target.value as any)}
                >
                  <option>All Severities</option>
                  <option>Severe</option>
                  <option>High</option>
                  <option>Moderate</option>
                  <option>Low</option>
                </select>
              </div>

              <div>
                <label className="block text-zinc-500 font-bold mb-1">Current Status</label>
                <select
                  className="w-full border border-zinc-300 dark:border-zinc-700 p-2 bg-[#FAF9F6] dark:bg-zinc-950"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as any)}
                >
                  <option>All Statuses</option>
                  <option>Reported</option>
                  <option>Under review</option>
                  <option>Verified</option>
                  <option>Action taken</option>
                  <option>Stalled</option>
                  <option>Under monitoring</option>
                  <option>Completed</option>
                </select>
              </div>

              <div>
                <label className="block text-zinc-500 font-bold mb-1">Duration Existed</label>
                <select
                  className="w-full border border-zinc-300 dark:border-zinc-700 p-2 bg-[#FAF9F6] dark:bg-zinc-950"
                  value={durationFilter}
                  onChange={(e) => setDurationFilter(e.target.value as any)}
                >
                  <option>All Durations</option>
                  <option>Recent (&lt; 1 Year)</option>
                  <option>1-5 Years</option>
                  <option>&gt; 5 Years</option>
                  <option>Decades</option>
                </select>
              </div>

              <div>
                <label className="block text-zinc-500 font-bold mb-1">Affected Scale</label>
                <select
                  className="w-full border border-zinc-300 dark:border-zinc-700 p-2 bg-[#FAF9F6] dark:bg-zinc-950"
                  value={scaleFilter}
                  onChange={(e) => setScaleFilter(e.target.value as any)}
                >
                  <option>All Scales</option>
                  <option>Massive</option>
                  <option>Large</option>
                  <option>Localized</option>
                </select>
              </div>

              <div>
                <label className="block text-zinc-500 font-bold mb-1">Region</label>
                <select
                  className="w-full border border-zinc-300 dark:border-zinc-700 p-2 bg-[#FAF9F6] dark:bg-zinc-950"
                  value={regionFilter}
                  onChange={(e) => setRegionFilter(e.target.value as any)}
                >
                  <option>All Regions</option>
                  <option>North</option>
                  <option>South</option>
                  <option>East</option>
                  <option>West</option>
                  <option>Central</option>
                  <option>Northeast</option>
                </select>
              </div>

              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setCategoryFilter('All Categories');
                  setSeverityFilter('All Severities');
                  setStatusFilter('All Statuses');
                  setDurationFilter('All Durations');
                  setScaleFilter('All Scales');
                  setRegionFilter('All Regions');
                }}
                className="w-full mt-4 text-xs font-bold uppercase tracking-widest text-red-600 hover:text-red-800 text-left pt-2 border-t border-zinc-200 dark:border-zinc-800"
              >
                Reset All Filters
              </button>
            </div>
          </div>
        </aside>

        {/* Results Section */}
        <main className="lg:w-3/4">
          <div className="flex justify-between items-end border-b border-zinc-300 dark:border-zinc-800 pb-2 mb-6">
            <h2 className="font-serif text-2xl font-bold">Query Results</h2>
            <span className="font-mono text-sm text-zinc-500 uppercase tracking-widest">
              {filteredData.length} {filteredData.length === 1 ? 'Record' : 'Records'} Found
            </span>
          </div>

          {filteredData.length === 0 ? (
            <div className="bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800 p-12 text-center text-zinc-500">
              <p className="font-bold text-lg text-zinc-900 dark:text-white mb-2">No active records match your query.</p>
              <p>Try adjusting your filters or search terms.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredData.map((ticket) => (
                <Link to={`/site/${ticket.id}`} key={ticket.id} className="block group">
                  <article className="bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800 p-5 hover:border-zinc-500 transition-all flex flex-col md:flex-row gap-6">
                    <div className="md:w-1/4 border-b md:border-b-0 md:border-r border-zinc-200 dark:border-zinc-800 pb-4 md:pb-0 md:pr-4 flex flex-col justify-between">
                      <div>
                        <div className="text-xs font-mono text-zinc-500 mb-1">{ticket.id}</div>
                        <div className="font-bold uppercase tracking-widest text-xs mb-3">{ticket.category}</div>
                        <span className={`inline-block px-2 py-1 text-[10px] font-bold uppercase tracking-widest mb-2 ${getSeverityColor(ticket.severity)}`}>
                          SEVERITY: {ticket.severity}
                        </span>
                        <div className="text-xs uppercase tracking-widest font-bold mt-2">
                          {ticket.status === 'Stalled' || ticket.status === 'Reported' ? (
                            <span className="text-red-600 dark:text-red-400">● {ticket.status}</span>
                          ) : (
                            <span className="text-emerald-600 dark:text-emerald-400">● {ticket.status}</span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="md:w-3/4 flex flex-col justify-between">
                      <div>
                        <div className="text-sm font-bold text-zinc-500 mb-1">
                          {ticket.district}, {ticket.state}
                        </div>
                        <h3 className="font-serif text-2xl font-bold mb-2 group-hover:underline decoration-2 underline-offset-4">
                          {ticket.placeName}
                        </h3>
                        <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed mb-4">
                          {ticket.description}
                        </p>
                      </div>

                      <div className="bg-[#FAF9F6] dark:bg-zinc-950 p-3 text-sm border border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <strong>Remediation: </strong>
                          <span className={ticket.isRemediationActive ? 'text-emerald-700 dark:text-emerald-400 font-medium' : 'text-zinc-600 dark:text-zinc-400'}>
                            {ticket.remediationDetails}
                          </span>
                        </div>
                        <div className="text-xs font-mono text-zinc-500 whitespace-nowrap">
                          CHECKED: {ticket.lastReviewed}
                        </div>
                      </div>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Explore;
