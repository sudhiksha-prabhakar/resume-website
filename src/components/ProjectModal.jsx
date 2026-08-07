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
          className="fixed inset-0 bg-[#3b2a20]/40 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-4xl max-h-[90vh] bg-[#f8f4ee] border border-[#e3d8ca] rounded-3xl shadow-2xl overflow-y-auto z-10 text-[#3b2a20] p-6 sm:p-8"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 p-2 rounded-full bg-white hover:bg-[#f4eee5] text-[#3b2a20] border border-[#e3d8ca] transition-colors z-20"
          >
            <FiX className="w-5 h-5" />
          </button>

          {/* Header */}
          <div className="mb-6">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-3 py-1 rounded-full bg-[#e8decb] text-[#3b2a20] text-xs font-mono font-bold">
                {project.category} Project
              </span>
              <span className="px-3 py-1 rounded-full bg-white text-[#4a2c20] border border-[#e3d8ca] text-xs font-mono flex items-center gap-1">
                <FiCalendar className="w-3 h-3 text-[#a45a47]" />
                {project.timeline || '2024'}
              </span>
            </div>
            
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#3b2a20]">
              {project.title}
            </h2>
            <p className="text-sm font-medium text-[#a45a47] mt-1">
              {project.subtitle || project.description}
            </p>
          </div>

          {/* Carousel Image Gallery */}
          <div className="relative w-full h-64 sm:h-80 rounded-2xl overflow-hidden bg-white mb-8 border border-[#e3d8ca] group shadow-sm">
            <img
              src={images[currentImgIdx]}
              alt={project.title}
              className="w-full h-full object-cover"
            />
            
            {/* Gallery controls */}
            <button
              onClick={prevImage}
              className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 text-[#3b2a20] hover:bg-[#3b2a20] hover:text-white transition-colors shadow-sm"
            >
              <FiChevronLeft className="w-5 h-5" />
            </button>

            <button
              onClick={nextImage}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 text-[#3b2a20] hover:bg-[#3b2a20] hover:text-white transition-colors shadow-sm"
            >
              <FiChevronRight className="w-5 h-5" />
            </button>

            {/* Pagination dots */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-white/90 px-3 py-1 rounded-full border border-[#e3d8ca]">
              {images.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentImgIdx(i)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    currentImgIdx === i ? 'w-5 bg-[#3b2a20]' : 'bg-[#e3d8ca]'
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
                <h3 className="text-base font-bold text-[#3b2a20] mb-2 flex items-center gap-2">
                  <FiCpu className="text-[#a45a47]" /> Project Overview
                </h3>
                <p className="text-xs sm:text-sm text-[#6e5a4d] leading-relaxed">
                  {project.fullDescription || project.description}
                </p>
              </div>

              <div>
                <h3 className="text-base font-bold text-[#3b2a20] mb-3 flex items-center gap-2">
                  <FiCheckCircle className="text-[#a45a47]" /> Key Features &amp; Capabilities
                </h3>
                <ul className="space-y-2">
                  {(project.features || project.highlights || []).map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2 text-xs text-[#6e5a4d]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#a45a47] shrink-0 mt-1.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Architecture Section */}
              {project.architecture && (
                <div className="p-4 rounded-2xl bg-white border border-[#e3d8ca]">
                  <h4 className="text-xs font-mono font-bold text-[#3b2a20] uppercase mb-2 flex items-center gap-2">
                    <FiLayers className="text-[#a45a47]" /> Architecture &amp; Data Flow
                  </h4>
                  <p className="text-xs text-[#6e5a4d] font-mono leading-relaxed bg-[#f4eee5] p-3 rounded-xl border border-[#e3d8ca]">
                    {project.architecture}
                  </p>
                </div>
              )}
            </div>

            {/* Right Col: Tech Stack & Links */}
            <div className="md:col-span-5 space-y-6">
              
              {/* Tech Stack */}
              <div>
                <h3 className="text-base font-bold text-[#3b2a20] mb-3">Technologies Used</h3>
                <div className="flex flex-wrap gap-2">
                  {(project.techStack || project.technologies || []).map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-3 py-1.5 rounded-xl bg-[#f4eee5] border border-[#e3d8ca] text-xs font-mono font-semibold text-[#3b2a20]"
                    >
                      #{tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Challenges & Learnings */}
              {(project.challenges || project.learnings) && (
                <div className="space-y-3 p-4 rounded-2xl bg-white border border-[#e3d8ca]">
                  {project.challenges && (
                    <div>
                      <h4 className="text-xs font-bold text-[#3b2a20] mb-1 flex items-center gap-1">
                        <FiZap className="text-[#a45a47]" /> Core Technical Challenge
                      </h4>
                      <p className="text-xs text-[#6e5a4d] leading-relaxed">
                        {project.challenges}
                      </p>
                    </div>
                  )}

                  {project.learnings && (
                    <div className="pt-2 border-t border-[#e3d8ca]">
                      <h4 className="text-xs font-bold text-[#a45a47] mb-1">Key Takeaway</h4>
                      <p className="text-xs text-[#6e5a4d] leading-relaxed">
                        {project.learnings}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Action Buttons */}
              <div className="space-y-3 pt-4 border-t border-[#e3d8ca]">
                {(project.githubUrl || project.github) && (
                  <a
                    href={project.githubUrl || project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-white hover:bg-[#f4eee5] text-[#3b2a20] border border-[#e3d8ca] font-semibold text-xs transition-colors shadow-sm"
                  >
                    <FiGithub className="w-4 h-4" />
                    <span>View Source Code on GitHub</span>
                  </a>
                )}

                {(project.liveUrl || project.demo) && (project.liveUrl !== '#' && project.demo !== '#') && (
                  <a
                    href={project.liveUrl || project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#3b2a20] hover:bg-[#4a2c20] text-white font-semibold text-xs transition-colors shadow-md"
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
