import React from 'react';
import { X, Sparkles, CheckCircle2 } from 'lucide-react';
import { ExpertiseItem } from '../types/portfolio';

interface ExpertiseModalProps {
  item: ExpertiseItem | null;
  onClose: () => void;
}

export const ExpertiseModal: React.FC<ExpertiseModalProps> = ({ item, onClose }) => {
  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-expertise-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg bg-white rounded-3xl border border-[#EDE9FE] shadow-[0_25px_60px_rgba(124,58,237,0.18)] p-6 sm:p-8 overflow-hidden text-[#1E1B2E]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Ambient Top Glow */}
        <div className="pointer-events-none absolute -top-16 -right-16 w-44 h-44 bg-[#EDE5FC] rounded-full blur-3xl" />

        {/* Top bar with number and close button */}
        <div className="flex items-center justify-between pb-4 border-b border-[#F1ECFC] relative z-10">
          <div className="flex items-center gap-2">
            <span className="font-display text-3xl text-[#7C3AED] font-bold">
              {item.number}
            </span>
            <span className="text-xs uppercase font-mono tracking-widest text-[#6B6684] font-bold">
              Core Competency
            </span>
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

        {/* Title & Description */}
        <div className="pt-4 relative z-10">
          <h3
            id="modal-expertise-title"
            className="font-display text-3xl sm:text-4xl text-[#1E1B2E] tracking-wide"
          >
            {item.title}
          </h3>
          <p className="mt-2 text-sm text-[#6B6684] leading-relaxed">
            {item.description}
          </p>
        </div>

        {/* Technologies Badges */}
        <div className="pt-4 relative z-10">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#7C3AED] mb-2 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" /> Key Technologies
          </h4>
          <div className="flex flex-wrap gap-2">
            {item.technologies.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 text-xs font-semibold rounded-full bg-[#F3EEFF] text-[#7C3AED] border border-[#DDD6FE]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Action Button */}
        <div className="mt-6 pt-4 border-t border-[#F1ECFC] flex justify-end relative z-10">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 rounded-full text-xs font-bold tracking-wider uppercase bg-[#2E1A68] hover:bg-[#7C3AED] text-white transition-all shadow-xs"
          >
            Close Details
          </button>
        </div>
      </div>
    </div>
  );
};
