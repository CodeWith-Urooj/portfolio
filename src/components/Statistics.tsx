import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, Layers, Cpu, FolderCheck } from 'lucide-react';
import { STATISTICS } from '../data/portfolioData';

export const Statistics: React.FC = () => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'GraduationCap':
        return <GraduationCap className="w-5 h-5 text-[#7C3AED]" />;
      case 'Layers':
        return <Layers className="w-5 h-5 text-[#7C3AED]" />;
      case 'Cpu':
        return <Cpu className="w-5 h-5 text-[#7C3AED]" />;
      case 'FolderCheck':
        return <FolderCheck className="w-5 h-5 text-[#7C3AED]" />;
      default:
        return <Cpu className="w-5 h-5 text-[#7C3AED]" />;
    }
  };

  return (
    <section className="relative z-10 -mt-6 sm:-mt-8 pb-10 sm:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="bg-white/95 backdrop-blur-xl rounded-3xl border border-[#EDE9FE] shadow-[0_20px_50px_rgba(139,92,246,0.08)] p-6 sm:p-8"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 divide-y sm:divide-y-0 sm:divide-x divide-[#F1ECFC]">
            {STATISTICS.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1, ease: 'easeOut' }}
                className={`flex flex-col items-center text-center ${
                  idx > 0 ? 'pt-6 sm:pt-0 sm:pl-6' : ''
                }`}
              >
                {/* Circular soft lavender icon container */}
                <motion.div
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.2 }}
                  className="w-12 h-12 rounded-full bg-[#F3EEFF] border border-[#DDD6FE] flex items-center justify-center mb-3 shadow-xs"
                >
                  {getIcon(stat.icon)}
                </motion.div>

                {/* Large typography */}
                <span className="font-display text-4xl sm:text-5xl text-[#1E1B2E] font-bold tracking-tight leading-none mb-1.5">
                  {stat.value}
                </span>

                {/* Label & subtext */}
                <span className="text-xs font-bold uppercase tracking-wider text-[#1E1B2E]">
                  {stat.label}
                </span>
                <span className="text-[11px] text-[#6B6684] mt-0.5 line-clamp-1">
                  {stat.subtext}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
