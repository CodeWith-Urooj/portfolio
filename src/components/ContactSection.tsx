import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Github, Linkedin, Send, CheckCircle2, AlertCircle, Copy, Check, ArrowUpRight, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = 'Please provide your name.';
    if (!formData.email.trim()) {
      errs.email = 'Please provide your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Please provide a valid email format.';
    }
    if (!formData.subject.trim()) errs.subject = 'Please provide a subject.';
    if (!formData.message.trim()) {
      errs.message = 'Please provide a message.';
    } else if (formData.message.trim().length < 10) {
      errs.message = 'Message should be at least 10 characters.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 800);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const mailtoUrl = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
    formData.subject || 'Portfolio Inquiry'
  )}&body=${encodeURIComponent(
    `Hello Urooj,\n\nName: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
  )}`;

  return (
    <section id="contact" className="py-16 sm:py-24 relative bg-[#F8F6FD]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Callout Banner matching reference screenshot: "LET'S CREATE SOMETHING EXTRAORDINARY" */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 bg-gradient-to-r from-[#EDE5FC] via-[#E2D6F8] to-[#DDD1F8] border border-[#DDD6FE] rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xs relative overflow-hidden"
        >
          <div className="relative z-10 text-center md:text-left">
            <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#7C3AED] block mb-1">
              OPEN FOR COLLABORATION
            </span>
            <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#1E1B2E] tracking-tight leading-none mb-2">
              LET&apos;S CREATE SOMETHING EXTRAORDINARY.
            </h3>
            <p className="text-xs sm:text-sm text-[#6B6684] max-w-lg">
              I&apos;m available for freelance projects, AI initiatives, research partnerships, and full-time opportunities.
            </p>
          </div>

          <div className="relative z-10 shrink-0">
            <motion.a
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href={`mailto:${PERSONAL_INFO.email}`}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-xs font-bold tracking-wider uppercase bg-[#2E1A68] hover:bg-[#7C3AED] text-white shadow-xs transition-all"
            >
              <Mail className="w-4 h-4" />
              <span>SEND DIRECT EMAIL</span>
            </motion.a>
          </div>
        </motion.div>

        {/* Contact Container with Form and Direct Info */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Info */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div>
              <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#7C3AED] block mb-2">
                GET IN TOUCH
              </span>
              <h2 className="font-display text-4xl sm:text-5xl text-[#1E1B2E] tracking-tight leading-none mb-3">
                LET&apos;S TALK ABOUT YOUR NEXT PROJECT.
              </h2>
              <p className="text-sm text-[#6B6684] leading-relaxed">
                Whether you have an autonomous AI agent in mind, a data science pipeline to train, or a web/mobile product to launch, feel free to reach out.
              </p>
            </div>

            {/* Direct Email Card */}
            <div className="bg-white rounded-3xl border border-[#EDE9FE] p-5 flex items-center justify-between gap-3 shadow-xs">
              <div className="flex items-center gap-3 overflow-hidden">
                <div className="w-11 h-11 rounded-2xl bg-[#F3EEFF] border border-[#DDD6FE] flex items-center justify-center text-[#7C3AED] shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="truncate">
                  <span className="text-[10px] font-mono uppercase font-bold text-[#6B6684] block">
                    Direct Email
                  </span>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="text-xs sm:text-sm font-bold text-[#1E1B2E] hover:text-[#7C3AED] transition-colors truncate block"
                  >
                    {PERSONAL_INFO.email}
                  </a>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                type="button"
                onClick={handleCopyEmail}
                className="p-2.5 rounded-xl text-[#6B6684] hover:text-[#1E1B2E] hover:bg-[#F3EEFF] transition-colors shrink-0"
                title="Copy Email"
                aria-label="Copy Email"
              >
                {copiedEmail ? (
                  <Check className="w-4 h-4 text-emerald-600" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </motion.button>
            </div>

            {/* Social Profiles */}
            <div className="grid grid-cols-2 gap-3">
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noreferrer"
                className="bg-white rounded-2xl border border-[#EDE9FE] p-4 flex items-center justify-between hover:border-[#C4B5FD] shadow-2xs transition-all group"
              >
                <div className="flex items-center gap-2.5">
                  <Linkedin className="w-4 h-4 text-[#7C3AED]" />
                  <span className="text-xs font-bold text-[#1E1B2E]">LinkedIn</span>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#6B6684] group-hover:text-[#7C3AED] transition-colors" />
              </motion.a>

              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noreferrer"
                className="bg-white rounded-2xl border border-[#EDE9FE] p-4 flex items-center justify-between hover:border-[#C4B5FD] shadow-2xs transition-all group"
              >
                <div className="flex items-center gap-2.5">
                  <Github className="w-4 h-4 text-[#7C3AED]" />
                  <span className="text-xs font-bold text-[#1E1B2E]">GitHub</span>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#6B6684] group-hover:text-[#7C3AED] transition-colors" />
              </motion.a>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-[#EDE9FE] p-6 sm:p-8 shadow-[0_15px_40px_rgba(139,92,246,0.06)]">
            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-10 text-center flex flex-col items-center justify-center space-y-4"
              >
                <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-display text-3xl text-[#1E1B2E]">
                  MESSAGE PREPARED!
                </h3>
                <p className="text-xs sm:text-sm text-[#6B6684] max-w-sm">
                  Thank you for reaching out, <strong>{formData.name}</strong>. You can also send this
                  directly to my inbox via your preferred mail client below.
                </p>
                <div className="pt-2 flex flex-wrap gap-3 justify-center">
                  <motion.a
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    href={mailtoUrl}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#7C3AED] text-white shadow-xs hover:bg-[#6D28D9] transition-colors"
                  >
                    <span>Open in Mail Client</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </motion.a>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="button"
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData({ name: '', email: '', subject: '', message: '' });
                    }}
                    className="px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider bg-white border border-[#DDD6FE] text-[#6B6684] hover:text-[#1E1B2E] transition-colors"
                  >
                    Send Another Note
                  </motion.button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div>
                    <label className="block text-xs font-mono font-bold uppercase tracking-wider text-[#1E1B2E] mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      placeholder="e.g. Sarah Jenkins"
                      className={`w-full px-4 py-2.5 text-xs rounded-xl border bg-[#F8F6FD] text-[#1E1B2E] placeholder-[#9D9AA8] focus:outline-none transition-colors ${
                        errors.name
                          ? 'border-red-500 ring-1 ring-red-500'
                          : 'border-[#EDE9FE] focus:border-[#7C3AED]'
                      }`}
                    />
                    {errors.name && (
                      <p className="text-[11px] text-red-600 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-xs font-mono font-bold uppercase tracking-wider text-[#1E1B2E] mb-1.5">
                      Your Email *
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder="e.g. sarah@example.com"
                      className={`w-full px-4 py-2.5 text-xs rounded-xl border bg-[#F8F6FD] text-[#1E1B2E] placeholder-[#9D9AA8] focus:outline-none transition-colors ${
                        errors.email
                          ? 'border-red-500 ring-1 ring-red-500'
                          : 'border-[#EDE9FE] focus:border-[#7C3AED]'
                      }`}
                    />
                    {errors.email && (
                      <p className="text-[11px] text-red-600 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label className="block text-xs font-mono font-bold uppercase tracking-wider text-[#1E1B2E] mb-1.5">
                    Subject *
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    placeholder="e.g. AI Agent Collaboration or Project Inquiry"
                    className={`w-full px-4 py-2.5 text-xs rounded-xl border bg-[#F8F6FD] text-[#1E1B2E] placeholder-[#9D9AA8] focus:outline-none transition-colors ${
                      errors.subject
                        ? 'border-red-500 ring-1 ring-red-500'
                        : 'border-[#EDE9FE] focus:border-[#7C3AED]'
                    }`}
                  />
                  {errors.subject && (
                    <p className="text-[11px] text-red-600 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> {errors.subject}
                    </p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-mono font-bold uppercase tracking-wider text-[#1E1B2E] mb-1.5">
                    Message *
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder="Share details about your idea, timeline, or engineering opportunity..."
                    className={`w-full px-4 py-2.5 text-xs rounded-xl border bg-[#F8F6FD] text-[#1E1B2E] placeholder-[#9D9AA8] focus:outline-none transition-colors resize-none ${
                      errors.message
                        ? 'border-red-500 ring-1 ring-red-500'
                        : 'border-[#EDE9FE] focus:border-[#7C3AED]'
                    }`}
                  />
                  {errors.message && (
                    <p className="text-[11px] text-red-600 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> {errors.message}
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full text-xs font-bold uppercase tracking-wider bg-[#7C3AED] hover:bg-[#6D28D9] text-white shadow-xs transition-colors disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span>Processing...</span>
                    ) : (
                      <>
                        <span>SEND MESSAGE</span>
                        <Send className="w-3.5 h-3.5" />
                      </>
                    )}
                  </motion.button>

                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="text-xs text-[#6B6684] hover:text-[#7C3AED] transition-colors underline underline-offset-4"
                  >
                    Or send directly via email
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
