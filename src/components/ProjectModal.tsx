import React from 'react';
import { X, ExternalLink, Github, CheckCircle2 } from 'lucide-react';
import { Project } from '../types/portfolio';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-white rounded-3xl border border-[#EDE9FE] shadow-[0_25px_60px_rgba(124,58,237,0.18)] p-6 sm:p-8 my-8 overflow-hidden max-h-[90vh] flex flex-col text-[#1E1B2E]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#F1ECFC] shrink-0 relative z-10">
          <div>
            <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#7C3AED]">
              {project.category}
            </span>
            <h3
              id="modal-project-title"
              className="font-display text-3xl sm:text-4xl text-[#1E1B2E] tracking-wide mt-0.5"
            >
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full text-[#6B6684] hover:text-[#1E1B2E] hover:bg-[#F3EEFF] transition-colors focus:outline-none"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="overflow-y-auto pr-1 space-y-6 pt-4 relative z-10">
          {/* Visual Preview */}
          {project.image ? (
            project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block group relative rounded-2xl overflow-hidden border border-[#EDE9FE] aspect-video bg-[#F8F6FD] shadow-xs"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#7C3AED] text-white text-xs font-bold uppercase tracking-wider shadow-md">
                    <span>Visit Live Website</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </span>
                </div>
              </a>
            ) : (
              <div className="relative rounded-2xl overflow-hidden border border-[#EDE9FE] aspect-video bg-[#F8F6FD] shadow-xs">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            )
          ) : null}

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#7C3AED] mb-2 font-mono">
              PROJECT OVERVIEW
            </h4>
            <p className="text-sm text-[#6B6684] leading-relaxed">
              {project.fullDescription || project.description}
            </p>
          </div>

          {/* Highlights */}
          {project.highlights && project.highlights.length > 0 && (
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#7C3AED] mb-3 font-mono">
                KEY HIGHLIGHTS & ARCHITECTURE
              </h4>
              <ul className="space-y-2">
                {project.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-[#1E1B2E]">
                    <CheckCircle2 className="w-4 h-4 text-[#7C3AED] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Technologies */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#7C3AED] mb-2.5 font-mono">
              TECHNOLOGIES USED
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 text-xs font-semibold rounded-full bg-[#F3EEFF] text-[#7C3AED] border border-[#DDD6FE]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-4 border-t border-[#F1ECFC] flex items-center justify-between gap-3 shrink-0 relative z-10 mt-4">
          <div className="flex items-center gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider bg-[#F3EEFF] text-[#7C3AED] hover:bg-[#EDE5FC] border border-[#DDD6FE] transition-all"
              >
                <Github className="w-4 h-4" />
                <span>Code Repository</span>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider bg-[#2E1A68] hover:bg-[#7C3AED] text-white transition-all shadow-xs"
              >
                <span>Live Demo</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-full text-xs font-bold tracking-wider uppercase border border-[#DDD6FE] text-[#6B6684] hover:text-[#1E1B2E] hover:bg-[#F8F6FD] transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
