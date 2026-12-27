import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Briefcase, GraduationCap, Building2, CheckCircle2 } from 'lucide-react';
import { EXPERIENCES, EDUCATION } from '../data/portfolioData';

export const ExperienceEducation: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'experience' | 'education'>('all');

  return (
    <section id="experience" className="py-16 sm:py-24 relative bg-[#F8F6FD]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-14 gap-6"
        >
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-widest text-[#7C3AED] mb-2">
              <Building2 className="w-3.5 h-3.5 text-[#8B5CF6]" />
              <span>CAREER JOURNEY</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[#1E1B2E] tracking-tight leading-none">
              EXPERIENCE & EDUCATION.
            </h2>
          </div>

          {/* View Filter Switcher */}
          <div className="flex items-center gap-1 p-1 bg-white rounded-full border border-[#DDD6FE] self-start md:self-end shadow-xs">
            <button
              type="button"
              onClick={() => setActiveTab('all')}
              className={`px-4 py-1.5 text-xs font-semibold rounded-full transition-colors ${
                activeTab === 'all'
                  ? 'bg-[#7C3AED] text-white shadow-xs'
                  : 'text-[#6B6684] hover:text-[#1E1B2E]'
              }`}
            >
              All
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('experience')}
              className={`px-4 py-1.5 text-xs font-semibold rounded-full transition-colors ${
                activeTab === 'experience'
                  ? 'bg-[#7C3AED] text-white shadow-xs'
                  : 'text-[#6B6684] hover:text-[#1E1B2E]'
              }`}
            >
              Experience ({EXPERIENCES.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('education')}
              className={`px-4 py-1.5 text-xs font-semibold rounded-full transition-colors ${
                activeTab === 'education'
                  ? 'bg-[#7C3AED] text-white shadow-xs'
                  : 'text-[#6B6684] hover:text-[#1E1B2E]'
              }`}
            >
              Education ({EDUCATION.length})
            </button>
          </div>
        </motion.div>

        {/* Content Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Work Experiences */}
          {(activeTab === 'all' || activeTab === 'experience') && (
            <motion.div
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-4"
            >
              <div className="flex items-center gap-2 mb-4">
                <Briefcase className="w-5 h-5 text-[#7C3AED]" />
                <h3 className="font-display text-2xl text-[#1E1B2E] tracking-wide">
                  PROFESSIONAL INTERNSHIPS & EXPERIENCE
                </h3>
              </div>

              {EXPERIENCES.map((exp, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-3xl border border-[#EDE9FE] hover:border-[#C4B5FD] p-6 shadow-xs hover:shadow-[0_10px_30px_rgba(139,92,246,0.08)] transition-all"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-mono font-bold text-[#7C3AED]">
                      {exp.period}
                    </span>
                    <span className="text-[10px] uppercase font-mono font-semibold text-[#6B6684] bg-[#F3EEFF] border border-[#DDD6FE] px-2.5 py-0.5 rounded-full">
                      {exp.roleType}
                    </span>
                  </div>

                  <h4 className="font-display text-2xl text-[#1E1B2E] tracking-wide">
                    {exp.title}
                  </h4>

                  <div className="text-xs font-semibold text-[#6B6684] mb-3">
                    <span>{exp.organization}</span>
                    {exp.location && <span> · {exp.location}</span>}
                  </div>

                  <ul className="space-y-2">
                    {exp.points.map((point, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-2 text-xs text-[#6B6684] leading-relaxed">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#7C3AED] shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </motion.div>
          )}

          {/* Education & Academic Foundation */}
          {(activeTab === 'all' || activeTab === 'education') && (
            <motion.div
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-4"
            >
              <div className="flex items-center gap-2 mb-4">
                <GraduationCap className="w-5 h-5 text-[#7C3AED]" />
                <h3 className="font-display text-2xl text-[#1E1B2E] tracking-wide">
                  ACADEMIC FOUNDATION
                </h3>
              </div>

              {EDUCATION.map((edu, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-3xl border border-[#EDE9FE] hover:border-[#C4B5FD] p-6 shadow-xs hover:shadow-[0_10px_30px_rgba(139,92,246,0.08)] transition-all"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-mono font-bold text-[#7C3AED]">
                      {edu.period}
                    </span>
                    {edu.gradeOrCgpa && (
                      <span className="text-xs font-bold font-mono text-[#7C3AED] bg-[#F3EEFF] border border-[#DDD6FE] px-2.5 py-0.5 rounded-full">
                        {edu.gradeOrCgpa}
                      </span>
                    )}
                  </div>

                  <h4 className="font-display text-2xl text-[#1E1B2E] tracking-wide">
                    {edu.degree}
                  </h4>

                  <div className="text-xs font-semibold text-[#6B6684] mb-3">
                    <span>{edu.institution}</span>
                  </div>

                  {edu.details && (
                    <p className="text-xs text-[#6B6684] leading-relaxed">
                      {edu.details}
                    </p>
                  )}
                </div>
              ))}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};
