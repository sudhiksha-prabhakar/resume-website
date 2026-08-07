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
          <h2 className="text-xs font-mono font-bold tracking-widest text-[#6e5a4d] uppercase">
            // Career & Leadership
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-[#3b2a20] mt-2">
            Work <span className="text-gradient">Experience</span>
          </h3>
          <div className="w-16 h-1 bg-[#3b2a20] mx-auto mt-4 rounded-full" />
        </div>

        {/* Vertical Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Guide Line */}
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 bg-[#e3d8ca] -translate-x-1/2 hidden sm:block" />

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
                  className={`relative flex flex-col sm:flex-row items-center ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline Center Icon Node */}
                  <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 z-10 w-10 h-10 rounded-full bg-[#3b2a20] text-white flex items-center justify-center shadow-md border-2 border-white hidden sm:flex">
                    <FiBriefcase className="w-4 h-4" />
                  </div>

                  {/* Card Container */}
                  <div className="w-full sm:w-[calc(50%-2.5rem)]">
                    <div className="glass-card-hover p-6 sm:p-8 rounded-3xl border border-[#e3d8ca] relative group">
                      
                      {/* Header info */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="px-3 py-1 rounded-full bg-[#e8decb] text-[#3b2a20] text-xs font-mono font-bold flex items-center gap-1.5">
                          <FiCalendar className="w-3.5 h-3.5" />
                          {exp.period}
                        </span>

                        <span className="px-3 py-1 rounded-full bg-white text-[#4a2c20] border border-[#e3d8ca] text-xs font-mono font-bold flex items-center gap-1">
                          <FiMapPin className="w-3 h-3" />
                          {exp.location}
                        </span>
                      </div>

                      {/* Role & Company */}
                      <h4 className="text-xl font-extrabold text-[#3b2a20] group-hover:text-[#a45a47] transition-colors">
                        {exp.role}
                      </h4>
                      <p className="text-sm font-semibold text-[#4a2c20] mb-4">
                        @ {exp.company}
                      </p>

                      {/* Highlights Bullet List */}
                      <ul className="space-y-2.5 mb-6 text-xs sm:text-sm text-[#6e5a4d]">
                        {exp.highlights.map((item, hIdx) => (
                          <li key={hIdx} className="flex items-start gap-2.5 leading-relaxed">
                            <FiCheckCircle className="w-4 h-4 text-[#a45a47] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Tech Pills */}
                      <div className="flex flex-wrap gap-1.5 pt-4 border-t border-[#e3d8ca]">
                        {(exp.skillsUsed || []).map((s, sIdx) => (
                          <span
                            key={sIdx}
                            className="px-2.5 py-1 rounded-lg bg-[#f4eee5] text-[#3b2a20] text-[11px] font-mono font-semibold"
                          >
                            #{s}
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
