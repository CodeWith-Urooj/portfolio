import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Statistics } from './components/Statistics';
import { Expertise } from './components/Expertise';
import { ToolsAndProcess } from './components/ToolsAndProcess';
import { FeaturedProjects } from './components/FeaturedProjects';
import { CertificateGallery } from './components/CertificateGallery';
import { AboutSection } from './components/AboutSection';
import { ExperienceEducation } from './components/ExperienceEducation';
import { Certifications } from './components/Certifications';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'expertise', 'projects', 'certifications', 'experience', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="min-h-screen bg-[#F8F6FD] text-[#1E1B2E] font-sans antialiased selection:bg-[#DDD1F8] selection:text-[#5B21B6] relative overflow-x-hidden"
    >
      {/* Top Navigation */}
      <Navbar activeSection={activeSection} />

      {/* Main Content Sections */}
      <main id="main-content">
        <Hero />
        <Statistics />
        <Expertise />
        <ToolsAndProcess />
        <FeaturedProjects />
        <CertificateGallery />
        <AboutSection />
        <ExperienceEducation />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />
    </motion.div>
  );
}
