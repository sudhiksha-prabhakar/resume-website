import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { skillCategories } from '../data/portfolioData';
import { 
  SiPython, 
  SiJavascript, 
  SiCplusplus, 
  SiReact, 
  SiNodedotjs, 
  SiHtml5, 
  SiTailwindcss, 
  SiStreamlit, 
  SiGoogle, 
  SiOpencv, 
  SiPandas, 
  SiMysql, 
  SiMongodb, 
  SiGooglecloud, 
  SiLeetcode,
  SiPhp
} from 'react-icons/si';
import { FaJava, FaAws, FaGithub } from 'react-icons/fa';
import { FiCode, FiLayout, FiCpu, FiDatabase, FiLayers } from 'react-icons/fi';

const iconMap = {
  SiPython: <SiPython className="w-5 h-5 text-yellow-500" />,
  FaJava: <FaJava className="w-5 h-5 text-red-500" />,
  SiCplusplus: <SiCplusplus className="w-5 h-5 text-blue-500" />,
  SiJavascript: <SiJavascript className="w-5 h-5 text-yellow-400" />,
  SiMysql: <SiMysql className="w-5 h-5 text-cyan-600" />,
  SiPhp: <SiPhp className="w-5 h-5 text-purple-500" />,
  SiReact: <SiReact className="w-5 h-5 text-cyan-400" />,
  SiNodedotjs: <SiNodedotjs className="w-5 h-5 text-emerald-500" />,
  SiHtml5: <SiHtml5 className="w-5 h-5 text-orange-500" />,
  SiTailwindcss: <SiTailwindcss className="w-5 h-5 text-sky-400" />,
  SiStreamlit: <SiStreamlit className="w-5 h-5 text-red-400" />,
  SiGoogle: <SiGoogle className="w-5 h-5 text-blue-400" />,
  BrainCircuit: <FiCpu className="w-5 h-5 text-purple-400" />,
  SiOpencv: <SiOpencv className="w-5 h-5 text-emerald-400" />,
  SiPandas: <SiPandas className="w-5 h-5 text-indigo-400" />,
  SiMongodb: <SiMongodb className="w-5 h-5 text-emerald-500" />,
  FaAws: <FaAws className="w-5 h-5 text-amber-500" />,
  SiGooglecloud: <SiGooglecloud className="w-5 h-5 text-blue-500" />,
  FaGithub: <FaGithub className="w-5 h-5 text-slate-200" />
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState(0);

  const categories = skillCategories.map((cat, idx) => ({ id: idx, label: cat.name }));
  const filteredSkills = skillCategories[activeCategory].skills;

  return (
    <section id="skills" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-xs font-mono font-bold tracking-widest text-[#6e5a4d] uppercase">
            // Tech Stack & Tooling
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-[#3b2a20] mt-2">
            Technical <span className="text-gradient">Proficiency</span>
          </h3>
          <div className="w-16 h-1 bg-[#3b2a20] mx-auto mt-4 rounded-full" />
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-2.5 rounded-full text-xs font-mono font-bold transition-all duration-300 ${
                  isActive
                    ? 'bg-[#3b2a20] text-white shadow-md shadow-[#3b2a20]/15 scale-105'
                    : 'bg-white text-[#3b2a20] border border-[#e3d8ca] hover:bg-[#f4eee5]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="bg-white p-6 rounded-2xl border border-[#e3d8ca] relative group overflow-hidden"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-xl bg-[#e8decb] text-[#3b2a20] flex items-center justify-center text-xl shadow-sm">
                      {iconMap[skill.icon] || <FiCode className="w-5 h-5" />}
                    </span>
                    <div>
                      <h4 className="font-bold text-[#3b2a20] text-sm group-hover:text-[#a45a47] transition-colors">
                        {skill.name}
                      </h4>
                      <span className="text-[10px] text-[#6e5a4d] font-mono">
                        {skill.category.toUpperCase()}
                      </span>
                    </div>
                  </div>

                  <span className="font-mono text-xs font-bold text-[#4a2c20]">
                    {skill.level}%
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="w-full h-2 bg-[#e3d8ca] rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-[#3b2a20] via-[#4a2c20] to-[#a45a47] rounded-full"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                  />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Circular Indicators Bottom Quick Grid */}
        <div className="mt-16 pt-12 border-t border-[#e8dfd1]">
          <h4 className="text-center font-mono text-xs font-bold text-stone-500 uppercase tracking-widest mb-8">
            // Core Domains & Subject Expertise
          </h4>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 text-center">
            {['DSA', 'OOP', 'DBMS', 'Web Development', 'AI / GenAI', 'Cloud Computing'].map((domain, i) => (
              <div
                key={i}
                className="glass-card p-4 rounded-xl hover:border-amber-500/50 transition-all hover:scale-105"
              >
                <div className="w-10 h-10 mx-auto mb-2 rounded-full bg-gradient-to-tr from-amber-600 to-orange-500 p-0.5 flex items-center justify-center">
                  <div className="w-full h-full bg-[#181412] rounded-full flex items-center justify-center font-mono text-xs text-amber-400 font-bold">
                    0{i + 1}
                  </div>
                </div>
                <div className="text-xs font-bold text-stone-800 dark:text-stone-200">{domain}</div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
