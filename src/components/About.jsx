import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { personalInfo, stats, education } from '../data/portfolioData';
import { FiBookOpen, FiCheckCircle, FiAward, FiCalendar } from 'react-icons/fi';

// Counter component for animated statistics
const CounterItem = ({ target, suffix, label, description }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 2000;
    const increment = Math.ceil(target / (duration / 16));

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <div ref={ref} className="glass-card-hover p-6 rounded-2xl text-center relative overflow-hidden">
      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-indigo-500/10 to-cyan-500/10 rounded-full blur-xl pointer-events-none" />
      <h4 className="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white font-mono tracking-tight">
        <span className="text-gradient">{count}</span>
        <span className="text-cyan-500">{suffix}</span>
      </h4>
      <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 mt-2">{label}</p>
      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{description}</p>
    </div>
  );
};

export default function About() {
  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-mono font-bold tracking-widest text-indigo-600 dark:text-cyan-400 uppercase">
            // Get To Know Me
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-2">
            About <span className="text-gradient">Sudhiksha</span>
          </h3>
          <div className="w-16 h-1 bg-gradient-to-r from-indigo-500 to-cyan-400 mx-auto mt-4 rounded-full" />
        </div>

        {/* Top Grid: Personal Bio & Education Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          
          {/* Bio Side */}
          <motion.div
            className="lg:col-span-6 space-y-6"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="glass-card p-8 rounded-3xl relative overflow-hidden border border-slate-200 dark:border-slate-800">
              <div className="space-y-4">
                <h4 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
                  Passionate Engineer & Problem Solver
                </h4>
                
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
                  {personalInfo.bio}
                </p>

                <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
                  I love building full-stack web platforms that seamlessly bridge user needs with scalable backend architectures and AI intelligence. My expertise spans building microservices, AI analytics apps like <span className="font-semibold text-indigo-500">Green City Simulator</span>, and MERN applications like <span className="font-semibold text-cyan-400">Airbnb Clone</span>.
                </p>

                <div className="pt-4 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
                  <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                    <FiCheckCircle className="text-emerald-500" />
                    <span>Location: Bengaluru, India</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                    <FiCheckCircle className="text-emerald-500" />
                    <span>Degree: B.E. Computer Science</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                    <FiCheckCircle className="text-emerald-500" />
                    <span>Languages: English, Kannada, Hindi</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                    <FiCheckCircle className="text-emerald-500" />
                    <span>Focus: SDE / MERN / AI Engineering</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Education Timeline Cards */}
          <motion.div
            className="lg:col-span-6 space-y-4"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h4 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
              <FiBookOpen className="text-indigo-500" />
              Education Journey
            </h4>

            {education.map((edu, idx) => (
              <div
                key={idx}
                className="glass-card-hover p-6 rounded-2xl relative border-l-4 border-l-indigo-500"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                  <h5 className="font-bold text-slate-900 dark:text-white text-base">
                    {edu.degree}
                  </h5>
                  <span className="px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-cyan-400 text-xs font-mono font-semibold flex items-center gap-1">
                    <FiCalendar className="w-3 h-3" />
                    {edu.period}
                  </span>
                </div>

                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
                  {edu.institution} • <span className="text-amber-500 font-bold">{edu.score}</span>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {edu.details}
                </p>
              </div>
            ))}
          </motion.div>

        </div>

        {/* Animated Statistics Counter Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((st, idx) => (
            <CounterItem
              key={idx}
              target={st.value}
              suffix={st.suffix}
              label={st.label}
              description={st.description}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
