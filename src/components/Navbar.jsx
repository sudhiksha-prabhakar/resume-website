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
          ? 'py-3 bg-[#f8f4ee]/90 backdrop-blur-md border-b border-[#e3d8ca] shadow-sm'
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#hero"
          className="flex items-center gap-2 group text-xl font-bold font-mono tracking-tight"
        >
          <span className="w-9 h-9 rounded-xl bg-[#3b2a20] flex items-center justify-center text-white shadow-md shadow-[#3b2a20]/15 group-hover:scale-105 transition-transform">
            <FiCode className="w-5 h-5" />
          </span>
          <span className="text-[#3b2a20] font-mono">
            Sudhiksha<span className="text-[#a45a47] font-bold">.dev</span>
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 bg-[#f4eee5]/80 p-1.5 rounded-full border border-[#e3d8ca] backdrop-blur-md">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.replace('#', '');
            return (
              <a
                key={link.name}
                href={link.href}
                className={`relative px-4 py-1.5 rounded-full text-xs font-semibold transition-colors duration-200 ${
                  isActive
                    ? 'text-[#3b2a20]'
                    : 'text-[#6e5a4d] hover:text-[#3b2a20]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    className="absolute inset-0 bg-white rounded-full shadow-sm"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{link.name}</span>
              </a>
            );
          })}
        </nav>

        {/* Desktop Actions (Terminal, Dark Toggle) */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={onOpenTerminal}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white hover:bg-[#f4eee5] text-[#3b2a20] border border-[#e3d8ca] text-xs font-mono font-bold transition-all hover:scale-105 shadow-sm"
            title="Open Interactive CLI Terminal"
          >
            <FiTerminal className="w-4 h-4 text-[#3b2a20]" />
            <span>Terminal</span>
          </button>

          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-xl bg-white hover:bg-[#f4eee5] text-[#3b2a20] border border-[#e3d8ca] transition-all hover:rotate-12 shadow-sm"
            title="Toggle Theme"
          >
            {theme === 'dark' ? <FiSun className="w-4 h-4 text-[#a45a47]" /> : <FiMoon className="w-4 h-4 text-[#3b2a20]" />}
          </button>
        </div>

        {/* Mobile controls */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg bg-white text-[#3b2a20] border border-[#e3d8ca]"
          >
            {theme === 'dark' ? <FiSun className="w-4 h-4" /> : <FiMoon className="w-4 h-4" />}
          </button>
          
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2.5 rounded-lg bg-white text-[#3b2a20] border border-[#e3d8ca]"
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
            className="md:hidden bg-[#f8f4ee]/95 backdrop-blur-xl border-b border-[#e3d8ca] overflow-hidden"
          >
            <div className="px-4 pt-3 pb-6 space-y-3">
              <div className="mb-3">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenTerminal();
                  }}
                  className="w-full flex items-center justify-center gap-2 p-2.5 rounded-xl bg-white text-xs font-semibold text-[#3b2a20] border border-[#e3d8ca]"
                >
                  <FiTerminal className="w-4 h-4 text-[#3b2a20]" />
                  <span>Terminal CLI</span>
                </button>
              </div>

              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg text-sm font-medium text-[#3b2a20] hover:bg-[#f4eee5]"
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
