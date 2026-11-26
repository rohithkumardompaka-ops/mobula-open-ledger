import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../../components/SEO';

interface CitizenReport {
  id: string;
  submittedAt: string;
  placeName: string;
  pollutionType: string;
  description: string;
  isAnonymous: boolean;
  alias?: string;
}

interface StaleSite {
  id: string;
  placeName: string;
  lastReviewed: string;
  issue: 'Stale Data' | 'Unverified Complaint Link' | 'Needs Source Check';
}

interface AuditLog {
  id: string;
  timestamp: string;
  adminId: string;
  action: string;
  targetId: string;
  details: string;
}

const initialReports: CitizenReport[] = [
  {
    id: 'REP-9921',
    submittedAt: '2026-09-14T08:30:00Z',
    placeName: 'Mutha River Discharge',
    pollutionType: 'Industrial Runoff',
    description: 'Bright blue dye discharging from a pipe under the main bridge every night this week.',
    isAnonymous: true,
  },
  {
    id: 'REP-9922',
    submittedAt: '2026-09-15T14:15:00Z',
    placeName: 'Okhla Phase 2 Scrap Fire',
    pollutionType: 'Air / Smog',
    description: 'Open burning of rubber and electronic wire casing behind the industrial lots.',
    isAnonymous: false,
    alias: 'LocalResident09',
  },
];

const initialStaleSites: StaleSite[] = [
  { id: 'MOB-24-001', placeName: 'Varthur Lake', lastReviewed: '2025-11-10', issue: 'Stale Data' },
  { id: 'MOB-25-112', placeName: 'Korba Ash Pond', lastReviewed: '2026-02-15', issue: 'Unverified Complaint Link' },
];

