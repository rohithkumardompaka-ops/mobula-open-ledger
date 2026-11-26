import React from 'react';
import { useTheme } from '../context/ThemeContext';

const ThemeToggle = () => {
  const { theme, setTheme } = useTheme();

  return (
    <div
      className="flex bg-zinc-800 p-1 text-[10px] font-bold uppercase tracking-widest rounded-sm border border-zinc-700"
      role="group"
      aria-label="Theme selector"
    >
      <button
        type="button"
        onClick={() => setTheme('light')}
        className={`px-2 py-1 transition-colors ${
          theme === 'light' ? 'bg-white text-zinc-900 shadow-sm' : 'text-zinc-400 hover:text-zinc-200'
        }`}
      >
        Light
      </button>
      <button
        type="button"
        onClick={() => setTheme('system')}
        className={`px-2 py-1 transition-colors ${
          theme === 'system' ? 'bg-zinc-600 text-white shadow-sm' : 'text-zinc-400 hover:text-zinc-200'
        }`}
      >
        Auto
      </button>
      <button
        type="button"
        onClick={() => setTheme('dark')}
        className={`px-2 py-1 transition-colors ${
          theme === 'dark' ? 'bg-zinc-950 text-white shadow-sm' : 'text-zinc-400 hover:text-zinc-200'
        }`}
      >
        Dark
      </button>
    </div>
  );
};

export default ThemeToggle;
