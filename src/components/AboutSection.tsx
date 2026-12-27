import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, CheckCircle2, Download, Eye, Check } from 'lucide-react';
import { PERSONAL_INFO, CV_CONFIG } from '../data/portfolioData';
import { downloadCvPdf } from '../utils/downloadCv';
import { CvModal } from './CvModal';

export const AboutSection: React.FC = () => {
  const [downloaded, setDownloaded] = useState(false);
  const [cvModalOpen, setCvModalOpen] = useState(false);

  const handleDownloadCv = async () => {
    const ok = await downloadCvPdf(CV_CONFIG.pdfPath, CV_CONFIG.downloadFileName);
    setDownloaded(ok);
    if (!ok) {
      setCvModalOpen(true);
    }
    window.setTimeout(() => {
      setDownloaded(false);
    }, 5000);
  };

  return (
    <section id="about" className="py-16 sm:py-24 relative overflow-hidden bg-[#F8F6FD]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Clean Cutout with Soft Lavender Backdrop */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, x: -20 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative flex justify-center items-center"
          >
            <div className="relative w-full max-w-[280px] sm:max-w-[340px] flex items-center justify-center">
              {/* Soft ambient lavender circle */}
              <div
                aria-hidden="true"
                className="w-[280px] sm:w-[320px] h-[280px] sm:h-[320px] rounded-full bg-gradient-to-br from-[#EDE5FC] to-[#DDD1F8] border border-[#DDD6FE] shadow-[0_15px_40px_rgba(139,92,246,0.12)] flex items-end justify-center overflow-hidden"
              >
                <img
                  src={PERSONAL_INFO.portraitImage}
                  alt="Urooj Fatima Portrait"
                  className="w-[88%] h-auto object-contain object-bottom filter contrast-[1.02]"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </motion.div>

          {/* Right Column: Editorial Bio and Clean Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col items-start space-y-6"
          >
            <div className="inline-flex items-center gap-2 text-[11px] font-bold font-mono tracking-widest text-[#7C3AED] uppercase">
              <Sparkles className="w-3.5 h-3.5 text-[#8B5CF6]" />
              <span>ABOUT ME</span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[#1E1B2E] tracking-tight leading-[0.95] text-balance">
              CURIOUS MIND. CREATIVE BUILDER. FUTURE-FOCUSED DEVELOPER.
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-[#6B6684] leading-relaxed font-normal">
              <p>
                I&apos;m Urooj Fatima, an Information Technology student passionate about
                artificial intelligence, intelligent automation, and software development.
              </p>
              <p>
                My journey combines academic learning with practical project development.
                I enjoy exploring how AI can solve real problems while also building functional
                web and mobile applications.
              </p>
              <p>
                I believe in continuous learning, experimentation, and turning ideas into
                meaningful, resilient digital products.
              </p>
            </div>

            {/* 3 Core Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full pt-2">
              {PERSONAL_INFO.highlights.map((item, hIdx) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: hIdx * 0.1 }}
                  whileHover={{ y: -2 }}
                  className="bg-white rounded-2xl border border-[#EDE9FE] p-3.5 flex items-start gap-2.5 transition-colors hover:border-[#C4B5FD] shadow-2xs"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#7C3AED] shrink-0 mt-0.5" />
                  <span className="text-xs font-semibold text-[#1E1B2E] leading-snug">
                    {item}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Resume CTA */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleDownloadCv}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold tracking-wider uppercase bg-[#2E1A68] hover:bg-[#7C3AED] text-white transition-all shadow-xs whitespace-nowrap shrink-0 cursor-pointer"
              >
                {downloaded ? (
                  <>
                    <span>CV DOWNLOADED</span>
                    <Check className="w-4 h-4 text-emerald-300" />
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" />
                    <span>DOWNLOAD RESUME (PDF)</span>
                  </>
                )}
              </motion.button>

              <button
                type="button"
                onClick={() => setCvModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-full text-xs font-bold tracking-wider uppercase bg-white border border-[#DDD6FE] text-[#1E1B2E] hover:bg-[#F3EEFF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Eye className="w-4 h-4 text-[#7C3AED]" />
                <span>VIEW RESUME</span>
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* CV Preview Modal */}
      <CvModal isOpen={cvModalOpen} onClose={() => setCvModalOpen(false)} />
    </section>
  );
};
