import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Compass, PenTool, Code2, Rocket, CheckCircle2, Sparkles } from 'lucide-react';
import { TECH_STACK, PROCESS_STEPS } from '../data/portfolioData';
import { TechIcon } from './TechIcon';

export const ToolsAndProcess: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  // Category tabs auto-update from src/data/content/skills.ts
  const categories = useMemo(
    () => ['All', ...Array.from(new Set(TECH_STACK.map((t) => t.category)))],
    []
  );

  const filteredTech =
    activeCategory === 'All'
      ? TECH_STACK
      : TECH_STACK.filter((t) => t.category === activeCategory);

  const getProcessIcon = (step: string) => {
    switch (step) {
      case '01':
        return <Compass className="w-4 h-4 text-[#7C3AED]" />;
      case '02':
        return <PenTool className="w-4 h-4 text-[#7C3AED]" />;
      case '03':
        return <Code2 className="w-4 h-4 text-[#7C3AED]" />;
      case '04':
        return <Rocket className="w-4 h-4 text-[#7C3AED]" />;
      default:
        return <CheckCircle2 className="w-4 h-4 text-[#7C3AED]" />;
    }
  };

  return (
    <section id="tools" className="py-16 sm:py-24 relative bg-[#F8F6FD]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Side: Tools & Technologies Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 bg-white rounded-3xl border border-[#EDE9FE] p-6 sm:p-8 shadow-[0_15px_40px_rgba(139,92,246,0.06)]"
          >
            {/* Header with Title and Category Filters */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#7C3AED] flex items-center gap-1.5 mb-1 font-mono">
                  <Sparkles className="w-3.5 h-3.5" />
                  CORE STACK & FRAMEWORKS
                </span>
                <h3 className="font-display text-3xl sm:text-4xl text-[#1E1B2E] tracking-wide">
                  TOOLS & TECHNOLOGIES
                </h3>
              </div>

              {/* Filter Tabs */}
              <div className="flex flex-wrap gap-1 p-1 bg-[#F4F0FD] rounded-full border border-[#DDD6FE] self-start sm:self-center">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`px-3 py-1 text-xs font-semibold rounded-full transition-all duration-200 ${
                      activeCategory === cat
                        ? 'bg-[#7C3AED] text-white shadow-xs'
                        : 'text-[#6B6684] hover:text-[#1E1B2E]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Grid of Soft Lavender / White Skill Tiles */}
            <motion.div layout className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <AnimatePresence mode="popLayout">
                {filteredTech.map((tech) => (
                  <motion.div
                    key={tech.name}
                    layout
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.25 }}
                    whileHover={{ y: -3 }}
                    className="group relative bg-[#F8F6FD] hover:bg-white rounded-2xl border border-[#EDE9FE] hover:border-[#C4B5FD] p-3.5 flex flex-col items-center justify-center text-center transition-all duration-200 shadow-xs hover:shadow-[0_8px_20px_rgba(139,92,246,0.12)]"
                  >
                    <div className="w-11 h-11 rounded-xl bg-white border border-[#DDD6FE] group-hover:border-[#7C3AED] flex items-center justify-center transition-all duration-200 mb-2 shadow-2xs">
                      <TechIcon type={tech.iconType} className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-bold text-[#1E1B2E] group-hover:text-[#7C3AED] transition-colors leading-tight">
                      {tech.name}
                    </span>
                    <span className="text-[10px] text-[#6B6684] mt-0.5 font-medium">
                      {tech.category}
                    </span>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>

            {/* Note */}
            <div className="mt-6 pt-4 border-t border-[#F1ECFC] flex items-center justify-between text-xs text-[#6B6684]">
              <span>Verified through hands-on project and research implementations.</span>
              <span className="font-semibold text-[#7C3AED] tabular-nums whitespace-nowrap">
                {TECH_STACK.length} Technologies
              </span>
            </div>
          </motion.div>

          {/* Right Side: My Development Process */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 bg-white rounded-3xl border border-[#EDE9FE] p-6 sm:p-8 shadow-[0_15px_40px_rgba(139,92,246,0.06)]"
          >
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#7C3AED] block mb-1 font-mono">
              ENGINEERING METHODOLOGY
            </span>
            <h3 className="font-display text-3xl sm:text-4xl text-[#1E1B2E] tracking-wide mb-1">
              MY PROCESS
            </h3>
            <p className="text-xs text-[#6B6684] mb-6">
              FROM DISCOVERY TO PRODUCTION-READY AI SYSTEMS.
            </p>

            {/* Timeline Steps matching reference */}
            <div className="space-y-4 relative before:absolute before:inset-0 before:left-5 before:w-0.5 before:bg-[#DDD6FE] before:z-0">
              {PROCESS_STEPS.map((stage, sIdx) => (
                <motion.div
                  key={stage.step}
                  initial={{ opacity: 0, x: 15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: sIdx * 0.1, ease: 'easeOut' }}
                  className="relative z-10 flex items-start gap-3.5"
                >
                  {/* Step Circle with Lavender Icon */}
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="w-10 h-10 rounded-full bg-[#F3EEFF] border border-[#DDD6FE] shadow-2xs flex items-center justify-center shrink-0 mt-0.5 text-[#7C3AED]"
                  >
                    {getProcessIcon(stage.step)}
                  </motion.div>

                  <div className="bg-[#F8F6FD] rounded-2xl border border-[#EDE9FE] p-3.5 grow transition-all duration-200 hover:border-[#C4B5FD] hover:bg-white hover:shadow-xs">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] font-mono tracking-widest text-[#7C3AED] font-bold">
                        0{stage.step} {stage.title.toUpperCase()}
                      </span>
                      <span className="text-[10px] font-semibold text-[#6B6684]">
                        {stage.highlight}
                      </span>
                    </div>
                    <p className="text-xs text-[#6B6684] leading-relaxed">
                      {stage.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
