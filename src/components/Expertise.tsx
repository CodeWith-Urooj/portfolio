import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Bot, BarChart2, Globe, Smartphone, Sparkles, Layers } from 'lucide-react';
import { EXPERTISE } from '../data/portfolioData';
import { ExpertiseItem } from '../types/portfolio';
import { ExpertiseModal } from './ExpertiseModal';

export const Expertise: React.FC = () => {
  const [selectedExpertise, setSelectedExpertise] = useState<ExpertiseItem | null>(null);

  const renderCardGraphic = (id: string) => {
    switch (id) {
      case 'ai-agents':
        return (
          <div className="w-full h-40 bg-white rounded-2xl border border-[#EDE9FE] p-3 flex flex-col justify-between shadow-xs overflow-hidden relative">
            <div className="flex items-center justify-between text-[10px] text-[#6B6684] font-mono">
              <span className="flex items-center gap-1 text-[#7C3AED] font-bold">
                <Bot className="w-3.5 h-3.5" /> Agent Loop
              </span>
              <span className="text-[9px] bg-[#F3EEFF] border border-[#DDD6FE] px-1.5 py-0.5 rounded text-[#7C3AED] font-semibold">Autonomous</span>
            </div>
            {/* Visual Node Chain */}
            <div className="space-y-1.5 my-1">
              <div className="bg-[#F8F6FD] border border-[#EDE9FE] rounded-lg p-1.5 flex items-center justify-between">
                <span className="text-[10px] font-medium text-[#1E1B2E]">Task Decomposition</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED]" />
              </div>
              <div className="w-0.5 h-2 bg-[#DDD6FE] mx-auto" />
              <div className="bg-[#F3EEFF] border border-[#DDD6FE] rounded-lg p-1.5 flex items-center justify-between">
                <span className="text-[10px] font-semibold text-[#7C3AED]">LLM Multi-Agent RAG</span>
                <span className="text-[9px] font-mono text-[#7C3AED]">Active</span>
              </div>
            </div>
            <div className="flex items-center justify-between text-[9px] text-[#6B6684] pt-1 border-t border-[#F1ECFC] font-mono">
              <span>Tool Call: Executed</span>
              <span className="text-[#7C3AED] font-medium">Status: Converged</span>
            </div>
          </div>
        );

      case 'data-science':
        return (
          <div className="w-full h-40 bg-white rounded-2xl border border-[#EDE9FE] p-3 flex flex-col justify-between shadow-xs overflow-hidden">
            <div className="flex items-center justify-between text-[10px] text-[#6B6684] font-mono">
              <span className="flex items-center gap-1 text-[#7C3AED] font-bold">
                <BarChart2 className="w-3.5 h-3.5" /> Model Training
              </span>
              <span className="text-[9px] bg-[#F3EEFF] border border-[#DDD6FE] px-1.5 py-0.5 rounded text-[#7C3AED] font-semibold">AUC 0.94</span>
            </div>
            {/* Histogram bars */}
            <div className="flex items-end justify-between gap-1.5 h-16 px-2 my-auto">
              <div className="w-4 bg-[#EDE9FE] h-7 rounded-t" />
              <div className="w-4 bg-[#DDD6FE] h-11 rounded-t" />
              <div className="w-4 bg-[#7C3AED] h-16 rounded-t relative shadow-xs">
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 text-[8px] font-mono font-bold text-[#7C3AED]">Max</span>
              </div>
              <div className="w-4 bg-[#EDE9FE] h-9 rounded-t" />
              <div className="w-4 bg-[#DDD6FE] h-12 rounded-t" />
              <div className="w-4 bg-[#A78BFA] h-14 rounded-t" />
            </div>
            <div className="flex items-center justify-between text-[9px] text-[#6B6684] pt-1 border-t border-[#F1ECFC] font-mono">
              <span>Precision: 94.2%</span>
              <span className="text-[#7C3AED]">Recall: 91.8%</span>
            </div>
          </div>
        );

      case 'web-dev':
        return (
          <div className="w-full h-40 bg-white rounded-2xl border border-[#EDE9FE] p-3 flex flex-col justify-between shadow-xs overflow-hidden">
            <div className="flex items-center justify-between pb-1.5 border-b border-[#F1ECFC]">
              <div className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-[#E5DCF8]" />
                <span className="w-2 h-2 rounded-full bg-[#C4B5FD]" />
                <span className="w-2 h-2 rounded-full bg-[#7C3AED]" />
              </div>
              <span className="text-[9px] font-mono text-[#6B6684] bg-[#F8F6FD] px-2 py-0.5 rounded border border-[#EDE9FE]">
                stp.muet.edu.pk
              </span>
              <Globe className="w-3.5 h-3.5 text-[#7C3AED]" />
            </div>
            <div className="grid grid-cols-3 gap-1.5 my-2">
              <div className="col-span-2 h-12 bg-[#F8F6FD] border border-[#EDE9FE] rounded-lg p-1.5 flex flex-col justify-between">
                <div className="w-12 h-1.5 bg-[#7C3AED] rounded-full" />
                <div className="w-20 h-1 bg-[#DDD6FE] rounded-full" />
              </div>
              <div className="col-span-1 h-12 bg-[#F3EEFF] border border-[#DDD6FE] rounded-lg" />
            </div>
            <div className="flex items-center justify-between text-[9px] text-[#6B6684] font-mono">
              <span>Full-Stack Platform</span>
              <span className="text-[#7C3AED] font-semibold">Node.js · SQL</span>
            </div>
          </div>
        );

      case 'mobile-dev':
        return (
          <div className="w-full h-40 bg-white rounded-2xl border border-[#EDE9FE] p-2.5 flex items-center justify-center shadow-xs overflow-hidden">
            <div className="w-36 h-34 bg-[#F8F6FD] rounded-xl p-2 shadow-xs flex flex-col justify-between border border-[#EDE9FE]">
              <div className="w-8 h-1 bg-[#DDD6FE] rounded-full mx-auto mb-1" />
              <div className="bg-white border border-[#EDE9FE] rounded-lg p-1.5 flex-1 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="text-[8px] font-bold text-[#1E1B2E]">Flutter UI</span>
                  <Smartphone className="w-2.5 h-2.5 text-[#7C3AED]" />
                </div>
                <div className="bg-[#F3EEFF] rounded p-1 text-[7px] text-[#7C3AED] font-bold border border-[#DDD6FE]">
                  Cloud Firestore Active
                </div>
                <div className="flex gap-1">
                  <div className="w-1/2 h-2 bg-[#7C3AED] rounded-xs" />
                  <div className="w-1/2 h-2 bg-[#DDD6FE] rounded-xs" />
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <section id="expertise" className="py-16 sm:py-24 relative bg-[#F8F6FD]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-14 gap-4"
        >
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#7C3AED] flex items-center gap-1.5 mb-2 font-mono">
              <Sparkles className="w-3.5 h-3.5 text-[#8B5CF6]" />
              MY EXPERTISE
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[#1E1B2E] tracking-tight leading-none">
              SPECIALIZED CAPABILITIES.
            </h2>
          </div>
          <p className="text-sm text-[#6B6684] max-w-md">
            Bridging foundational machine learning, LLM orchestration, and production software engineering.
          </p>
        </motion.div>

        {/* 4 Soft Lavender Cards Matching Reference Screenshot */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {EXPERTISE.map((card, idx) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                duration: 0.45,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ y: -4 }}
              onClick={() => setSelectedExpertise(card)}
              className="group relative cursor-pointer overflow-hidden rounded-3xl p-5 flex flex-col justify-between transition-all duration-300 bg-[#F1ECFC] border border-[#E4DCF9] hover:border-[#C4B5FD] hover:shadow-[0_15px_35px_rgba(139,92,246,0.12)]"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-display text-2xl text-[#7C3AED] tracking-wider font-bold">
                    {card.number}
                  </span>
                  <span className="text-[10px] uppercase font-mono font-bold tracking-wider text-[#7C3AED] bg-white border border-[#DDD6FE] px-2 py-0.5 rounded-full shadow-xs">
                    DOMAIN
                  </span>
                </div>

                <h3 className="font-display text-2xl text-[#1E1B2E] tracking-wide leading-tight mb-2 group-hover:text-[#7C3AED] transition-colors">
                  {card.title}
                </h3>

                <p className="text-xs text-[#6B6684] leading-relaxed mb-4 line-clamp-2">
                  {card.description}
                </p>

                <div className="mb-4">
                  {renderCardGraphic(card.id)}
                </div>
              </div>

              <div className="pt-3 border-t border-[#E4DCF9] flex items-center justify-between gap-2">
                <div className="text-[11px] text-[#6B6684] font-medium truncate">
                  {card.technologies.slice(0, 3).join(' · ')}
                </div>

                <div className="w-9 h-9 rounded-full bg-[#2E1A68] text-white group-hover:bg-[#7C3AED] shadow-xs flex items-center justify-center transition-all duration-200 shrink-0">
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Expertise Detail Modal */}
      <ExpertiseModal
        item={selectedExpertise}
        onClose={() => setSelectedExpertise(null)}
      />
    </section>
  );
};
