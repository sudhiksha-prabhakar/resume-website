import React from 'react';
import { motion } from 'framer-motion';
import { codingProfiles } from '../data/portfolioData';
import { FaGithub } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';
import { FiExternalLink, FiTrendingUp, FiCheck } from 'react-icons/fi';

const iconMap = {
  FaGithub: <FaGithub className="w-8 h-8 text-white" />,
  SiLeetcode: <SiLeetcode className="w-8 h-8 text-amber-500" />
};

export default function CodingProfiles() {
  return (
    <section id="profiles" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-mono font-bold tracking-widest text-amber-700 dark:text-amber-400 uppercase">
            // Competitive & Code Activity
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-stone-900 dark:text-white mt-2">
            Coding <span className="text-gradient">Profiles</span>
          </h3>
          <div className="w-16 h-1 bg-gradient-to-r from-amber-600 via-amber-500 to-orange-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Profiles Grid */}
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {codingProfiles.map((prof, idx) => (
            <motion.a
              key={idx}
              href={prof.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card-hover p-6 rounded-3xl flex flex-col justify-between border border-[#e8dfd1] dark:border-[#3d3129] group"
            >
              <div>
                {/* Header Top */}
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3.5 rounded-2xl bg-[#181412] border border-[#3d3129] shadow-md group-hover:scale-110 transition-transform">
                    {iconMap[prof.icon]}
                  </div>
                  <span className="px-3 py-1 rounded-full bg-amber-100/60 dark:bg-amber-950/80 text-amber-700 dark:text-amber-400 text-xs font-mono font-bold">
                    {prof.badge}
                  </span>
                </div>

                <h4 className="text-xl font-bold text-stone-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                  {prof.name}
                </h4>
                <p className="text-xs font-mono text-stone-500 dark:text-stone-400 mt-0.5 mb-3">
                  {prof.username}
                </p>

                <p className="text-xs font-semibold text-amber-700 dark:text-amber-400 flex items-center gap-1.5 mb-4">
                  <FiTrendingUp className="text-amber-500" />
                  {prof.stats}
                </p>

                {/* Highlights List */}
                <div className="space-y-1.5 pt-3 border-t border-[#e8dfd1] dark:border-[#3d3129]">
                  {prof.highlights.map((item, hIdx) => (
                    <div key={hIdx} className="flex items-center gap-1.5 text-[11px] text-stone-600 dark:text-stone-400">
                      <FiCheck className="text-amber-500" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Footer */}
              <div className="pt-4 mt-4 flex items-center justify-between text-xs font-mono font-bold text-stone-700 dark:text-stone-300 group-hover:text-amber-600 dark:group-hover:text-amber-400">
                <span>Visit Profile</span>
                <FiExternalLink className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </div>
            </motion.a>
          ))}
        </div>

      </div>
    </section>
  );
}
