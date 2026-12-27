import React from 'react';
import { Award, CheckCircle2, ShieldCheck } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';

export const Certifications: React.FC = () => {
  return (
    <section className="py-12 sm:py-16 relative bg-[#F8F6FD]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-widest text-[#7C3AED] mb-1">
              <Award className="w-3.5 h-3.5 text-[#8B5CF6]" />
              <span>ACCREDITATIONS SUMMARY</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl text-[#1E1B2E] tracking-tight leading-none">
              VERIFIED SPECIALIZATIONS.
            </h2>
          </div>
          <p className="text-xs text-[#6B6684] max-w-sm">
            Continuous development across artificial intelligence, frontend, backend engineering, and cloud programs.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CERTIFICATIONS.map((cert, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-[#EDE9FE] hover:border-[#C4B5FD] p-5 flex flex-col justify-between transition-all duration-200 shadow-2xs hover:shadow-xs group"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="w-8 h-8 rounded-lg bg-[#F3EEFF] border border-[#DDD6FE] text-[#7C3AED] flex items-center justify-center text-xs font-bold font-display">
                    0{idx + 1}
                  </span>
                  <div className="flex items-center gap-1 text-[10px] font-mono font-semibold text-[#7C3AED] bg-[#F3EEFF] border border-[#DDD6FE] px-2 py-0.5 rounded-full">
                    <ShieldCheck className="w-3 h-3 text-[#7C3AED]" />
                    <span>Verified</span>
                  </div>
                </div>

                <h3 className="text-sm font-bold text-[#1E1B2E] group-hover:text-[#7C3AED] transition-colors leading-snug mb-1">
                  {cert.title}
                </h3>
              </div>

              <div className="pt-3 mt-3 border-t border-[#F1ECFC] flex items-center justify-between">
                <span className="text-xs font-medium text-[#6B6684]">
                  {cert.issuer}
                </span>
                <CheckCircle2 className="w-3.5 h-3.5 text-[#7C3AED]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
