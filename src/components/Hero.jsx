import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../data/portfolioData';
import { 
  FiGithub, 
  FiLinkedin, 
  FiMail, 
  FiFileText, 
  FiArrowRight, 
  FiAward,
  FiCode
} from 'react-icons/fi';
import { HiSparkles } from 'react-icons/hi2';

export default function Hero({ onOpenResume }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Typing effect logic
  useEffect(() => {
    const currentRole = personalInfo.typingRoles[roleIndex];
    const typingSpeed = isDeleting ? 40 : 80;

    const timer = setTimeout(() => {
      if (!isDeleting && displayText === currentRole) {
        setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && displayText === '') {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % personalInfo.typingRoles.length);
      } else {
        setDisplayText(
          isDeleting
            ? currentRole.substring(0, displayText.length - 1)
            : currentRole.substring(0, displayText.length + 1)
        );
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Glow background blobs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-amber-600/15 dark:bg-amber-600/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[350px] h-[350px] bg-orange-500/15 dark:bg-orange-500/15 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Text & CTAs */}
          <motion.div
            className="lg:col-span-7 space-y-6 text-left"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100/60 dark:bg-amber-950/60 border border-amber-300/60 dark:border-amber-800/80 text-amber-700 dark:text-amber-400 text-xs font-semibold">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
              </span>
              <span>Available for SDE, Full-Stack & Data Roles</span>
              <HiSparkles className="w-3.5 h-3.5 text-amber-500" />
            </div>

            {/* Main Headline */}
            <div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-stone-900 dark:text-white tracking-tight leading-tight">
                Hi, I'm <span className="text-gradient">Sudhiksha</span> 👋
              </h1>
              
              {/* Dynamic Animated Typing Role */}
              <div className="h-12 mt-2 flex items-center">
                <p className="text-xl sm:text-2xl font-mono font-semibold text-stone-700 dark:text-stone-300">
                  <span className="text-amber-600 dark:text-amber-400 font-bold">&gt; </span>
                  <span className="text-stone-900 dark:text-white">{displayText}</span>
                  <span className="animate-pulse text-amber-500">|</span>
                </p>
              </div>
            </div>

            {/* Bio */}
            <p className="text-base sm:text-lg text-stone-600 dark:text-stone-300 max-w-2xl leading-relaxed">
              Final-year Computer Science Engineering student at Jyothy Institute of Technology (GPA: 8.91). 
              Crafting intelligent web applications with <span className="font-semibold text-amber-700 dark:text-amber-400">React, MERN, Java, Python</span>, and <span className="font-semibold text-orange-700 dark:text-orange-400">Generative AI</span>.
            </p>

            {/* Highlights Grid Pills */}
            <div className="flex flex-wrap gap-2 pt-2">
              <span className="px-3 py-1 rounded-lg bg-[#f4ede2] dark:bg-[#221c18] text-xs font-mono text-stone-700 dark:text-stone-300 border border-[#e8dfd1] dark:border-[#3d3129]">
                🎓 BE CSE (2027) • 8.91 GPA
              </span>
              <span className="px-3 py-1 rounded-lg bg-[#f4ede2] dark:bg-[#221c18] text-xs font-mono text-stone-700 dark:text-stone-300 border border-[#e8dfd1] dark:border-[#3d3129]">
                ☁️ AWS & GCP Certified
              </span>
              <span className="px-3 py-1 rounded-lg bg-[#f4ede2] dark:bg-[#221c18] text-xs font-mono text-stone-700 dark:text-stone-300 border border-[#e8dfd1] dark:border-[#3d3129]">
                ⚡ 100+ LeetCode Solved
              </span>
            </div>

            {/* CTA Buttons & Social Icons */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                onClick={onOpenResume}
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-600 via-amber-500 to-orange-600 text-white font-semibold text-sm shadow-lg shadow-amber-500/25 hover:shadow-amber-500/35 hover:scale-[1.02] active:scale-95 transition-all duration-200"
              >
                <FiFileText className="w-4 h-4" />
                <span>View Resume</span>
              </button>

              <a
                href="#contact"
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white dark:bg-[#221c18] text-stone-900 dark:text-white border border-[#e8dfd1] dark:border-[#3d3129] font-semibold text-sm hover:bg-amber-50 dark:hover:bg-[#2d241e] hover:scale-[1.02] active:scale-95 transition-all duration-200"
              >
                <FiMail className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                <span>Contact Me</span>
                <FiArrowRight className="w-4 h-4" />
              </a>

              {/* Social Icons */}
              <div className="flex items-center gap-2 pl-2">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-[#f4ede2] dark:bg-[#221c18] text-stone-700 dark:text-stone-300 hover:text-amber-600 dark:hover:text-amber-400 border border-[#e8dfd1] dark:border-[#3d3129] transition-all hover:scale-110"
                  title="GitHub Profile"
                >
                  <FiGithub className="w-5 h-5" />
                </a>

                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-[#f4ede2] dark:bg-[#221c18] text-stone-700 dark:text-stone-300 hover:text-amber-600 dark:hover:text-amber-400 border border-[#e8dfd1] dark:border-[#3d3129] transition-all hover:scale-110"
                  title="LinkedIn Profile"
                >
                  <FiLinkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Profile Photo Card with Glowing Aura & Floating Tech Badges */}
          <motion.div
            className="lg:col-span-5 flex justify-center relative"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative group">
              {/* Spinning gradient aura ring */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-amber-600 via-orange-500 to-amber-500 rounded-3xl blur-lg opacity-70 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse-slow" />

              {/* Photo Container */}
              <div className="relative rounded-3xl bg-[#221c18] border border-[#3d3129] p-2 overflow-hidden shadow-2xl">
                <img
                  src={personalInfo.profileImage}
                  alt={personalInfo.name}
                  className="w-72 h-80 sm:w-80 sm:h-96 object-cover object-center rounded-2xl group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Bottom Overlay Gradient */}
                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#181412] via-[#181412]/60 to-transparent flex items-end p-4">
                  <div>
                    <h3 className="text-white font-bold text-lg font-mono">{personalInfo.name}</h3>
                    <p className="text-xs text-amber-400 font-medium">Full-Stack & AI Developer</p>
                  </div>
                </div>
              </div>

              {/* Floating Badge 1: GPA */}
              <motion.div
                className="absolute -top-4 -right-4 glass-card p-3 rounded-2xl flex items-center gap-3 shadow-xl border border-stone-200/50 dark:border-[#3d3129]"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-500 dark:text-amber-400 flex items-center justify-center font-bold">
                  <FiAward className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs text-stone-500 dark:text-stone-400 font-medium">Academic Record</div>
                  <div className="text-sm font-bold text-stone-900 dark:text-white">8.91 / 10 GPA</div>
                </div>
              </motion.div>

              {/* Floating Badge 2: AI & Web Tech */}
              <motion.div
                className="absolute -bottom-4 -left-4 glass-card p-3 rounded-2xl flex items-center gap-3 shadow-xl border border-stone-200/50 dark:border-[#3d3129]"
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              >
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                  <FiCode className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs text-stone-500 dark:text-stone-400 font-medium">Core Stack</div>
                  <div className="text-sm font-bold text-stone-900 dark:text-white">MERN • Python • Java</div>
                </div>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
