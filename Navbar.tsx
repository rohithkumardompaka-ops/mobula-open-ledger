import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import ThemeToggle from '../ThemeToggle';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Explore', path: '/explore' },
    { name: 'Map', path: '/map' },
    { name: 'States', path: '/states' },
    { name: 'Initiatives', path: '/initiatives' },
    { name: 'Data', path: '/data' },
    { name: 'Methodology', path: '/methodology' },
  ];

  return (
    <nav className="bg-zinc-950 text-zinc-100 border-b border-zinc-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center gap-2">
              <span className="font-serif text-2xl font-bold tracking-tight text-white">MOBULA</span>
              <span className="hidden sm:block text-xs uppercase tracking-widest text-red-500 font-semibold mt-1">
                Open Ledger
              </span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-sm font-medium text-zinc-400 hover:text-white transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <ThemeToggle />
            <Link
              to="/report"
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors"
            >
              Report a Place
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-3">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="text-zinc-400 hover:text-white p-2"
              aria-expanded={isOpen}
              aria-label={isOpen ? 'Close main menu' : 'Open main menu'}
              aria-controls="mobile-menu"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div id="mobile-menu" className="lg:hidden bg-zinc-900 border-b border-zinc-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 text-base font-medium text-zinc-300 hover:text-white hover:bg-zinc-800"
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/safety"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 text-base font-medium text-zinc-300 hover:text-white hover:bg-zinc-800"
            >
              Safety
            </Link>
            <Link
              to="/about"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 text-base font-medium text-zinc-300 hover:text-white hover:bg-zinc-800"
            >
              About
            </Link>
            <Link
              to="/report"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 text-base font-bold text-red-500 hover:text-red-400"
            >
              REPORT A PLACE
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
