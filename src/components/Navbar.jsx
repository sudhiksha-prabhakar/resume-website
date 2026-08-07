import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { 
  FiSun, 
  FiMoon, 
  FiMenu, 
  FiX, 
  FiTerminal, 
  FiMessageSquare,
  FiCode
} from 'react-icons/fi';

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Certifications', href: '#certifications' },
  { name: 'Profiles', href: '#profiles' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar({ onOpenTerminal, onOpenBot }) {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      // Section intersection detection
      const sections = ['hero', 'about', 'skills', 'experience', 'projects', 'certifications', 'profiles', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'py-3 bg-[#faf6f0]/90 dark:bg-[#181412]/90 backdrop-blur-md border-b border-[#e8dfd1] dark:border-[#3d3129] shadow-md'
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#hero"
          className="flex items-center gap-2 group text-xl font-bold font-mono tracking-tight"
        >
          <span className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-600 to-orange-500 flex items-center justify-center text-white shadow-lg shadow-amber-500/20 group-hover:scale-105 transition-transform">
            <FiCode className="w-5 h-5" />
          </span>
          <span className="text-stone-900 dark:text-white font-mono">
            Sudhiksha<span className="text-amber-600 dark:text-amber-400 font-bold">.dev</span>
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 bg-[#f4ede2]/80 dark:bg-[#221c18]/80 p-1.5 rounded-full border border-[#e8dfd1] dark:border-[#3d3129] backdrop-blur-md">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.replace('#', '');
            return (
              <a
                key={link.name}
                href={link.href}
                className={`relative px-4 py-1.5 rounded-full text-xs font-semibold transition-colors duration-200 ${
                  isActive
                    ? 'text-amber-700 dark:text-amber-400'
                    : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    className="absolute inset-0 bg-white dark:bg-[#2d241e] rounded-full shadow-sm"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{link.name}</span>
              </a>
            );
          })}
        </nav>

        {/* Desktop Actions (Terminal, Bot, Dark Toggle) */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={onOpenTerminal}
            className="p-2.5 rounded-xl bg-[#f4ede2] dark:bg-[#221c18] hover:bg-amber-100/50 dark:hover:bg-[#2d241e] text-stone-700 dark:text-stone-300 border border-[#e8dfd1] dark:border-[#3d3129] transition-all hover:scale-105"
            title="Open Interactive CLI Terminal"
          >
            <FiTerminal className="w-4 h-4 text-amber-600 dark:text-amber-400" />
          </button>

          <button
            onClick={onOpenBot}
            className="flex items-center gap-2 px-3 py-2 rounded-xl bg-amber-100/60 dark:bg-amber-950/40 hover:bg-amber-200/60 dark:hover:bg-amber-900/50 text-amber-700 dark:text-amber-400 border border-amber-300/60 dark:border-amber-800/60 text-xs font-semibold transition-all hover:scale-105"
            title="Ask SudhiBot AI"
          >
            <FiMessageSquare className="w-4 h-4 text-amber-500 animate-pulse" />
            <span>AI Bot</span>
          </button>

          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-xl bg-[#f4ede2] dark:bg-[#221c18] hover:bg-amber-100/50 dark:hover:bg-[#2d241e] text-amber-600 dark:text-amber-400 border border-[#e8dfd1] dark:border-[#3d3129] transition-all hover:rotate-12"
            title="Toggle Theme"
          >
            {theme === 'dark' ? <FiSun className="w-4 h-4" /> : <FiMoon className="w-4 h-4" />}
          </button>
        </div>

        {/* Mobile controls */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg bg-[#f4ede2] dark:bg-[#221c18] text-amber-600 dark:text-amber-400"
          >
            {theme === 'dark' ? <FiSun className="w-4 h-4" /> : <FiMoon className="w-4 h-4" />}
          </button>
          
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2.5 rounded-lg bg-[#f4ede2] dark:bg-[#221c18] text-stone-700 dark:text-stone-200"
          >
            {mobileMenuOpen ? <FiX className="w-5 h-5" /> : <FiMenu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#faf6f0]/95 dark:bg-[#181412]/95 backdrop-blur-xl border-b border-[#e8dfd1] dark:border-[#3d3129] overflow-hidden"
          >
            <div className="px-4 pt-3 pb-6 space-y-3">
              <div className="grid grid-cols-2 gap-2 mb-3">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenTerminal();
                  }}
                  className="flex items-center justify-center gap-2 p-2.5 rounded-xl bg-[#f4ede2] dark:bg-[#221c18] text-xs font-semibold text-stone-800 dark:text-stone-200"
                >
                  <FiTerminal className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                  <span>Terminal</span>
                </button>

                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenBot();
                  }}
                  className="flex items-center justify-center gap-2 p-2.5 rounded-xl bg-amber-100/60 dark:bg-amber-950/60 text-xs font-semibold text-amber-700 dark:text-amber-400"
                >
                  <FiMessageSquare className="w-4 h-4 text-amber-500" />
                  <span>AI Assistant</span>
                </button>
              </div>

              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg text-sm font-medium text-stone-700 dark:text-stone-300 hover:bg-amber-100/50 dark:hover:bg-[#221c18]"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
