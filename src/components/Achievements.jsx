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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-mono font-bold tracking-widest text-[#6e5a4d] uppercase">
            // Milestones & Leadership
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-[#3b2a20] mt-2">
            Key <span className="text-gradient">Achievements</span>
          </h3>
          <div className="w-16 h-1 bg-[#3b2a20] mx-auto mt-4 rounded-full" />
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
              className="glass-card-hover p-6 sm:p-8 rounded-3xl border border-[#e3d8ca] flex items-start gap-5 group"
            >
              <div className="p-4 rounded-2xl bg-[#e8decb] text-[#3b2a20] shrink-0 group-hover:scale-110 transition-transform shadow-sm">
                <FaTrophy className="w-6 h-6" />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-3 py-0.5 rounded-full bg-white text-[#3b2a20] border border-[#e3d8ca] text-[11px] font-mono font-bold">
                    {item.category}
                  </span>
                  <span className="text-xs font-mono text-[#6e5a4d]">
                    {item.date}
                  </span>
                </div>

                <h4 className="text-lg font-bold text-[#3b2a20] group-hover:text-[#a45a47] transition-colors">
                  {item.title}
                </h4>

                <p className="text-xs sm:text-sm text-[#6e5a4d] leading-relaxed">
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
