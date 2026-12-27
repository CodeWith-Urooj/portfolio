import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Github, Globe, ExternalLink, Lock } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { Project } from '../types/portfolio';
import { ProjectModal } from './ProjectModal';

export const FeaturedProjects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Filter tabs auto-update whenever you add/remove projects in src/data/content/projects.ts
  const filters = useMemo(() => {
    const types = Array.from(new Set(PROJECTS.map((p) => p.type).filter((t) => t !== 'All')));
    return ['All', ...types];
  }, []);

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.type === activeFilter);

  const formatDomain = (url: string) => {
    try {
      return new URL(url).hostname.replace(/^www\./, '');
    } catch {
      return url;
    }
  };

  const renderScreenshotPreview = (project: Project) => {
    // Compact Modern Browser Window Preview for Live Websites
    if (project.type === 'Web' && project.image && project.liveUrl) {
      return (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block group/preview rounded-xl overflow-hidden border border-[#DDD6FE] bg-[#161224] shadow-xs hover:shadow-[0_10px_24px_rgba(124,58,237,0.18)] transition-all duration-300"
          aria-label={`Open live website ${project.title}`}
        >
          {/* Compact Browser Chrome Bar */}
          <div className="flex items-center justify-between px-3 py-1.5 bg-[#1F1A33] border-b border-white/10">
            <div className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-[#FF5F56]" />
              <span className="w-2 h-2 rounded-full bg-[#FFBD2E]" />
              <span className="w-2 h-2 rounded-full bg-[#27C93F]" />
            </div>

            <div className="flex items-center gap-1 px-2 py-0.5 rounded bg-white/10 text-[10px] font-mono text-white/90 max-w-[170px] truncate">
              <Lock className="w-2.5 h-2.5 text-emerald-400 shrink-0" />
              <span className="truncate">{formatDomain(project.liveUrl)}</span>
            </div>

            <ExternalLink className="w-3 h-3 text-[#C4B5FD] group-hover/preview:text-white transition-colors shrink-0" />
          </div>

          {/* Compact Screenshot Frame */}
          <div className="relative h-36 sm:h-40 overflow-hidden bg-[#0E0B18]">
            <img
              src={project.image}
              alt={`${project.title} live website screenshot`}
              className="w-full h-full object-cover object-top transition-transform duration-500 group-hover/preview:scale-[1.03]"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1E1B2E]/80 via-transparent to-transparent opacity-0 group-hover/preview:opacity-100 transition-opacity duration-250 flex items-end justify-between p-2.5">
              <span className="text-[10px] font-semibold text-white truncate mr-2">
                {formatDomain(project.liveUrl)}
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#7C3AED] text-white text-[10px] font-bold uppercase tracking-wider shrink-0">
                <span>Open</span>
                <ArrowUpRight className="w-3 h-3" />
              </span>
            </div>
          </div>
        </a>
      );
    }

    // Standard Compact Image Preview
    if (project.image) {
      const content = (
        <div className="relative h-40 sm:h-44 rounded-xl overflow-hidden bg-[#F3EEFF] border border-[#EDE9FE]">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            referrerPolicy="no-referrer"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent pointer-events-none"
          />
        </div>
      );

      if (project.liveUrl) {
        return (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block"
            aria-label={`Open ${project.title}`}
          >
            {content}
          </a>
        );
      }

      return (
        <button
          type="button"
          onClick={() => setSelectedProject(project)}
          className="block w-full text-left"
          aria-label={`View details for ${project.title}`}
        >
          {content}
        </button>
      );
    }

    // Fallback Browser Preview
    if (project.liveUrl) {
      return (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block group/preview rounded-xl overflow-hidden border border-[#DDD6FE] bg-[#F8F6FD] hover:border-[#7C3AED] transition-all"
        >
          <div className="h-36 flex flex-col items-center justify-center p-4 text-center">
            <Globe className="w-6 h-6 text-[#7C3AED] mb-1.5" />
            <span className="text-xs font-semibold text-[#1E1B2E]">{formatDomain(project.liveUrl)}</span>
          </div>
        </a>
      );
    }

    return null;
  };

  return (
    <section id="projects" className="py-14 sm:py-20 relative bg-[#F8F6FD]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-5"
        >
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-[#7C3AED] mb-1.5 font-mono">
              SELECTED PROJECTS &amp; LIVE WEBSITES
            </div>
            <h2 className="font-display text-4xl sm:text-5xl text-[#1E1B2E] tracking-tight leading-none text-balance">
              FEATURED WORKS.
            </h2>
          </div>

          {/* Filter Tabs */}
          <div className="flex items-center gap-1 p-1 bg-white rounded-full border border-[#DDD6FE] self-start md:self-end shadow-2xs">
            {filters.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveFilter(tab)}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-full transition-all duration-200 whitespace-nowrap shrink-0 ${
                  activeFilter === tab
                    ? 'bg-[#7C3AED] text-white shadow-xs'
                    : 'text-[#6B6684] hover:text-[#1E1B2E]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Compact 3-Column Projects Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -3 }}
                className="group relative bg-white rounded-2xl border border-[#EDE9FE] overflow-hidden transition-all duration-200 hover:border-[#C4B5FD] hover:shadow-[0_12px_28px_rgba(139,92,246,0.1)] flex flex-col justify-between p-4"
              >
                <div>
                  {(project.image || project.liveUrl) && (
                    <div className="mb-3.5">
                      {renderScreenshotPreview(project)}
                    </div>
                  )}

                  <div className="flex items-center gap-1.5 mb-1 text-[11px] font-mono text-[#7C3AED] truncate">
                    <span className="truncate">{project.category}</span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl text-[#1E1B2E] tracking-wide mb-1.5 group-hover:text-[#7C3AED] transition-colors leading-tight">
                    {project.title}
                  </h3>

                  <p className="text-xs text-[#6B6684] leading-relaxed mb-3 line-clamp-2">
                    {project.description}
                  </p>

                  <div className="text-[10px] font-mono text-[#6B6684] mb-3.5 truncate">
                    {project.technologies.slice(0, 4).join(' · ')}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-[#F1ECFC] mt-auto gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#7C3AED] hover:text-[#6D28D9] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>

                  <div className="flex items-center gap-1.5">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-full text-[#6B6684] hover:text-[#1E1B2E] hover:bg-[#F3EEFF] transition-colors"
                        aria-label="GitHub Repository"
                      >
                        <Github className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#2E1A68] hover:bg-[#7C3AED] text-white transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>Open Site</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
