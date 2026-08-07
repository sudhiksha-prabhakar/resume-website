import React from 'react';
import { motion } from 'framer-motion';
import { experienceData } from '../data/portfolioData';
import { FiBriefcase, FiCalendar, FiMapPin, FiCheckCircle } from 'react-icons/fi';

export default function Experience() {
  return (
    <section id="experience" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-mono font-bold tracking-widest text-amber-700 dark:text-amber-400 uppercase">
            // Career Track
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-stone-900 dark:text-white mt-2">
            Work & Leadership <span className="text-gradient">Experience</span>
          </h3>
          <div className="w-16 h-1 bg-gradient-to-r from-amber-600 via-amber-500 to-orange-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical central guide line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-amber-600 via-amber-500 to-orange-500 -translate-x-1/2 opacity-30" />

          <div className="space-y-12">
            {experienceData.map((exp, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.2 }}
                  className={`relative flex flex-col md:flex-row items-start ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline node icon */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 top-0 z-10 w-9 h-9 rounded-full bg-[#181412] border-2 border-amber-500 flex items-center justify-center text-amber-400 shadow-lg shadow-amber-500/20">
                    <FiBriefcase className="w-4 h-4" />
                  </div>

                  {/* Content Card */}
                  <div className="ml-12 md:ml-0 md:w-1/2 md:px-8 w-full">
                    <div className="glass-card-hover p-6 rounded-2xl border border-[#e8dfd1] dark:border-[#3d3129]">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <span className="px-3 py-1 rounded-full bg-amber-100/60 dark:bg-amber-950/80 text-amber-700 dark:text-amber-400 text-xs font-mono font-bold flex items-center gap-1">
                          <FiCalendar className="w-3 h-3" />
                          {exp.period}
                        </span>
                        <span className="text-xs font-mono text-stone-500 dark:text-stone-400 flex items-center gap-1">
                          <FiMapPin className="w-3 h-3 text-amber-500" />
                          {exp.location}
                        </span>
                      </div>

                      <h4 className="text-xl font-bold text-stone-900 dark:text-white">
                        {exp.role}
                      </h4>
                      <h5 className="text-sm font-semibold text-amber-700 dark:text-amber-400 mb-3">
                        {exp.company}
                      </h5>

                      <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 mb-4 leading-relaxed">
                        {exp.description}
                      </p>

                      {/* Bullet Highlights */}
                      <ul className="space-y-2 mb-4">
                        {exp.highlights.map((item, hIdx) => (
                          <li key={hIdx} className="flex items-start gap-2 text-xs text-stone-700 dark:text-stone-300">
                            <FiCheckCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Skills Tags */}
                      <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[#e8dfd1] dark:border-[#3d3129]">
                        {exp.skillsUsed.map((sk, sIdx) => (
                          <span
                            key={sIdx}
                            className="px-2.5 py-0.5 rounded-md bg-[#f4ede2] dark:bg-[#221c18] text-[11px] font-mono text-stone-600 dark:text-stone-400 border border-[#e8dfd1] dark:border-[#3d3129]"
                          >
                            #{sk}
                          </span>
                        ))}
                      </div>

                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