const initialLogs: AuditLog[] = [
  {
    id: 'LOG-01',
    timestamp: '2026-09-15T09:00:00Z',
    adminId: 'admin_primary',
    action: 'STATUS_UPDATE',
    targetId: 'MOB-26-089',
    details: "Changed status from 'Reported' to 'Action taken'.",
  },
];

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState<'triage' | 'maintenance' | 'audit'>('triage');
  const [reports, setReports] = useState<CitizenReport[]>(initialReports);
  const [staleSites, setStaleSites] = useState<StaleSite[]>(initialStaleSites);
  const [logs, setLogs] = useState<AuditLog[]>(initialLogs);
  const [selectedReportId, setSelectedReportId] = useState<string | null>(initialReports[0]?.id || null);

  const activeReport = reports.find((r) => r.id === selectedReportId);

  const handleDecision = (report: CitizenReport, approved: boolean) => {
    setReports((prev) => prev.filter((r) => r.id !== report.id));
    setSelectedReportId(null);
    setLogs((prev) => [
      {
        id: `LOG-${Date.now()}`,
        timestamp: new Date().toISOString(),
        adminId: 'admin_primary',
        action: approved ? 'REPORT_APPROVED' : 'REPORT_REJECTED',
        targetId: report.id,
        details: approved ? 'Promoted to verified ledger entry.' : 'Rejected during maintainer triage.',
      },
      ...prev,
    ]);
  };

  const handleMarkVerified = (site: StaleSite) => {
    setStaleSites((prev) => prev.filter((s) => s.id !== site.id));
    setLogs((prev) => [
      {
        id: `LOG-${Date.now()}`,
        timestamp: new Date().toISOString(),
        adminId: 'admin_primary',
        action: 'SITE_VERIFIED',
        targetId: site.id,
        details: 'Verified status and refreshed lastReviewed timestamp.',
      },
      ...prev,
    ]);
  };

  return (
    <div className="bg-zinc-100 dark:bg-zinc-950 min-h-screen font-sans text-zinc-900 dark:text-zinc-200 flex flex-col">
      <SEO title="Maintainer Portal" description="Protected admin triage queue and audit trail." />

      <header className="bg-zinc-900 text-white px-6 py-3 flex justify-between items-center border-b-4 border-emerald-600">
        <div className="flex items-center gap-4">
          <Link to="/" className="font-serif text-xl font-bold">MOBULA</Link>
          <span className="bg-emerald-600 text-[10px] font-bold uppercase tracking-widest px-2 py-1">Maintainer Portal</span>
        </div>
        <span className="text-xs font-mono text-zinc-400">Logged in as: Admin_Primary</span>
      </header>

      <div className="flex flex-grow flex-col md:flex-row">
        <aside className="w-full md:w-64 bg-white dark:bg-zinc-900 border-r border-zinc-300 dark:border-zinc-800">
          <button
            type="button"
            onClick={() => setActiveTab('triage')}
            className={`w-full text-left px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 flex justify-between ${
              activeTab === 'triage' ? 'bg-zinc-100 dark:bg-zinc-800 border-l-4 border-l-emerald-500 font-bold' : ''
            }`}
          >
            <span>Triage Queue</span>
            <span className="bg-red-600 text-white text-[10px] px-2 py-0.5 rounded-full">{reports.length}</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('maintenance')}
            className={`w-full text-left px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 flex justify-between ${
              activeTab === 'maintenance' ? 'bg-zinc-100 dark:bg-zinc-800 border-l-4 border-l-emerald-500 font-bold' : ''
            }`}
          >
            <span>Ledger Maintenance</span>
            <span className="bg-amber-500 text-black text-[10px] px-2 py-0.5 rounded-full">{staleSites.length}</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('audit')}
            className={`w-full text-left px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 ${
              activeTab === 'audit' ? 'bg-zinc-100 dark:bg-zinc-800 border-l-4 border-l-emerald-500 font-bold' : ''
            }`}
          >
            Audit Logs
          </button>
        </aside>

        <main className="flex-grow p-6 md:p-8">
          {activeTab === 'triage' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="space-y-2">
                {reports.length === 0 ? (
                  <p className="text-sm text-zinc-500">Triage queue is clear.</p>
                ) : (
                  reports.map((report) => (
                    <button
                      type="button"
                      key={report.id}
                      onClick={() => setSelectedReportId(report.id)}
                      className={`w-full text-left p-4 border ${
                        selectedReportId === report.id
                          ? 'bg-white dark:bg-zinc-900 border-zinc-900 dark:border-white'
                          : 'bg-white/60 dark:bg-zinc-900/50 border-zinc-300 dark:border-zinc-800'
                      }`}
                    >
                      <div className="text-[10px] font-mono text-zinc-500">{report.id}</div>
                      <div className="font-bold">{report.placeName}</div>
                      <div className="text-xs text-zinc-500">{report.pollutionType}</div>
                    </button>
                  ))
                )}
              </div>

              <div className="lg:col-span-2 bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800 p-6">
                {activeReport ? (
                  <div className="space-y-6">
                    <div>
                      <h2 className="font-serif text-3xl font-bold mb-1">{activeReport.placeName}</h2>
                      <p className="text-xs font-mono text-zinc-500">
                        {activeReport.pollutionType} • {activeReport.isAnonymous ? 'Anonymous' : activeReport.alias}
                      </p>
                    </div>
                    <p className="text-sm leading-relaxed bg-[#FAF9F6] dark:bg-zinc-950 p-4 border border-zinc-200 dark:border-zinc-800">
                      {activeReport.description}
                    </p>
                    <div className="flex gap-4">
                      <button
                        type="button"
                        onClick={() => handleDecision(activeReport, true)}
                        className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold uppercase tracking-widest text-xs py-3"
                      >
                        Approve & Publish
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDecision(activeReport, false)}
                        className="flex-1 border-2 border-red-600 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 font-bold uppercase tracking-widest text-xs py-3"
                      >
                        Reject
                      </button>
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-zinc-500">Select a report from the queue to inspect.</p>
                )}
              </div>
            </div>
          )}

          {activeTab === 'maintenance' && (
            <div className="space-y-4 max-w-3xl">
              {staleSites.length === 0 ? (
                <p className="text-sm text-zinc-500">All sites are verified and up to date.</p>
              ) : (
                staleSites.map((site) => (
                  <div
                    key={site.id}
                    className="bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800 p-5 flex justify-between items-center"
                  >
                    <div>
                      <div className="text-xs font-mono text-amber-600">{site.issue}</div>
                      <h3 className="font-bold text-lg">{site.placeName}</h3>
                      <div className="text-xs text-zinc-500">Last Checked: {site.lastReviewed}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleMarkVerified(site)}
                      className="bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 text-xs font-bold uppercase tracking-widest px-4 py-2"
                    >
                      Mark Verified
                    </button>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'audit' && (
            <div className="bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-zinc-200 dark:border-zinc-800 text-xs uppercase text-zinc-500">
                  <tr>
                    <th className="p-3">Time</th>
                    <th className="p-3">Action</th>
                    <th className="p-3">Target</th>
                    <th className="p-3">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                  {logs.map((log) => (
                    <tr key={log.id}>
                      <td className="p-3 font-mono text-xs">{new Date(log.timestamp).toLocaleString()}</td>
                      <td className="p-3 font-bold text-xs">{log.action}</td>
                      <td className="p-3 font-mono text-xs">{log.targetId}</td>
                      <td className="p-3 text-zinc-600 dark:text-zinc-400">{log.details}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
