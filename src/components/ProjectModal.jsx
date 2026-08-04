import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiX, 
  FiGithub, 
  FiExternalLink, 
  FiCheckCircle, 
  FiCalendar, 
  FiCpu, 
  FiLayers, 
  FiChevronLeft, 
  FiChevronRight,
  FiZap
} from 'react-icons/fi';

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  // Image gallery carousel state
  const images = [
    project.image,
    "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1200&auto=format&fit=crop"
  ];
  const [currentImgIdx, setCurrentImgIdx] = useState(0);

  const nextImage = () => setCurrentImgIdx((prev) => (prev + 1) % images.length);
  const prevImage = () => setCurrentImgIdx((prev) => (prev - 1 + images.length) % images.length);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-4xl max-h-[90vh] bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-y-auto z-10 text-slate-100 p-6 sm:p-8"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 p-2 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors z-20"
          >
            <FiX className="w-5 h-5" />
          </button>

          {/* Header */}
          <div className="mb-6">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-3 py-1 rounded-full bg-indigo-500/20 text-cyan-400 text-xs font-mono font-bold">
                {project.category} Project
              </span>
              <span className="px-3 py-1 rounded-full bg-slate-800 text-slate-400 text-xs font-mono flex items-center gap-1">
                <FiCalendar className="w-3 h-3 text-cyan-400" />
                {project.timeline}
              </span>
            </div>
            
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              {project.title}
            </h2>
            <p className="text-sm font-medium text-cyan-400 mt-1">
              {project.subtitle}
            </p>
          </div>

          {/* Carousel Image Gallery */}
          <div className="relative w-full h-64 sm:h-80 rounded-2xl overflow-hidden bg-slate-950 mb-8 border border-slate-800 group">
            <img
              src={images[currentImgIdx]}
              alt={project.title}
              className="w-full h-full object-cover"
            />
            
            {/* Gallery controls */}
            <button
              onClick={prevImage}
              className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-slate-950/70 text-white hover:bg-indigo-600 transition-colors"
            >
              <FiChevronLeft className="w-5 h-5" />
            </button>

            <button
              onClick={nextImage}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-slate-950/70 text-white hover:bg-indigo-600 transition-colors"
            >
              <FiChevronRight className="w-5 h-5" />
            </button>

            {/* Pagination dots */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-slate-950/60 px-3 py-1 rounded-full backdrop-blur-sm">
              {images.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentImgIdx(i)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    currentImgIdx === i ? 'w-5 bg-cyan-400' : 'bg-slate-500'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Modal Grid Body */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            
            {/* Left Col: Overview & Features */}
            <div className="md:col-span-7 space-y-6">
              <div>
                <h3 className="text-base font-bold text-white mb-2 flex items-center gap-2">
                  <FiCpu className="text-indigo-400" /> Project Overview
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {project.fullDescription}
                </p>
              </div>

              <div>
                <h3 className="text-base font-bold text-white mb-3 flex items-center gap-2">
                  <FiCheckCircle className="text-emerald-400" /> Key Features & Capabilities
                </h3>
                <ul className="space-y-2">
                  {project.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2 text-xs text-slate-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0 mt-1.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Architecture Diagram Placeholder */}
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
                <h4 className="text-xs font-mono font-bold text-slate-400 uppercase mb-2 flex items-center gap-2">
                  <FiLayers className="text-amber-400" /> Architecture & Data Flow
                </h4>
                <p className="text-xs text-slate-400 font-mono leading-relaxed bg-slate-900/80 p-3 rounded-xl border border-slate-800">
                  {project.architecture}
                </p>
              </div>
            </div>

            {/* Right Col: Tech Stack, Challenges & Links */}
            <div className="md:col-span-5 space-y-6">
              
              {/* Tech Stack */}
              <div>
                <h3 className="text-base font-bold text-white mb-3">Technologies Used</h3>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-3 py-1.5 rounded-xl bg-slate-800 border border-slate-700 text-xs font-mono font-semibold text-cyan-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Challenges & Learnings */}
              <div className="space-y-3 p-4 rounded-2xl bg-slate-950/60 border border-slate-800">
                <div>
                  <h4 className="text-xs font-bold text-indigo-400 mb-1 flex items-center gap-1">
                    <FiZap /> Core Technical Challenge
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {project.challenges}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-800">
                  <h4 className="text-xs font-bold text-emerald-400 mb-1">Key Takeaway</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {project.learnings}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 pt-4 border-t border-slate-800">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs transition-colors"
                >
                  <FiGithub className="w-4 h-4" />
                  <span>View Source Code on GitHub</span>
                </a>

                {project.demo !== '#' && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 text-white font-semibold text-xs hover:opacity-90 transition-opacity shadow-lg shadow-cyan-500/20"
                  >
                    <FiExternalLink className="w-4 h-4" />
                    <span>Launch Live Interactive Demo</span>
                  </a>
                )}
              </div>

            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
