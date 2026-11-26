import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import {
  mobulaSeedData,
  PollutionCategory,
  SeverityLevel,
  TicketStatus,
} from '../data/seedData';
import { useTheme } from '../context/ThemeContext';
import SEO from '../components/SEO';

const createCustomMarker = (severity: SeverityLevel) => {
  let color = '#71717a';
  if (severity === 'Severe') color = '#dc2626';
  if (severity === 'High') color = '#f97316';
  if (severity === 'Moderate') color = '#fbbf24';
  if (severity === 'Low') color = '#fef08a';

  return L.divIcon({
    className: 'bg-transparent',
    html: `<div style="background-color: ${color}; width: 16px; height: 16px; border-radius: 50%; border: 2px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.4);"></div>`,
    iconSize: [16, 16],
    iconAnchor: [8, 8],
  });
};

const MapView = () => {
  const [categoryFilter, setCategoryFilter] = useState<PollutionCategory | 'All Categories'>('All Categories');
  const [severityFilter, setSeverityFilter] = useState<SeverityLevel | 'All Severities'>('All Severities');
  const [statusFilter, setStatusFilter] = useState<TicketStatus | 'All Statuses'>('All Statuses');
  const [stateFilter, setStateFilter] = useState<string>('All States');

  const { theme } = useTheme();
  const isDark =
    theme === 'dark' ||
    (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);

  const tileUrl = isDark
    ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
    : 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png';

  const uniqueStates = ['All States', ...Array.from(new Set(mobulaSeedData.map((d) => d.state)))];

  const filteredData = useMemo(() => {
    return mobulaSeedData.filter((ticket) => {
      const matchCat = categoryFilter === 'All Categories' || ticket.category === categoryFilter;
      const matchSev = severityFilter === 'All Severities' || ticket.severity === severityFilter;
      const matchStat = statusFilter === 'All Statuses' || ticket.status === statusFilter;
      const matchState = stateFilter === 'All States' || ticket.state === stateFilter;
      return matchCat && matchSev && matchStat && matchState;
    });
  }, [categoryFilter, severityFilter, statusFilter, stateFilter]);

  return (
    <div className="flex flex-col md:flex-row h-[calc(100vh-64px)] bg-[#FAF9F6] dark:bg-zinc-950 font-sans text-zinc-900 dark:text-zinc-100 overflow-hidden">
      <SEO title="Interactive Hazard Map" description="Geospatial map of documented pollution sites across India." />

      {/* Sidebar / Bottom Panel */}
      <aside className="w-full h-[45vh] md:h-full md:w-[400px] bg-white dark:bg-zinc-900 border-r border-zinc-300 dark:border-zinc-800 flex flex-col flex-shrink-0 z-10 order-2 md:order-1">
        <div className="p-4 border-b border-zinc-300 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950">
          <h2 className="font-serif text-xl font-bold mb-3">Map Controls</h2>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <select
              className="border border-zinc-300 dark:border-zinc-700 p-2 bg-white dark:bg-zinc-900"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value as any)}
            >
              <option value="All Categories">All Categories</option>
              <option value="River">Rivers</option>
              <option value="Industrial">Industrial</option>
              <option value="Landfill">Landfill</option>
              <option value="Wetland">Wetland</option>
              <option value="Air">Air</option>
            </select>

            <select
              className="border border-zinc-300 dark:border-zinc-700 p-2 bg-white dark:bg-zinc-900"
              value={severityFilter}
              onChange={(e) => setSeverityFilter(e.target.value as any)}
            >
              <option value="All Severities">All Severities</option>
              <option value="Severe">Severe Only</option>
              <option value="High">High Only</option>
              <option value="Moderate">Moderate Only</option>
            </select>

            <select
              className="border border-zinc-300 dark:border-zinc-700 p-2 bg-white dark:bg-zinc-900"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
            >
              <option value="All Statuses">All Statuses</option>
              <option value="Action taken">Work Underway</option>
              <option value="Under review">Awaiting Verification</option>
              <option value="Stalled">Stalled</option>
            </select>

            <select
              className="border border-zinc-300 dark:border-zinc-700 p-2 bg-white dark:bg-zinc-900"
              value={stateFilter}
              onChange={(e) => setStateFilter(e.target.value)}
            >
              {uniqueStates.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

          <div className="mt-3 text-xs font-mono text-zinc-500 uppercase tracking-widest">
            Showing {filteredData.length} Sites
          </div>
        </div>

        <div className="overflow-y-auto flex-grow p-4 space-y-3">
          {filteredData.length === 0 ? (
            <p className="text-sm text-zinc-500 italic">No locations match your current filters.</p>
          ) : (
            filteredData.map((ticket) => (
              <div
                key={ticket.id}
                className="border border-zinc-200 dark:border-zinc-800 p-3 hover:border-zinc-400 transition-colors bg-white dark:bg-zinc-950"
              >
                <div className="flex justify-between items-start mb-1">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">
                    {ticket.category}
                  </span>
                  <span
                    className={`w-2.5 h-2.5 rounded-full ${
                      ticket.severity === 'Severe' ? 'bg-red-600' : 'bg-amber-400'
                    }`}
                  />
                </div>
                <h4 className="font-serif font-bold mb-1">{ticket.placeName}</h4>
                <div className="text-xs text-zinc-500 mb-2">
                  {ticket.district}, {ticket.state}
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="font-medium">{ticket.status}</span>
                  <Link
                    to={`/site/${ticket.id}`}
                    className="text-red-600 dark:text-red-400 hover:underline font-bold uppercase tracking-widest text-[10px]"
                  >
                    View &rarr;
                  </Link>
                </div>
              </div>
            ))
          )}
        </div>
      </aside>

      {/* Map Area */}
      <main className="w-full h-[55vh] md:h-full md:flex-grow relative order-1 md:order-2 z-0">
        <MapContainer center={[22.5937, 78.9629]} zoom={5} style={{ height: '100%', width: '100%' }}>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
            url={tileUrl}
          />

          {filteredData.map((ticket) => (
            <Marker key={ticket.id} position={ticket.coordinates} icon={createCustomMarker(ticket.severity)}>
              <Popup>
                <div className="font-sans min-w-[200px]">
                  <div className="text-[10px] uppercase tracking-widest font-bold text-zinc-500 mb-1">
                    {ticket.category}
                  </div>
                  <h3 className="font-serif text-lg font-bold leading-tight mb-1">{ticket.placeName}</h3>
                  <p className="text-xs text-zinc-500 mb-3">
                    {ticket.district}, {ticket.state}
                  </p>

                  <div className="border-t border-zinc-200 dark:border-zinc-700 pt-2 mb-3 text-xs space-y-1">
                    <div className="flex justify-between">
                      <span className="text-zinc-500">Severity:</span>
                      <span className="font-bold">{ticket.severity}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-500">Status:</span>
                      <span className="font-bold">{ticket.status}</span>
                    </div>
                  </div>

                  <Link
                    to={`/site/${ticket.id}`}
                    className="block w-full text-center bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 text-xs font-bold uppercase tracking-widest py-2 hover:opacity-90 transition-opacity"
                  >
                    View Full Site
                  </Link>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </main>
    </div>
  );
};

export default MapView;
