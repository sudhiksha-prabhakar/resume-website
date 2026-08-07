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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-mono font-bold tracking-widest text-[#6e5a4d] uppercase">
            // Problem Solving & DSA
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-[#3b2a20] mt-2">
            Competitive <span className="text-gradient">Coding Profiles</span>
          </h3>
          <div className="w-16 h-1 bg-[#3b2a20] mx-auto mt-4 rounded-full" />
        </div>

        {/* Competitive Profiles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {codingProfiles.map((profile, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card-hover p-6 rounded-3xl border border-[#e3d8ca] relative group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span className="w-12 h-12 rounded-2xl bg-[#3b2a20] text-white flex items-center justify-center text-xl shadow-sm">
                      {iconMap[profile.icon] || profile.name.charAt(0)}
                    </span>
                    <div>
                      <h4 className="text-lg font-bold text-[#3b2a20] group-hover:text-[#a45a47] transition-colors">
                        {profile.name}
                      </h4>
                      <p className="text-xs text-[#6e5a4d] font-mono">
                        {profile.username}
                      </p>
                    </div>
                  </div>

                  <span className="px-3 py-1 rounded-full bg-white text-[#3b2a20] border border-[#e3d8ca] text-[10px] font-mono font-bold">
                    {profile.badge}
                  </span>
                </div>

                <div className="p-4 rounded-2xl bg-[#f4eee5] border border-[#e3d8ca] mb-6">
                  <div className="text-lg font-extrabold font-mono text-[#3b2a20]">
                    {profile.stats}
                  </div>
                </div>
              </div>

              <a
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-xl bg-[#3b2a20] hover:bg-[#4a2c20] text-white font-semibold text-xs flex items-center justify-center gap-2 transition-all shadow-md"
              >
                <span>Visit {profile.name} Profile</span>
                <FiExternalLink className="w-3.5 h-3.5" />
              </a>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
