/**
 * =====================================================================
 *  CERTIFICATES GALLERY  ("My Certifications" section)
 * =====================================================================
 *  HOW TO ADD A NEW CERTIFICATE:
 *  1. Save the certificate image (JPG/PNG) in:
 *       public/certificates/cert_my_course.jpg
 *  2. (Optional) If you also have the original PDF, save it in:
 *       public/certificates/cert_my_course.pdf
 *  3. Copy the template below and paste it inside `CERTIFICATES`
 *     (use the next unique `id` number, e.g. 11, 12, ...).
 *  4. Category filter tabs update AUTOMATICALLY from the `category` values!
 *
 *  COPY-PASTE TEMPLATE:
 *  {
 *    id: 11,
 *    title: 'Certificate Title',
 *    issuer: 'Issuing Organization',
 *    year: 'Month Year',
 *    category: 'Artificial Intelligence', // or any existing/new category
 *    image: '/certificates/cert_my_course.jpg',
 *    isPlaceholder: false,
 *    verifyUrl: 'https://verify-link.com/...', // optional
 *    credentialId: 'ABC-12345', // optional
 *    originalPdf: '/certificates/cert_my_course.pdf', // optional
 *  },
 * =====================================================================
 */

import { CertificationItem, Certificate } from '../../types/portfolio';

export const CERTIFICATES: Certificate[] = [
  {
    id: 1,
    title: 'Google AI Professional Certificate',
    issuer: 'Google & Coursera',
    year: 'July 2026',
    category: 'Artificial Intelligence',
    image: '/certificates/cert_google_ai.jpg',
    isPlaceholder: false,
    verifyUrl: 'https://coursera.org/verify/professional-cert/9A75JCRX43EH',
    credentialId: '9A75JCRX43EH',
    originalPdf: '/assets/aistudio/Google_AI_c3b6e997.pdf',
  },
  {
    id: 2,
    title: 'ISPR Internship Program Certificate',
    issuer: 'Inter Services Public Relations (ISPR)',
    year: '29 July 2026 – 4 Sep 2026',
    category: 'Technology Programs',
    image: '/certificates/cert_ispr.jpg',
    isPlaceholder: false,
    credentialId: 'No. 5213 (DG ISPR Lt. Gen. Ahmed Sharif Chaudhry)',
    originalPdf: '/assets/aistudio/ISPR_Certificate_3eabfe3a.jpg',
  },
  {
    id: 3,
    title: '10Pearls Shine Virtual Internship — Data Sciences',
    issuer: '10Pearls',
    year: '13 July 2026 – 22 Oct 2026',
    category: 'Data Science',
    image: '/certificates/cert_10pearls.jpg',
    isPlaceholder: false,
    originalPdf: '/assets/aistudio/Urooj_Fatima_certificate_Pearls__825787e1.pdf',
  },
  {
    id: 4,
    title: 'Data Science Internship Certificate of Completion',
    issuer: 'Technify (PSEB / Tech Destination Pakistan)',
    year: '01 June 2026 – 31 July 2026',
    category: 'Data Science',
    image: '/certificates/cert_technify.jpg',
    isPlaceholder: false,
    credentialId: 'TECH-INT-2025-0281',
    originalPdf: '/assets/aistudio/Technify_Certificate_1f5d7eba.jpg',
  },
  {
    id: 5,
    title: 'WordPress Designer Internship Certificate',
    issuer: 'MUET Alumni Development Cell, Jamshoro',
    year: 'July 2024 – September 2024',
    category: 'WordPress Development',
    image: '/certificates/cert_muet_wordpress.jpg',
    isPlaceholder: false,
    credentialId: 'CDT/2024/B5/05 (Science & Technology Park)',
    originalPdf: '/assets/aistudio/MUET_Alumni_Wordpress_Certificate_7e5ed29b.jpeg',
  },
  {
    id: 6,
    title: 'App Development Remote Internship Program',
    issuer: 'Qwetrum Technologies',
    year: '01 June 2026 – 30 June 2026',
    category: 'Technology Programs',
    image: '/certificates/cert_qwetrum.jpg',
    isPlaceholder: false,
    originalPdf: '/assets/aistudio/QWETRUM_technology_Certificate_1ed38c48.pdf',
  },
  {
    id: 7,
    title: 'Front End Web Development with React JS & JavaScript',
    issuer: 'DevTown, GDSC KIIT & AWS Community Builders',
    year: '2026',
    category: 'Frontend Development',
    image: '/certificates/cert_frontend_react.jpg',
    isPlaceholder: false,
    verifyUrl: 'https://cert.devtown.in.tech/verify/ZtdSFp',
    credentialId: 'ZtdSFp',
    originalPdf: '/assets/aistudio/Frontend_Dev__28a95094.pdf',
  },
  {
    id: 8,
    title: 'Backend Web Development using JavaScript, Node.js & Express',
    issuer: 'Microsoft Learn Student Ambassadors & DevTown',
    year: '2026',
    category: 'Backend Development',
    image: '/certificates/cert_backend_node.jpg',
    isPlaceholder: false,
    verifyUrl: 'https://cert.devtown.in.tech/verify/1SdkB9',
    credentialId: '1SdkB9',
    originalPdf: '/assets/aistudio/Backend_38339785.pdf',
  },
  {
    id: 9,
    title: 'Python and Artificial Intelligence Bootcamp',
    issuer: 'Microsoft Learn Student Ambassadors & DevTown',
    year: 'July 2023',
    category: 'Artificial Intelligence',
    image: '/certificates/cert_python_ai.jpg',
    isPlaceholder: false,
    verifyUrl: 'https://cert.devtown.in.tech/verify/Z2bstNE',
    credentialId: 'Z2bstNE',
    originalPdf: '/assets/aistudio/Python_and_AI_a15374c0.pdf',
  },
  {
    id: 10,
    title: 'Python from A to Z Bootcamp',
    issuer: 'DevTown, MLSA KIIT, GDSC & AWS Community Builders',
    year: 'August 2023',
    category: 'Artificial Intelligence',
    image: '/certificates/cert_python_az.jpg',
    isPlaceholder: false,
    verifyUrl: 'https://cert.devtown.in.tech/verify/ZOBiuw',
    credentialId: 'ZOBiuw',
    originalPdf: '/assets/aistudio/Python_A_to_Z_405573fb.pdf',
  },
];

