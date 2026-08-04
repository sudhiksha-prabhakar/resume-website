import React from 'react';
import { personalInfo } from '../data/portfolioData';
import { FiArrowUp, FiHeart, FiCode } from 'react-icons/fi';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 border-t border-slate-200 dark:border-slate-800/80 bg-white/50 dark:bg-[#07090e]/50 backdrop-blur-md relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Brand */}
        <div className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-lg bg-gradient-to-tr from-indigo-600 to-cyan-400 flex items-center justify-center text-white font-mono text-sm font-bold shadow-md">
            <FiCode />
          </span>
          <span className="font-mono text-sm font-bold text-slate-900 dark:text-white">
            Sudhiksha Prabhakar
          </span>
        </div>

        {/* Made with ❤️ */}
        <p className="text-xs text-slate-500 dark:text-slate-400 font-mono text-center flex items-center justify-center gap-1.5">
          Made with <FiHeart className="w-3.5 h-3.5 text-rose-500 fill-current animate-pulse" /> by Sudhiksha • Last updated {personalInfo.lastUpdated}
        </p>

        {/* Back to top button */}
        <button
          onClick={scrollToTop}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-indigo-600 hover:text-white text-slate-700 dark:text-slate-300 text-xs font-mono font-bold transition-all duration-300 hover:scale-105"
        >
          <span>Back to Top</span>
          <FiArrowUp className="w-3.5 h-3.5" />
        </button>

      </div>
    </footer>
  );
}
