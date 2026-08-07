import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { projectsData } from '../data/portfolioData';
import ProjectModal from './ProjectModal';
import { FiGithub, FiExternalLink, FiMaximize2, FiStar, FiArrowRight } from 'react-icons/fi';

const categories = ['All', 'AI & GenAI', 'MERN Stack', 'Python & Web'];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = activeFilter === 'All'
    ? projectsData
    : projectsData.filter((p) => p.category === activeFilter || (p.tags && p.tags.includes(activeFilter)));

  return (
    <section id="projects" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-xs font-mono font-bold tracking-widest text-[#6e5a4d] uppercase">
            // Featured Software Works
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-[#3b2a20] mt-2">
            Highlighted <span className="text-gradient">Projects</span>
          </h3>
          <div className="w-16 h-1 bg-[#3b2a20] mx-auto mt-4 rounded-full" />
        </div>

        {/* Filter Categories */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => {
            const isActive = activeFilter === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-5 py-2.5 rounded-full text-xs font-mono font-bold transition-all duration-300 ${
                  isActive
                    ? 'bg-[#3b2a20] text-white shadow-md shadow-[#3b2a20]/15 scale-105'
                    : 'bg-white text-[#3b2a20] border border-[#e3d8ca] hover:bg-[#f4eee5]'
                }`}
              >
                {cat === 'All' ? '🌟 All Projects' : `# ${cat}`}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="glass-card-hover rounded-3xl overflow-hidden border border-[#e3d8ca] flex flex-col justify-between group"
              >
                {/* Thumbnail Image */}
                <div className="relative h-48 w-full overflow-hidden bg-[#e8decb]/30">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#3b2a20]/80 via-[#3b2a20]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="w-full py-2.5 rounded-xl bg-white text-[#3b2a20] font-semibold text-xs flex items-center justify-center gap-2 shadow-lg"
                    >
                      <FiExternalLink className="w-4 h-4 text-[#a45a47]" />
                      <span>View Full Project Case Study</span>
                    </button>
                  </div>

                  {/* Featured Badge */}
                  {project.featured && (
                    <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#3b2a20] text-white text-[10px] font-mono font-bold flex items-center gap-1 shadow-md">
                      <FiStar className="w-3 h-3 text-[#e8decb] fill-current" />
                      <span>Featured</span>
                    </div>
                  )}

                  {/* Category Tag */}
                  <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-[#181412]/80 backdrop-blur-md text-amber-400 text-[10px] font-mono font-bold border border-[#3d3129]">
                    {project.category}
                  </div>

                  {/* Expand Modal Trigger Icon Button */}
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="absolute bottom-3 right-3 p-2.5 rounded-xl bg-amber-600 hover:bg-orange-500 text-white shadow-lg transition-transform hover:scale-110 opacity-90"
                    title="View Project Details"
                  >
                    <FiMaximize2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Content Body */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h4 className="text-xl font-bold text-stone-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                      {project.title}
                    </h4>
                    <p className="text-xs font-semibold text-stone-500 dark:text-stone-400 mt-1">
                      {project.subtitle}
                    </p>

                    <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 mt-3 leading-relaxed line-clamp-3">
                      {project.shortDescription}
                    </p>
                  </div>

                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-0.5 rounded-md bg-[#f4ede2] dark:bg-[#221c18] text-[11px] font-mono text-stone-600 dark:text-stone-300 border border-[#e8dfd1] dark:border-[#3d3129]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Bottom Footer Actions */}
                  <div className="pt-4 border-t border-[#e8dfd1] dark:border-[#3d3129] flex items-center justify-between">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="text-xs font-mono font-bold text-amber-700 dark:text-amber-400 hover:underline flex items-center gap-1"
                    >
                      Explore Case Study &rarr;
                    </button>

                    <div className="flex items-center gap-2">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg bg-[#f4ede2] dark:bg-[#221c18] text-stone-700 dark:text-stone-300 hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
                        title="GitHub Repository"
                      >
                        <FiGithub className="w-4 h-4" />
                      </a>
                    </div>
                  </div>

                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>

      {/* Project Modal Detail View */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
