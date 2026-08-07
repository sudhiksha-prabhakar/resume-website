import React from 'react';
import { personalInfo } from '../data/portfolioData';
import { FiArrowUp, FiHeart, FiCode } from 'react-icons/fi';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 border-t border-[#e3d8ca] bg-[#f4eee5]/80 backdrop-blur-md relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Brand */}
        <div className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-lg bg-[#3b2a20] flex items-center justify-center text-white font-mono text-sm font-bold shadow-sm">
            <FiCode />
          </span>
          <span className="font-mono text-sm font-bold text-[#3b2a20]">
            Sudhiksha Prabhakar
          </span>
        </div>

        {/* Made with ❤️ */}
        <p className="text-xs text-[#6e5a4d] font-mono text-center flex items-center justify-center gap-1.5">
          Made with <FiHeart className="w-3.5 h-3.5 text-[#a45a47] fill-current animate-pulse" /> by Sudhiksha • Last updated {personalInfo.lastUpdated}
        </p>

        {/* Back to top button */}
        <button
          onClick={scrollToTop}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white hover:bg-[#3b2a20] hover:text-white text-[#3b2a20] border border-[#e3d8ca] text-xs font-mono font-bold transition-all duration-300 hover:scale-105 shadow-sm"
        >
          <span>Back to Top</span>
          <FiArrowUp className="w-3.5 h-3.5" />
        </button>

      </div>
    </footer>
  );
}
