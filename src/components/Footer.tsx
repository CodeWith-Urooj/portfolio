import React from 'react';
import { motion } from 'motion/react';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 border-t border-[#EDE9FE] bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo & Tagline */}
          <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
            <span className="font-display text-2xl tracking-widest text-[#1E1B2E]">
              UROOJ<span className="text-[#7C3AED]">.</span>
            </span>
            <span className="hidden sm:inline-block text-[#DDD6FE]">|</span>
            <span className="text-xs text-[#6B6684]">
              AI Agent Developer · Designing & Engineering Intelligent Systems.
            </span>
          </div>

          {/* Social Links & Back to Top */}
          <div className="flex items-center gap-4">
            <motion.a
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.9 }}
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-full text-[#6B6684] hover:text-[#7C3AED] hover:bg-[#F3EEFF] border border-[#EDE9FE] transition-colors"
              aria-label="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.9 }}
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-full text-[#6B6684] hover:text-[#7C3AED] hover:bg-[#F3EEFF] border border-[#EDE9FE] transition-colors"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.9 }}
              href={`mailto:${PERSONAL_INFO.email}`}
              className="p-2.5 rounded-full text-[#6B6684] hover:text-[#7C3AED] hover:bg-[#F3EEFF] border border-[#EDE9FE] transition-colors"
              aria-label="Email Urooj Fatima"
            >
              <Mail className="w-4 h-4" />
            </motion.a>

            <button
              type="button"
              onClick={scrollToTop}
              className="p-2.5 rounded-full bg-[#F3EEFF] text-[#7C3AED] hover:bg-[#2E1A68] hover:text-white transition-colors ml-2"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[#F1ECFC] text-center text-xs text-[#6B6684]">
          <p>© {new Date().getFullYear()} Urooj Fatima. Built with modern React & Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  );
};
