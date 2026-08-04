import React from 'react';
import { motion } from 'framer-motion';
import { certificationsData } from '../data/portfolioData';
import { FaAws } from 'react-icons/fa';
import { SiGooglecloud, SiPython } from 'react-icons/si';
import { FiAward, FiExternalLink, FiCpu, FiCode, FiCheckCircle } from 'react-icons/fi';

const iconMap = {
  FaAws: <FaAws className="w-6 h-6 text-amber-400" />,
  SiGooglecloud: <SiGooglecloud className="w-6 h-6 text-blue-400" />,
  Code2: <FiCode className="w-6 h-6 text-emerald-400" />,
  BrainCircuit: <FiCpu className="w-6 h-6 text-pink-400" />,
  SiPython: <SiPython className="w-6 h-6 text-yellow-400" />
};

export default function Certifications() {
  return (
    <section id="certifications" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-mono font-bold tracking-widest text-indigo-600 dark:text-cyan-400 uppercase">
            // Verified Credentials
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-2">
            Certifications & <span className="text-gradient">Accreditations</span>
          </h3>
          <div className="w-16 h-1 bg-gradient-to-r from-indigo-500 to-cyan-400 mx-auto mt-4 rounded-full" />
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificationsData.map((cert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card-hover p-6 rounded-3xl flex flex-col justify-between border border-slate-200/80 dark:border-slate-800/80 relative overflow-hidden group"
            >
              {/* Top Accent Light Beam */}
              <div className={`absolute top-0 inset-x-0 h-1 bg-gradient-to-r ${cert.badgeColor}`} />

              <div>
                {/* Header Icon & Issuer */}
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800 shadow-md">
                    {iconMap[cert.icon] || <FiAward className="w-6 h-6 text-indigo-400" />}
                  </div>
                  <span className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-xs font-mono font-bold">
                    {cert.date}
                  </span>
                </div>

                <h4 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-cyan-400 transition-colors">
                  {cert.title}
                </h4>
                
                <p className="text-xs font-semibold text-indigo-600 dark:text-cyan-400 mt-1 mb-3">
                  Issued by {cert.issuer}
                </p>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {cert.description}
                </p>
              </div>

              {/* Bottom Footer */}
              <div className="pt-4 mt-6 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <span className="flex items-center gap-1 text-[11px] font-mono text-emerald-500 font-bold">
                  <FiCheckCircle className="w-3.5 h-3.5" /> Verified Credential
                </span>

                {cert.credentialUrl !== '#' && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-cyan-400 transition-colors"
                    title="Verify Badge"
                  >
                    <FiExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
