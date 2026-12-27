import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, Eye, ShieldCheck, ExternalLink } from 'lucide-react';
import { CERTIFICATES } from '../data/portfolioData';
import { Certificate } from '../types/portfolio';
import { CertificateModal } from './CertificateModal';

export const CertificateGallery: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null);

  // Category tabs auto-update from src/data/content/certificates.ts
  const categories = useMemo(
    () => ['All', ...Array.from(new Set(CERTIFICATES.map((cert) => cert.category)))],
    []
  );

  const filteredCertificates =
    activeCategory === 'All'
      ? CERTIFICATES
      : CERTIFICATES.filter((cert) => cert.category === activeCategory);

  return (
    <section id="certifications" className="py-16 sm:py-24 relative bg-[#F8F6FD]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6"
        >
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#7C3AED] mb-2 font-mono">
              <Award className="w-3.5 h-3.5 text-[#8B5CF6]" />
              <span>OFFICIAL CREDENTIALS &amp; ACCREDITATIONS</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[#1E1B2E] tracking-tight leading-none text-balance">
              MY CERTIFICATIONS.
            </h2>
            <p className="mt-2 text-sm text-[#6B6684] max-w-xl">
              Verified industry credentials and internship certificates across AI, Data Science, Web Development, and Technology Programs.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start md:self-end">
            <span className="text-xs text-[#6B6684] font-semibold font-mono tabular-nums">
              Showing {filteredCertificates.length} credentials
            </span>
          </div>
        </motion.div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-8 p-1.5 bg-white rounded-2xl border border-[#EDE9FE] shadow-2xs">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-xl transition-all duration-200 whitespace-nowrap shrink-0 ${
                activeCategory === cat
                  ? 'bg-[#7C3AED] text-white shadow-xs'
                  : 'text-[#6B6684] hover:text-[#1E1B2E] hover:bg-[#F8F6FD]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Certificate Cards Grid — Full Document Clearly Visible on Card */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredCertificates.map((cert, idx) => (
              <motion.div
                key={cert.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.04,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -4 }}
                onClick={() => setSelectedCertificate(cert)}
                className="group cursor-pointer bg-white rounded-3xl border border-[#EDE9FE] hover:border-[#C4B5FD] p-5 shadow-xs hover:shadow-[0_15px_35px_rgba(139,92,246,0.12)] transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  {/* Uncropped Full Certificate Frame */}
                  <div className="relative h-60 sm:h-64 w-full rounded-2xl overflow-hidden mb-4 bg-[#F4F0FD] border border-[#EDE9FE] p-2.5 flex items-center justify-center">
                    <img
                      src={cert.image}
                      alt={cert.title}
                      className="w-full h-full object-contain rounded-lg shadow-xs group-hover:scale-[1.02] transition-transform duration-300"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Unboxed Clean Metadata */}
                  <div className="flex items-center gap-1.5 mb-1.5 text-xs font-mono text-[#7C3AED] font-semibold">
                    <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                    <span>{cert.category}</span>
                    {cert.credentialId && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#6B6684] font-normal">Verified</span>
                      </>
                    )}
                  </div>

                  <h3 className="font-display text-2xl text-[#1E1B2E] tracking-wide mb-1 group-hover:text-[#7C3AED] transition-colors leading-tight">
                    {cert.title}
                  </h3>

                  <div className="text-xs text-[#6B6684] mb-3">
                    <span className="font-semibold text-[#1E1B2E]">{cert.issuer}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{cert.year}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#F1ECFC] flex items-center justify-between mt-auto gap-2">
                  <span className="text-[11px] font-mono text-[#6B6684] truncate">
                    {cert.credentialId || 'Credential Verified'}
                  </span>

                  <div className="flex items-center gap-3 shrink-0">
                    {cert.verifyUrl && (
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#6B6684] hover:text-[#7C3AED] transition-colors whitespace-nowrap"
                        aria-label={`Verify ${cert.title}`}
                      >
                        <span>Verify</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}

                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#7C3AED] group-hover:text-[#6D28D9] whitespace-nowrap">
                      <Eye className="w-3.5 h-3.5" />
                      <span>Zoom</span>
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Certificate Modal */}
      <CertificateModal
        certificate={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />
    </section>
  );
};
