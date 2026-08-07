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
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#e8decb]/50 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[350px] h-[350px] bg-[#e3d8ca]/50 rounded-full blur-[100px] pointer-events-none" />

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
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#e8decb] border border-[#e3d8ca] text-[#3b2a20] text-xs font-semibold shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#a45a47] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#a45a47]"></span>
              </span>
              <span>Available for SDE, Full-Stack & Data Roles</span>
              <HiSparkles className="w-3.5 h-3.5 text-[#a45a47]" />
            </div>

            {/* Main Headline */}
            <div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#3b2a20] tracking-tight leading-tight">
                Hi, I'm <span className="text-gradient">Sudhiksha</span> 👋
              </h1>
              
              {/* Dynamic Animated Typing Role */}
              <div className="h-12 mt-2 flex items-center">
                <p className="text-xl sm:text-2xl font-mono font-semibold text-[#4a2c20]">
                  <span className="text-[#a45a47] font-bold">&gt; </span>
                  <span className="text-[#3b2a20]">{displayText}</span>
                  <span className="animate-pulse text-[#4a2c20]">|</span>
                </p>
              </div>
            </div>

            {/* Bio */}
            <p className="text-base sm:text-lg text-[#6e5a4d] max-w-2xl leading-relaxed">
              Building today what I'll proudly deploy tomorrow.
              <br />
              I'm a Computer Science student who loves transforming ideas into full-stack products—from intuitive frontends to scalable backends—with <span className="font-bold text-[#3b2a20]">Java, Python, React, MERN, Cloud</span>, and <span className="font-bold text-[#a45a47]">Generative AI</span>.
            </p>

            {/* Highlights Grid Pills */}
            <div className="flex flex-wrap gap-2 pt-2">
              <span className="px-3.5 py-1.5 rounded-xl bg-white text-xs font-mono font-bold text-[#3b2a20] border border-[#e3d8ca] shadow-sm">
                🎓 BE CSE (2027) • 8.91 GPA
              </span>
              <span className="px-3.5 py-1.5 rounded-xl bg-white text-xs font-mono font-bold text-[#3b2a20] border border-[#e3d8ca] shadow-sm">
                ☁️ AWS & GCP Certified
              </span>
              <span className="px-3.5 py-1.5 rounded-xl bg-white text-xs font-mono font-bold text-[#3b2a20] border border-[#e3d8ca] shadow-sm">
                ⚡ 100+ LeetCode Solved
              </span>
            </div>

            {/* CTA Buttons & Social Icons */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                onClick={onOpenResume}
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#3b2a20] hover:bg-[#4a2c20] text-white font-semibold text-sm shadow-lg shadow-[#3b2a20]/15 hover:scale-[1.02] active:scale-95 transition-all duration-200"
              >
                <FiFileText className="w-4 h-4 text-[#e8decb]" />
                <span>View Resume</span>
              </button>

              <a
                href="#contact"
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white text-[#3b2a20] border border-[#e3d8ca] font-semibold text-sm hover:bg-[#f4eee5] hover:scale-[1.02] active:scale-95 transition-all duration-200 shadow-sm"
              >
                <FiMail className="w-4 h-4 text-[#a45a47]" />
                <span>Contact Me</span>
                <FiArrowRight className="w-4 h-4" />
              </a>

              {/* Social Icons */}
              <div className="flex items-center gap-2 pl-2">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-white text-[#3b2a20] hover:bg-[#3b2a20] hover:text-white border border-[#e3d8ca] transition-all hover:scale-110 shadow-sm"
                  title="GitHub Profile"
                >
                  <FiGithub className="w-5 h-5" />
                </a>

                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-white text-[#3b2a20] hover:bg-[#3b2a20] hover:text-white border border-[#e3d8ca] transition-all hover:scale-110 shadow-sm"
                  title="LinkedIn Profile"
                >
                  <FiLinkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Profile Photo Card */}
          <motion.div
            className="lg:col-span-5 flex justify-center relative"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative group">
              {/* Soft warm aura */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-[#e8decb] via-[#4a2c20]/20 to-[#e3d8ca] rounded-3xl blur-lg opacity-70 group-hover:opacity-100 transition duration-500 animate-pulse-slow" />

              {/* Photo Container */}
              <div className="relative rounded-3xl bg-white border border-[#e3d8ca] p-2.5 overflow-hidden shadow-xl">
                <img
                  src={personalInfo.profileImage}
                  alt={personalInfo.name}
                  className="w-72 h-80 sm:w-80 sm:h-96 object-cover object-center rounded-2xl group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Bottom Overlay Gradient with Name */}
                <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#3b2a20] via-[#3b2a20]/80 to-transparent flex items-end p-6 z-10">
                  <div>
                    <h3 className="text-white font-extrabold text-2xl font-mono tracking-tight">{personalInfo.name}</h3>
                    <p className="text-xs text-[#e8decb] font-semibold mt-1">Full-Stack &amp; AI Developer</p>
                  </div>
                </div>
              </div>

              {/* Floating Badge 1: Core Stack (Top-Left) */}
              <motion.div
                className="absolute -top-6 -left-4 sm:-left-6 glass-card p-3 rounded-2xl flex items-center gap-3 shadow-lg border border-[#e3d8ca] z-20 bg-white/95 backdrop-blur-md"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <div className="w-10 h-10 rounded-xl bg-[#e8decb] text-[#3b2a20] flex items-center justify-center shrink-0">
                  <FiCode className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] text-[#6e5a4d] font-semibold uppercase tracking-wider">Core Stack</div>
                  <div className="text-xs font-bold text-[#3b2a20]">MERN • Python • Java</div>
                </div>
              </motion.div>

              {/* Floating Badge 2: GPA (Top-Right) */}
              <motion.div
                className="absolute -top-6 -right-4 sm:-right-6 glass-card p-3 rounded-2xl flex items-center gap-3 shadow-lg border border-[#e3d8ca] z-20 bg-white/95 backdrop-blur-md"
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              >
                <div className="w-10 h-10 rounded-xl bg-[#e8decb] text-[#3b2a20] flex items-center justify-center shrink-0">
                  <FiAward className="w-5 h-5 text-[#a45a47]" />
                </div>
                <div>
                  <div className="text-[10px] text-[#6e5a4d] font-semibold uppercase tracking-wider">Academic Record</div>
                  <div className="text-xs font-bold text-[#3b2a20]">8.91 / 10 GPA</div>
                </div>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
