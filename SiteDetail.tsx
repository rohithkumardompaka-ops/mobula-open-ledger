import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { mobulaSeedData, TimelineStage } from '../data/seedData';
import SEO from '../components/SEO';

const timelineStages: TimelineStage[] = [
  'Reported',
  'Acknowledged',
  'Assessment ordered',
  'Assessed',
  'Plan prepared',
  'Funded',
  'Work started',
  'Work finished',
  'Under monitoring',
];

const SiteDetail = () => {
  const { id } = useParams();
  const site = mobulaSeedData.find((s) => s.id === id) || mobulaSeedData[0];
  const currentStageIndex = timelineStages.indexOf(site.currentTimelineStage);

  return (
    <div className="bg-[#FAF9F6] dark:bg-zinc-950 min-h-screen font-sans text-zinc-900 dark:text-zinc-100 pb-20">
      <SEO title={site.placeName} description={site.description} />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-4">
        <Link
          to="/explore"
          className="text-xs font-bold uppercase tracking-widest text-zinc-500 hover:text-zinc-900 dark:hover:text-white inline-flex items-center gap-2"
        >
          &larr; Back to Ledger
        </Link>
      </div>

      {/* Header */}
      <header className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-8 border-b-2 border-zinc-900 dark:border-zinc-100">
        <div className="flex flex-wrap gap-2 mb-4">
          <span className="bg-zinc-200 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 text-[10px] font-bold uppercase tracking-widest px-2 py-1">
            {site.id}
          </span>
          <span className="bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-[10px] font-bold uppercase tracking-widest px-2 py-1">
            {site.category}
          </span>
          <span
            className={`text-[10px] font-bold uppercase tracking-widest px-2 py-1 ${
              site.severity === 'Severe' ? 'bg-red-700 text-white' : 'bg-amber-400 text-black'
            }`}
          >
            SEVERITY: {site.severity}
          </span>
        </div>

        <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4 leading-tight">{site.placeName}</h1>
        <div className="text-lg text-zinc-600 dark:text-zinc-400 font-medium mb-6">
          {site.district}, {site.state}
        </div>
        <p className="text-xl leading-relaxed text-zinc-800 dark:text-zinc-200 max-w-4xl border-l-4 border-zinc-300 dark:border-zinc-700 pl-4">
          {site.description}
        </p>
      </header>

      {/* At A Glance */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 border-b border-zinc-300 dark:border-zinc-800">
        <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-6">At a Glance</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-sm">
          <div>
            <div className="text-zinc-500 font-medium mb-1">Causes</div>
            <div className="font-semibold">{site.causes}</div>
          </div>
          <div>
            <div className="text-zinc-500 font-medium mb-1">Scale</div>
            <div className="font-semibold">{site.scale}</div>
          </div>
          <div>
            <div className="text-zinc-500 font-medium mb-1">Duration</div>
            <div className="font-semibold">{site.duration}</div>
          </div>
          <div>
            <div className="text-zinc-500 font-medium mb-1">Affected Population</div>
            <div className="font-semibold">{site.affectedPopulation}</div>
          </div>
          <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800">
            <div className="text-zinc-500 font-medium mb-1">First Reported</div>
            <div className="font-mono text-xs">{site.firstReported}</div>
          </div>
          <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800">
            <div className="text-zinc-500 font-medium mb-1">Last Reviewed</div>
            <div className="font-mono text-xs">{site.lastReviewed}</div>
          </div>
          <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 col-span-2">
            <div className="text-zinc-500 font-medium mb-1">Current Status</div>
            <div className="font-bold text-red-600 dark:text-red-400 uppercase tracking-wider">{site.status}</div>
          </div>
        </div>
      </section>

      {/* Accountability & Timeline */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col md:flex-row gap-12 border-b border-zinc-300 dark:border-zinc-800">
        <div className="md:w-1/3">
          <h2 className="font-serif text-2xl font-bold mb-6">Who is supposed to fix this?</h2>
          <div className="bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800 p-5">
            <div className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-2">Primary Authority</div>
            <h3 className="font-bold text-lg leading-tight mb-2">{site.responsibleAuthority.name}</h3>
            <div className="text-xs font-medium text-zinc-500 mb-4 pb-4 border-b border-zinc-200 dark:border-zinc-800">
              Level: {site.responsibleAuthority.level}
            </div>
            <div className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
              <strong>Analyst Note:</strong> {site.responsibleAuthority.notes}
            </div>
          </div>
        </div>

        <div className="md:w-2/3">
          <h2 className="font-serif text-2xl font-bold mb-6">Remediation Progress</h2>
          <div className="bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800 p-6 md:p-8">
            <div className="relative border-l-2 border-zinc-200 dark:border-zinc-800 ml-3 md:ml-4 space-y-6">
              {timelineStages.map((stage, index) => {
                const isCompleted = index < currentStageIndex;
                const isActive = index === currentStageIndex;
                const isPending = index > currentStageIndex;

                return (
                  <div key={stage} className={`relative pl-8 ${isPending ? 'opacity-40' : 'opacity-100'}`}>
                    <span
                      className={`absolute -left-[9px] top-1 w-4 h-4 rounded-full border-2 bg-white dark:bg-zinc-900 ${
                        isCompleted ? 'border-emerald-500 bg-emerald-500' : ''
                      } ${isActive ? 'border-red-600 animate-pulse' : ''} ${isPending ? 'border-zinc-300 dark:border-zinc-700' : ''}`}
                    />
                    <h4
                      className={`text-sm md:text-base font-bold uppercase tracking-wider ${
                        isActive ? 'text-red-600 dark:text-red-400' : ''
                      }`}
                    >
                      {stage}
                    </h4>
                    {isActive && (
                      <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1 font-mono bg-zinc-100 dark:bg-zinc-800 inline-block px-2 py-1">
                        Current Stage ({site.status})
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Initiatives */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-b border-zinc-300 dark:border-zinc-800">
        <h2 className="font-serif text-2xl font-bold mb-6">Active Initiatives & Programmes</h2>
        {site.initiatives.length === 0 ? (
          <p className="text-zinc-500 italic">No verified remediation initiatives currently documented for this site.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {site.initiatives.map((init) => (
              <div key={init.id} className="bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800 p-5 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-3">
                    <span className="bg-zinc-100 dark:bg-zinc-800 text-[10px] font-bold uppercase tracking-widest px-2 py-1">
                      {init.type}
                    </span>
                    <span className="text-xs font-mono text-zinc-500">Est. {init.yearStarted}</span>
                  </div>
                  <h3 className="font-bold text-lg mb-1">{init.name}</h3>
                  <div className="text-sm font-medium text-zinc-500 mb-3">{init.organization}</div>
                  <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed mb-4">{init.description}</p>
                </div>
                <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 text-xs text-zinc-500 flex justify-between">
                  <div><strong>Status:</strong> {init.status}</div>
                  <div className="font-mono">Verified: {init.lastVerified}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Evidence & Complaint */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col lg:flex-row gap-8">
        <div className="lg:w-1/2">
          <h2 className="font-serif text-2xl font-bold mb-6">Evidence & Sources</h2>
          <ul className="space-y-3">
            {site.evidence.map((item, idx) => (
              <li key={idx} className="bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800 p-3">
                <div className="flex justify-between items-center">
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-1">{item.type}</div>
                    <div className="text-sm font-medium">{item.title}</div>
                  </div>
                  <div className="text-xs font-mono text-zinc-400">{item.date}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:w-1/2">
          <h2 className="font-serif text-2xl font-bold mb-6">File a Formal Complaint</h2>
          <div className="bg-zinc-900 text-zinc-300 p-6 border-t-4 border-amber-500">
            <h3 className="text-white font-bold mb-2">Escalate this Issue</h3>
            {site.complaintInfo.hasDirectLink && site.complaintInfo.directLink ? (
              <>
                <p className="text-sm mb-4 leading-relaxed">
                  The responsible authority maintains a verified grievance portal for this location.
                </p>
                <a
                  href={site.complaintInfo.directLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block bg-white text-zinc-900 font-bold uppercase tracking-widest text-xs px-6 py-3 hover:bg-zinc-200 transition-colors"
                >
                  Open Official Portal &rarr;
                </a>
              </>
            ) : (
              <>
                <p className="text-sm mb-4 leading-relaxed">
                  <strong>Transparency Note:</strong> Local authorities have not published a verified, direct complaint
                  portal for this specific site.
                </p>
                <p className="text-sm mb-6 leading-relaxed">
                  To register a formal grievance, use India's Centralized Public Grievance Redress and Monitoring System
                  (CPGRAMS) and route it to the relevant state authority.
                </p>
                <a
                  href="https://pgportal.gov.in/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block border border-zinc-500 text-white font-bold uppercase tracking-widest text-xs px-6 py-3 hover:bg-zinc-800 transition-colors"
                >
                  File via CPGRAMS &rarr;
                </a>
              </>
            )}
            <div className="mt-6 pt-4 border-t border-zinc-800 text-[10px] font-mono text-zinc-500">
              LINK AVAILABILITY LAST CHECKED: {site.complaintInfo.lastChecked}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SiteDetail;
