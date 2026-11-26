import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/layout/Navbar';

const Home = lazy(() => import('./pages/Home'));
const Explore = lazy(() => import('./pages/Explore'));
const MapView = lazy(() => import('./pages/Map'));
const States = lazy(() => import('./pages/States'));
const StateDetail = lazy(() => import('./pages/StateDetail'));
const SiteDetail = lazy(() => import('./pages/SiteDetail'));
const Initiatives = lazy(() => import('./pages/Initiatives'));
const Report = lazy(() => import('./pages/Report'));
const Data = lazy(() => import('./pages/Data'));
const Methodology = lazy(() => import('./pages/Methodology'));
const Safety = lazy(() => import('./pages/Safety'));
const About = lazy(() => import('./pages/About'));
const NotFound = lazy(() => import('./pages/NotFound'));
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));

const PageLoader = () => (
  <div className="min-h-[60vh] flex items-center justify-center bg-[#FAF9F6] dark:bg-zinc-950">
    <div className="font-mono text-xs uppercase tracking-widest text-zinc-500 animate-pulse">
      Loading Ledger Data...
    </div>
  </div>
);

const RequireMaintainerAuth = ({ children }: { children: JSX.Element }) => {
  // Replace with real Identity Provider RBAC check in production
  const isMaintainer = true;
  if (!isMaintainer) {
    return <Navigate to="/" replace />;
  }
  return children;
};

function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="min-h-screen flex flex-col transition-colors duration-300">
          <Navbar />
          <div className="flex-grow">
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/explore" element={<Explore />} />
                <Route path="/map" element={<MapView />} />
                <Route path="/states" element={<States />} />
                <Route path="/state/:stateId" element={<StateDetail />} />
                <Route path="/site/:id" element={<SiteDetail />} />
                <Route path="/initiatives" element={<Initiatives />} />
                <Route path="/report" element={<Report />} />
                <Route path="/data" element={<Data />} />
                <Route path="/methodology" element={<Methodology />} />
                <Route path="/safety" element={<Safety />} />
                <Route path="/about" element={<About />} />
                <Route
                  path="/admin/dashboard"
                  element={
                    <RequireMaintainerAuth>
                      <AdminDashboard />
                    </RequireMaintainerAuth>
                  }
                />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </div>
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