/** Optional text-only summary list (kept for reference / Certifications.tsx) */
export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Google AI Professional Certificate (7 Courses)',
    issuer: 'Google & Coursera',
    period: 'July 2026',
    verified: true,
  },
  {
    title: 'ISPR Internship Program Certificate (No. 5213)',
    issuer: 'Inter Services Public Relations',
    period: 'July – Sep 2026',
    verified: true,
  },
  {
    title: '10Pearls Shine Data Sciences Program',
    issuer: '10Pearls',
    period: 'July – Oct 2026',
    verified: true,
  },
  {
    title: 'Data Science Internship Completion (PSEB)',
    issuer: 'Technify',
    period: 'June – July 2026',
    verified: true,
  },
  {
    title: 'WordPress Designer Internship',
    issuer: 'MUET Jamshoro',
    period: 'July – Sep 2024',
    verified: true,
  },
  {
    title: 'App Development Remote Internship',
    issuer: 'Qwetrum Technologies',
    period: 'June 2026',
    verified: true,
  },
  {
    title: 'Frontend Web Development (React & JS)',
    issuer: 'DevTown & GDSC KIIT',
    period: '2026',
    verified: true,
  },
  {
    title: 'Backend Web Development (Node.js & Express)',
    issuer: 'Microsoft Learn Student Ambassadors & DevTown',
    period: '2026',
    verified: true,
  },
];
