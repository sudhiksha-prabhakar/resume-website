import React from 'react';
import { motion } from 'framer-motion';
import { currentlyLearning } from '../data/portfolioData';
import { SiNextdotjs, SiDocker, SiGraphql } from 'react-icons/si';
import { FiCpu, FiServer, FiBookOpen } from 'react-icons/fi';

const iconMap = {
  SiNextdotjs: <SiNextdotjs className="w-5 h-5 text-white" />,
  SiDocker: <SiDocker className="w-5 h-5 text-sky-400" />,
  BrainCircuit: <FiCpu className="w-5 h-5 text-purple-400" />,
  Server: <FiServer className="w-5 h-5 text-emerald-400" />,
  SiGraphql: <SiGraphql className="w-5 h-5 text-pink-500" />
};

export default function CurrentlyLearning() {
  return (
    <section className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="glass-card p-8 sm:p-10 rounded-3xl border border-[#e8dfd1] dark:border-[#3d3129] relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-amber-600 dark:text-amber-400 uppercase tracking-widest">
                <FiBookOpen className="w-4 h-4 animate-bounce" />
                Continuous Growth
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-stone-900 dark:text-white mt-1">
                Currently <span className="text-gradient">Learning & Exploring</span>
              </h3>
            </div>
            <p className="text-xs text-stone-500 dark:text-stone-400 max-w-md">
              Staying ahead of industry trends by expanding expertise into next-generation cloud architectures and advanced AI paradigms.
            </p>
          </div>

          {/* Badges Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {currentlyLearning.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="p-4 rounded-2xl bg-[#f4ede2]/80 dark:bg-[#221c18]/80 border border-[#e8dfd1] dark:border-[#3d3129] hover:border-amber-500/50 transition-all hover:scale-105 group"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 rounded-xl bg-[#181412] border border-[#3d3129]">
                    {iconMap[item.icon] || <FiCpu className="w-5 h-5 text-amber-400" />}
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-900 dark:text-white text-xs">
                      {item.name}
                    </h4>
                    <span className="text-[10px] font-mono text-amber-600 dark:text-amber-400">
                      {item.category}
                    </span>
                  </div>
                </div>

                <div className="w-full bg-[#e8dfd1] dark:bg-[#2d241e] h-1.5 rounded-full overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-amber-600 via-amber-500 to-orange-500 h-full rounded-full"
                    style={{ width: `${item.progress}%` }}
                  />
                </div>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
