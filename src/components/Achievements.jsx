import React from 'react';
import { motion } from 'framer-motion';
import { achievements } from '../data/portfolioData';
import { FiBookOpen, FiAward, FiUsers, FiStar } from 'react-icons/fi';
import { FaTrophy } from 'react-icons/fa';

const iconMap = {
  BookOpen: <FiBookOpen className="w-6 h-6 text-cyan-400" />,
  Award: <FiAward className="w-6 h-6 text-amber-400" />,
  Users: <FiUsers className="w-6 h-6 text-purple-400" />,
  Trophy: <FaTrophy className="w-6 h-6 text-emerald-400" />
};

export default function Achievements() {
  return (
    <section id="achievements" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-mono font-bold tracking-widest text-amber-700 dark:text-amber-400 uppercase">
            // Milestones & Leadership
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-stone-900 dark:text-white mt-2">
            Key <span className="text-gradient">Achievements</span>
          </h3>
          <div className="w-16 h-1 bg-gradient-to-r from-amber-600 via-amber-500 to-orange-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Achievements Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {achievements.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card-hover p-6 sm:p-8 rounded-3xl border border-[#e8dfd1] dark:border-[#3d3129] flex items-start gap-5 group"
            >
              <div className="p-4 rounded-2xl bg-[#181412] border border-[#3d3129] shrink-0 group-hover:scale-110 transition-transform">
                {iconMap[item.icon] || <FiStar className="w-6 h-6 text-amber-400" />}
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-3 py-0.5 rounded-full bg-amber-100/60 dark:bg-amber-950/80 text-amber-700 dark:text-amber-400 text-[11px] font-mono font-bold">
                    {item.category}
                  </span>
                  <span className="text-xs font-mono text-stone-500 dark:text-stone-400">
                    {item.date}
                  </span>
                </div>

                <h4 className="text-lg font-bold text-stone-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                  {item.title}
                </h4>

                <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
