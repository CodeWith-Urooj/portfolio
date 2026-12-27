import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Download, FileText } from 'lucide-react';
import { downloadCvPdf } from '../utils/downloadCv';
import { CV_CONFIG } from '../data/portfolioData';

interface CvModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CvModal: React.FC<CvModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleDirectDownload = () => {
    void downloadCvPdf(CV_CONFIG.pdfPath, CV_CONFIG.downloadFileName);
  };

  const hasPreviewImages = CV_CONFIG.previewImages.length > 0;
  const pageCountLabel = hasPreviewImages
    ? ` · ${CV_CONFIG.previewImages.length} ${CV_CONFIG.previewImages.length === 1 ? 'PAGE' : 'PAGES'}`
    : '';

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cv-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/45 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl bg-white rounded-3xl border border-[#EDE9FE] shadow-[0_25px_60px_rgba(124,58,237,0.2)] p-5 sm:p-7 z-10 max-h-[92vh] flex flex-col overflow-hidden text-[#1E1B2E]"
          >
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-[#F1ECFC] shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#F3EEFF] border border-[#DDD6FE] flex items-center justify-center text-[#7C3AED]">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#7C3AED]">
                    CURRICULUM VITAE{pageCountLabel}
                  </span>
                  <h3
                    id="cv-modal-title"
                    className="font-display text-2xl sm:text-3xl text-[#1E1B2E] tracking-wide leading-none"
                  >
                    UROOJ FATIMA — RESUME
                  </h3>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-full text-[#6B6684] hover:text-[#1E1B2E] hover:bg-[#F3EEFF] transition-colors focus:outline-none"
                aria-label="Close CV preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Preview area: renders page images from CV_CONFIG, or direct PDF if empty */}
            <div className="flex-1 my-4 overflow-y-auto rounded-2xl border border-[#EDE9FE] bg-[#F4F0FD] p-3 sm:p-5 space-y-4">
              {hasPreviewImages ? (
                CV_CONFIG.previewImages.map((src, index) => (
                  <div
                    key={src}
                    className="bg-white rounded-xl shadow-sm border border-[#EDE9FE] overflow-hidden"
                  >
                    <img
                      src={src}
                      alt={`Urooj Fatima CV Page ${index + 1}`}
                      className="w-full h-auto block"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                ))
              ) : (
                <iframe
                  src={`${CV_CONFIG.pdfPath}#toolbar=1&navpanes=0`}
                  title="Urooj Fatima CV"
                  className="w-full h-[500px] sm:h-[580px] rounded-xl border-0 bg-white"
                />
              )}
            </div>

            {/* Footer Actions */}
            <div className="pt-3 border-t border-[#F1ECFC] flex flex-wrap items-center justify-between gap-3 shrink-0">
              <button
                type="button"
                onClick={handleDirectDownload}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#7C3AED] hover:bg-[#6D28D9] text-white transition-all shadow-xs whitespace-nowrap cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download PDF ({CV_CONFIG.downloadFileName})</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2 rounded-full text-xs font-bold tracking-wider uppercase border border-[#DDD6FE] text-[#6B6684] hover:text-[#1E1B2E] hover:bg-[#F8F6FD] transition-colors"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
