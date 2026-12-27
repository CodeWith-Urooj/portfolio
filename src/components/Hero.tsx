import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Download, MapPin, Check, Eye } from 'lucide-react';
import { PERSONAL_INFO, CV_CONFIG } from '../data/portfolioData';
import { downloadCvPdf } from '../utils/downloadCv';
import { CvModal } from './CvModal';

export const Hero: React.FC = () => {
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
    <section
      id="home"
      className="relative pt-28 sm:pt-36 pb-12 sm:pb-16 overflow-hidden bg-[#F8F6FD]"
    >
      {/* Subtle Atmospheric Lavender Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 w-[600px] h-[600px] bg-[#DDD1F8]/50 rounded-full blur-[140px] -z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-10 w-[500px] h-[500px] bg-[#EBE3FC]/60 rounded-full blur-[120px] -z-10"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* Left Column: Kicker, Headline Quote, Bio & Action Buttons */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col items-start space-y-5 pt-2"
          >
            {/* Kicker */}
            <div className="text-xs font-bold uppercase tracking-widest text-[#7C3AED] font-mono">
              {PERSONAL_INFO.heroKicker}
            </div>

            {/* Giant Headline Quote (Top lines Lavender, Bottom lines Charcoal) */}
            <h1 className="font-display tracking-tight leading-[0.9] text-balance select-none">
              <span className="text-[#9D85D6] text-5xl sm:text-6xl lg:text-[76px] xl:text-[88px] block">
                BUILDING INTELLIGENT
              </span>
              <span className="text-[#1E1B2E] text-5xl sm:text-6xl lg:text-[76px] xl:text-[88px] block">
                DIGITAL EXPERIENCES.
              </span>
            </h1>

            {/* Subtitle / Intro quote */}
            <p className="text-sm sm:text-base text-[#6B6684] max-w-lg leading-relaxed font-normal">
              {PERSONAL_INFO.intro}
            </p>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <motion.a
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="#projects"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-xs font-bold tracking-wider uppercase bg-[#7C3AED] text-white shadow-[0_8px_25px_rgba(124,58,237,0.35)] hover:bg-[#6D28D9] transition-all whitespace-nowrap shrink-0"
              >
                <span>VIEW PORTFOLIO</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </motion.a>

              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleDownloadCv}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs font-bold tracking-wider uppercase bg-white border border-[#DDD6FE] text-[#1E1B2E] hover:bg-[#F3EEFF] hover:border-[#C4B5FD] shadow-xs transition-all whitespace-nowrap shrink-0 cursor-pointer"
              >
                {downloaded ? (
                  <>
                    <span>CV DOWNLOADED</span>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                  </>
                ) : (
                  <>
                    <span>DOWNLOAD CV</span>
                    <Download className="w-3.5 h-3.5 text-[#7C3AED]" />
                  </>
                )}
              </motion.button>

              <button
                type="button"
                onClick={() => setCvModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#6B6684] hover:text-[#7C3AED] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                aria-label="Preview CV"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Preview CV</span>
              </button>
            </div>
          </motion.div>

          {/* Right Column: Circular Lavender Backdrop with Cutout Portrait & Location Tag */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex justify-center lg:justify-end items-center relative"
          >
            {/* Subtle decorative grid dots in background */}
            <div
              aria-hidden="true"
              className="absolute -top-6 -right-6 w-36 h-36 opacity-30 pointer-events-none"
              style={{
                backgroundImage: 'radial-gradient(#8B5CF6 1.5px, transparent 1.5px)',
                backgroundSize: '12px 12px',
              }}
            />

            <div className="relative w-[340px] sm:w-[420px] lg:w-[460px] flex items-center justify-center">
              {/* Soft Lavender Backdrop Circle */}
              <div className="w-[320px] sm:w-[390px] h-[320px] sm:h-[390px] rounded-full bg-gradient-to-br from-[#EDE5FC] via-[#E2D6F8] to-[#D5C4F5] border border-[#DDD1F8]/80 shadow-[0_20px_60px_rgba(139,92,246,0.15)] flex items-end justify-center overflow-hidden relative">
                {/* Clean Transparent Cutout Portrait */}
                <img
                  src={PERSONAL_INFO.portraitImage}
                  alt="Urooj Fatima"
                  className="w-[90%] sm:w-[86%] h-auto object-contain object-bottom filter contrast-[1.02]"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* "Based in PAKISTAN" floating badge on the right */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.35 }}
                className="absolute -bottom-2 -right-2 sm:right-0 bg-white/95 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-[#EDE9FE] shadow-[0_10px_25px_rgba(139,92,246,0.12)] flex flex-col items-center text-center"
              >
                <span className="font-serif italic text-xs sm:text-sm text-[#7C3AED] leading-none mb-0.5">
                  Based in
                </span>
                <span className="font-display text-lg sm:text-xl font-bold tracking-widest text-[#2E1A68] uppercase leading-none">
                  PAKISTAN
                </span>
                <MapPin className="w-3.5 h-3.5 text-[#7C3AED] mt-1" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* CV Preview & Download Modal */}
      <CvModal isOpen={cvModalOpen} onClose={() => setCvModalOpen(false)} />
    </section>
  );
};
