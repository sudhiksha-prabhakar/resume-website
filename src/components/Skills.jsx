import React, { useState } from 'react';
import { motion } from 'framer-motion';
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

  return (
    <section id="skills" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-mono font-bold tracking-widest text-amber-700 dark:text-amber-400 uppercase">
            // Technical Stack
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-stone-900 dark:text-white mt-2">
            Skills & <span className="text-gradient">Proficiencies</span>
          </h3>
          <div className="w-16 h-1 bg-gradient-to-r from-amber-600 via-amber-500 to-orange-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {skillCategories.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => setActiveCategory(idx)}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold font-mono transition-all duration-300 flex items-center gap-2 ${
                activeCategory === idx
                  ? 'bg-gradient-to-r from-amber-600 via-amber-500 to-orange-600 text-white shadow-lg shadow-amber-500/25 scale-105'
                  : 'bg-white dark:bg-[#221c18] text-stone-700 dark:text-stone-300 border border-[#e8dfd1] dark:border-[#3d3129] hover:bg-amber-50 dark:hover:bg-[#2d241e]'
              }`}
            >
              <FiLayers className="w-4 h-4" />
              <span>{cat.name}</span>
            </button>
          ))}
        </div>

        {/* Skill Bars Grid */}
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto"
        >
          {skillCategories[activeCategory].skills.map((skill, idx) => (
            <div
              key={idx}
              className="glass-card p-5 rounded-2xl border border-[#e8dfd1] dark:border-[#3d3129] hover:border-amber-500/40 dark:hover:border-amber-500/40 transition-all duration-300 group"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-[#f4ede2] dark:bg-[#221c18] border border-[#e8dfd1] dark:border-[#3d3129] group-hover:scale-110 transition-transform">
                    {iconMap[skill.icon] || <FiCode className="w-5 h-5 text-amber-500" />}
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-900 dark:text-white text-sm">
                      {skill.name}
                    </h4>
                    <span className="text-[10px] font-mono text-stone-500 dark:text-stone-400 uppercase tracking-wider">
                      {skill.category}
                    </span>
                  </div>
                </div>

                <span className="font-mono text-xs font-extrabold text-amber-600 dark:text-amber-400">
                  {skill.level}%
                </span>
              </div>

              {/* Animated Progress Bar */}
              <div className="w-full h-2.5 bg-[#e8dfd1] dark:bg-[#2d241e] rounded-full overflow-hidden p-0.5">
                <motion.div
                  className="h-full bg-gradient-to-r from-amber-600 via-amber-500 to-orange-500 rounded-full"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, ease: 'easeOut', delay: idx * 0.1 }}
                />
              </div>
            </div>
          ))}
        </motion.div>

        {/* Circular Indicators Bottom Quick Grid */}
        <div className="mt-16 pt-12 border-t border-[#e8dfd1] dark:border-[#3d3129]">
          <h4 className="text-center font-mono text-xs font-bold text-stone-500 dark:text-stone-400 uppercase tracking-widest mb-8">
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
