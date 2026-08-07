import React from 'react';
import { personalInfo } from '../data/portfolioData';
import { FiArrowUp, FiHeart, FiCode } from 'react-icons/fi';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 border-t border-[#e8dfd1] dark:border-[#3d3129] bg-[#faf6f0]/60 dark:bg-[#181412]/60 backdrop-blur-md relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Brand */}
        <div className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-lg bg-gradient-to-tr from-amber-600 to-orange-500 flex items-center justify-center text-white font-mono text-sm font-bold shadow-md shadow-amber-500/20">
            <FiCode />
          </span>
          <span className="font-mono text-sm font-bold text-stone-900 dark:text-white">
            Sudhiksha Prabhakar
          </span>
        </div>

        {/* Made with ❤️ */}
        <p className="text-xs text-stone-500 dark:text-stone-400 font-mono text-center flex items-center justify-center gap-1.5">
          Made with <FiHeart className="w-3.5 h-3.5 text-amber-600 fill-current animate-pulse" /> by Sudhiksha • Last updated {personalInfo.lastUpdated}
        </p>

        {/* Back to top button */}
        <button
          onClick={scrollToTop}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#f4ede2] dark:bg-[#221c18] hover:bg-amber-600 hover:text-white text-stone-700 dark:text-stone-300 border border-[#e8dfd1] dark:border-[#3d3129] text-xs font-mono font-bold transition-all duration-300 hover:scale-105"
        >
          <span>Back to Top</span>
          <FiArrowUp className="w-3.5 h-3.5" />
        </button>

      </div>
    </footer>
  );
}
