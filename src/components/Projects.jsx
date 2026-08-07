import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { projectsData } from '../data/portfolioData';
import ProjectModal from './ProjectModal';
import { FiGithub, FiExternalLink, FiMaximize2, FiStar } from 'react-icons/fi';

const categories = ['All', 'AI', 'MERN', 'Python', 'Web'];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = activeFilter === 'All'
    ? projectsData
    : projectsData.filter((p) => p.category === activeFilter || p.tags.includes(activeFilter));

  return (
    <section id="projects" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-mono font-bold tracking-widest text-amber-700 dark:text-amber-400 uppercase">
            // Portfolio & Code
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-stone-900 dark:text-white mt-2">
            Featured <span className="text-gradient">Projects</span>
          </h3>
          <div className="w-16 h-1 bg-gradient-to-r from-amber-600 via-amber-500 to-orange-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Filter Chips */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold font-mono transition-all duration-300 ${
                activeFilter === cat
                  ? 'bg-gradient-to-r from-amber-600 via-amber-500 to-orange-600 text-white shadow-lg shadow-amber-500/25 scale-105'
                  : 'bg-white dark:bg-[#221c18] text-stone-700 dark:text-stone-300 border border-[#e8dfd1] dark:border-[#3d3129] hover:bg-amber-50 dark:hover:bg-[#2d241e]'
              }`}
            >
              {cat === 'All' ? '🌟 All Projects' : `# ${cat}`}
            </button>
          ))}
        </div>

        {/* Projects Cards Grid */}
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
                className="glass-card-hover rounded-3xl overflow-hidden flex flex-col justify-between border border-[#e8dfd1] dark:border-[#3d3129] group"
              >
                {/* Thumbnail Image with Hover Overlay */}
                <div className="relative h-48 w-full overflow-hidden bg-[#181412]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#181412] via-[#181412]/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                  {/* Featured Badge */}
                  {project.featured && (
                    <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-gradient-to-r from-amber-600 to-orange-500 text-white text-[10px] font-mono font-bold flex items-center gap-1 shadow-md">
                      <FiStar className="w-3 h-3 fill-current" /> Featured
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
