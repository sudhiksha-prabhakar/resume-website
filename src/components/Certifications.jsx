import React from 'react';
import { motion } from 'framer-motion';
import { certificationsData } from '../data/portfolioData';
import { FaAws, FaJava } from 'react-icons/fa';
import { SiGooglecloud, SiPython, SiMysql } from 'react-icons/si';
import { FiAward, FiCpu, FiCode, FiCheckCircle, FiLayers } from 'react-icons/fi';

const iconMap = {
  FaAws: <FaAws className="w-6 h-6 text-[#3b2a20]" />,
  SiGooglecloud: <SiGooglecloud className="w-6 h-6 text-[#3b2a20]" />,
  Code2: <FiCode className="w-6 h-6 text-[#3b2a20]" />,
  FaJava: <FaJava className="w-6 h-6 text-[#3b2a20]" />,
  SiMysql: <SiMysql className="w-6 h-6 text-[#3b2a20]" />,
  SiPython: <SiPython className="w-6 h-6 text-[#3b2a20]" />,
  FiLayers: <FiLayers className="w-6 h-6 text-[#3b2a20]" />,
  BrainCircuit: <FiCpu className="w-6 h-6 text-[#a45a47]" />
};

export default function Certifications() {
  return (
    <section id="certifications" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-mono font-bold tracking-widest text-[#6e5a4d] uppercase">
            // Credentials & Accreditations
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-[#3b2a20] mt-2">
            Industry <span className="text-gradient">Certifications</span>
          </h3>
          <p className="text-xs sm:text-sm text-[#6e5a4d] mt-3">
            {certificationsData.length} Verified Technical Certifications across Cloud, Full Stack, AI &amp; Software Engineering
          </p>
          <div className="w-16 h-1 bg-[#3b2a20] mx-auto mt-4 rounded-full" />
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificationsData.map((cert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="glass-card-hover p-6 rounded-3xl border border-[#e3d8ca] relative group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="w-12 h-12 rounded-2xl bg-[#e8decb] text-[#3b2a20] flex items-center justify-center text-xl shadow-sm">
                    {iconMap[cert.icon] || <FiAward className="w-6 h-6" />}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white text-[#4a2c20] border border-[#e3d8ca] text-[10px] font-mono font-bold">
                    {cert.issuer}
                  </span>
                </div>

                <h4 className="text-lg font-bold text-[#3b2a20] group-hover:text-[#a45a47] transition-colors mb-1">
                  {cert.title}
                </h4>

                <p className="text-xs font-semibold text-[#a45a47] mb-3 font-mono">
                  {cert.issuer}
                </p>

                <div className="p-3 rounded-2xl bg-[#f4eee5] border border-[#e3d8ca] mb-6">
                  <div className="text-[10px] font-mono font-bold text-[#6e5a4d] uppercase mb-1">
                    Skills Covered:
                  </div>
                  <div className="text-xs text-[#3b2a20] font-medium leading-relaxed">
                    {cert.skillsCovered || cert.description}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#e3d8ca] flex items-center justify-between text-xs font-mono">
                <span className="flex items-center gap-1.5 text-[#3b2a20]">
                  <FiCheckCircle className="text-[#a45a47]" />
                  <span>Certified Credential</span>
                </span>
                <span className="text-[10px] text-[#6e5a4d]">
                  {cert.date}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
