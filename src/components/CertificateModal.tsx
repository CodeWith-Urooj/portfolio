import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Building2, ExternalLink, ShieldCheck, Download, Award } from 'lucide-react';
import { Certificate } from '../types/portfolio';

interface CertificateModalProps {
  certificate: Certificate | null;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({ certificate, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (certificate) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [certificate, onClose]);

  return (
    <AnimatePresence>
      {certificate && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl bg-white rounded-3xl border border-[#EDE9FE] shadow-[0_25px_60px_rgba(124,58,237,0.18)] p-5 sm:p-8 my-6 z-10 max-h-[92vh] flex flex-col overflow-hidden text-[#1E1B2E]"
          >
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-[#F1ECFC] shrink-0">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#7C3AED]">
                    {certificate.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                    <ShieldCheck className="w-3 h-3" /> Verified Certificate
                  </span>
                </div>
                <h3
                  id="certificate-modal-title"
                  className="font-display text-2xl sm:text-3xl text-[#1E1B2E] tracking-wide mt-1"
                >
                  {certificate.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-full text-[#6B6684] hover:text-[#1E1B2E] hover:bg-[#F3EEFF] transition-colors focus:outline-none"
                aria-label="Close certificate preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="overflow-y-auto pr-1 space-y-6 pt-4 flex-1">
              {/* Document / Image Viewer */}
              <div className="relative rounded-2xl overflow-hidden border border-[#EDE9FE] bg-[#F8F6FD] min-h-[300px] flex items-center justify-center p-2">
                <img
                  src={certificate.image}
                  alt={certificate.title}
                  className="max-h-[500px] w-auto mx-auto object-contain rounded-lg shadow-xs"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Certificate Metadata Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-[#F8F6FD] border border-[#EDE9FE] text-xs">
                <div className="flex items-start gap-2.5">
                  <Building2 className="w-4 h-4 text-[#7C3AED] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[#6B6684] block font-medium">Issuing Organization</span>
                    <span className="font-semibold text-[#1E1B2E]">{certificate.issuer}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Calendar className="w-4 h-4 text-[#7C3AED] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[#6B6684] block font-medium">Timeline / Date</span>
                    <span className="font-semibold text-[#1E1B2E]">{certificate.year}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Award className="w-4 h-4 text-[#7C3AED] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[#6B6684] block font-medium">Credential Info</span>
                    <span className="font-semibold text-[#1E1B2E]">{certificate.credentialId || 'Verified Record'}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="pt-4 border-t border-[#F1ECFC] flex items-center justify-between gap-3 shrink-0 mt-4">
              <div className="flex items-center gap-2">
                {certificate.originalPdf && (
                  <a
                    href={certificate.originalPdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#2E1A68] hover:bg-[#7C3AED] text-white transition-all shadow-xs"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Original PDF</span>
                  </a>
                )}
                {certificate.verifyUrl && (
                  <a
                    href={certificate.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#F3EEFF] text-[#7C3AED] hover:bg-[#EDE5FC] border border-[#DDD6FE] transition-all"
                  >
                    <span>Verify Online</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>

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
