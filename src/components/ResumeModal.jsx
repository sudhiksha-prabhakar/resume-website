import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { personalInfo, education, experienceData, certificationsData } from '../data/portfolioData';
import { FiX, FiDownload, FiCheck, FiMail, FiPhone, FiGlobe, FiBriefcase, FiAward, FiBookOpen } from 'react-icons/fi';

export default function ResumeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-4xl max-h-[90vh] bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-y-auto z-10 text-slate-100 p-6 sm:p-10"
        >
          {/* Header Controls */}
          <div className="flex items-center justify-between pb-6 border-b border-slate-800 mb-6">
            <div>
              <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                Sudhiksha Prabhakar's Resume
              </h2>
              <p className="text-xs text-cyan-400 font-mono mt-0.5">Updated {personalInfo.lastUpdated}</p>
            </div>

            <div className="flex items-center gap-3">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 text-white font-semibold text-xs shadow-lg"
              >
                <FiDownload className="w-4 h-4" />
                <span>GitHub Repos</span>
              </a>

              <button
                onClick={onClose}
                className="p-2 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white"
              >
                <FiX className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Resume Body Layout */}
          <div className="space-y-8 text-xs sm:text-sm">
            
            {/* Header info */}
            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-3 text-slate-300">
              <div><strong className="text-white">Email:</strong> {personalInfo.email}</div>
              <div><strong className="text-white">Phone:</strong> {personalInfo.phone}</div>
              <div><strong className="text-white">Location:</strong> {personalInfo.location}</div>
              <div><strong className="text-white">Degree:</strong> B.E. CSE (GPA: 8.91)</div>
            </div>

            {/* Summary */}
            <div>
              <h3 className="text-base font-bold text-white mb-2 flex items-center gap-2 border-b border-slate-800 pb-1">
                <FiBookOpen className="text-indigo-400" /> Executive Summary
              </h3>
              <p className="text-slate-300 leading-relaxed">
                {personalInfo.bio}
              </p>
            </div>

            {/* Technical Skills */}
            <div>
              <h3 className="text-base font-bold text-white mb-3 border-b border-slate-800 pb-1">
                Technical Skills
              </h3>
              <div className="space-y-2 text-slate-300">
                <div><strong className="text-cyan-400">Languages:</strong> Python, Java, C, C++, JavaScript, SQL</div>
                <div><strong className="text-cyan-400">Web Frameworks:</strong> React.js, Node.js, Express.js, HTML5, CSS3, Tailwind CSS, Streamlit</div>
                <div><strong className="text-cyan-400">Databases & Cloud:</strong> MySQL, MongoDB, AWS, Google Cloud Platform (GCP)</div>
                <div><strong className="text-cyan-400">AI / ML Tools:</strong> Gemini API, LangChain, Hugging Face, OpenCV, YOLO, Pandas, NumPy</div>
              </div>
            </div>

            {/* Education */}
            <div>
              <h3 className="text-base font-bold text-white mb-3 border-b border-slate-800 pb-1">
                Education
              </h3>
              <div className="space-y-3">
                {education.map((edu, i) => (
                  <div key={i} className="flex justify-between items-start">
                    <div>
                      <div className="font-bold text-white">{edu.degree}</div>
                      <div className="text-slate-400 text-xs">{edu.institution}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-cyan-400 font-bold">{edu.score}</div>
                      <div className="text-slate-400 text-xs font-mono">{edu.period}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Experience */}
            <div>
              <h3 className="text-base font-bold text-white mb-3 border-b border-slate-800 pb-1">
                Experience
              </h3>
              <div className="space-y-4">
                {experienceData.map((exp, i) => (
                  <div key={i}>
                    <div className="flex justify-between items-start">
                      <h4 className="font-bold text-white">{exp.role} <span className="text-indigo-400">@ {exp.company}</span></h4>
                      <span className="text-xs font-mono text-cyan-400">{exp.period}</span>
                    </div>
                    <ul className="mt-2 space-y-1">
                      {exp.highlights.map((h, hI) => (
                        <li key={hI} className="text-slate-300 text-xs flex items-start gap-2">
                          <FiCheck className="text-emerald-400 shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
