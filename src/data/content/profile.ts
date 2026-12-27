/**
 * =====================================================================
 *  PROFILE, CV, STATS, EXPERTISE & PROCESS
 * =====================================================================
 *  Update your personal details, bio, social links, CV/Resume files,
 *  stats bar, expertise cards, or process steps in this file.
 *
 *  HOW TO UPDATE YOUR CV / RESUME:
 *  1. Replace the file:  public/cv/Urooj_Fatima_CV.pdf
 *     (Keep the exact same filename "Urooj_Fatima_CV.pdf", OR change
 *      `pdfPath` below if you use a different filename.)
 *  2. For the in-page "Preview CV" popup:
 *     - Option A: Replace `public/cv/cv_page_1.png` and `cv_page_2.png`
 *       with PNG images of your new CV pages (add more if 3+ pages).
 *     - Option B: Set `previewImages: []` below to show the PDF directly.
 *  3. Note: `src/data/cvPdfBase64.ts` is only an offline/sandbox fallback.
 *     If a new real PDF exists at `public/cv/Urooj_Fatima_CV.pdf`,
 *     the Download CV button automatically downloads the new PDF!
 * =====================================================================
 */

import { ExpertiseItem } from '../../types/portfolio';

export const CV_CONFIG = {
  /** Folder: public/cv/Urooj_Fatima_CV.pdf */
  pdfPath: '/cv/Urooj_Fatima_CV.pdf',
  /** Filename the visitor gets when clicking "Download CV" */
  downloadFileName: 'Urooj_Fatima_CV.pdf',
  /**
   * Optional high-res page previews for the "Preview CV" modal.
   * Leave empty (`[]`) to display the PDF file directly inside the modal.
   */
  previewImages: [],
};

export const PERSONAL_INFO = {
  name: 'Urooj Fatima',
  shortName: 'UROOJ.',
  tagline: 'AI Agent Developer | AI & Automation | Data Science | Web & Mobile Application Development',
  heroKicker: "HELLO, I'M UROOJ FATIMA",
  heroHeading: 'BUILDING INTELLIGENT DIGITAL EXPERIENCES.',
  intro:
    'AI Agent Developer crafting intelligent solutions through AI, automation, data science, and modern software development.',
  aboutBio:
    "I'm Urooj Fatima, an Information Technology student passionate about artificial intelligence, intelligent automation, and software development. My journey combines academic learning with practical project development. I enjoy exploring how AI can solve real problems while also building functional web and mobile applications. I believe in continuous learning, experimentation, and turning ideas into meaningful digital products.",
  location: 'Pakistan',
  email: 'uroojfatima.developer@gmail.com',
  github: 'https://github.com/CodeWith-Urooj',
  linkedin: 'https://linkedin.com/in/urooj-fatima-067773286',
  /** Points to CV_CONFIG.pdfPath — update your CV in `public/cv/` */
  cvPdfPath: CV_CONFIG.pdfPath,
  /** To change portrait, replace `public/urooj_cutout_clean.png` */
  portraitImage: '/urooj_cutout_clean.png',
  highlights: [
    'AI & Automation Enthusiast',
    'Full-Stack & Mobile Development',
    'Continuous Learner & Builder',
  ],
};

/** 4-column stats bar below the hero section */
export const STATISTICS = [
  {
    value: '3.80/4.00',
    label: 'Academic CGPA',
    subtext: 'University of Sindh — BS IT',
    icon: 'GraduationCap',
  },
  {
    value: '4+',
    label: 'Development Areas',
    subtext: 'AI Agents, Data Science, Web, Mobile',
    icon: 'Layers',
  },
  {
    value: '5+',
    label: 'Core Frameworks',
    subtext: 'Python, Flutter, Firebase, Node, Sklearn',
    icon: 'Cpu',
  },
  {
    value: '3',
    label: 'Major Project Categories',
    subtext: 'Security AI, Enterprise Mobile, Machine Learning',
    icon: 'FolderCheck',
  },
];

/** "My Expertise" cards */
export const EXPERTISE: ExpertiseItem[] = [
  {
    id: 'ai-agents',
    number: '01',
    title: 'AI & AGENT DEVELOPMENT',
    description:
      'Building intelligent AI-powered applications, exploring LLMs, Transformer architectures, AI agents, prompt engineering, and workflow automation.',
    technologies: ['Python', 'LLMs', 'AI Agents', 'Machine Learning', 'Deep Learning'],
    details: [
      'Design of autonomous task execution agents and multi-step reasoning workflows.',
      'Fine-tuning prompt engineering pipelines and API orchestration with LLMs.',
      'Implementation of domain-specific automation systems with structured outputs.',
      'Integration of Transformer models and conversational reasoning loops.',
    ],
    icon: 'Bot',
  },
  {
    id: 'data-science',
    number: '02',
    title: 'DATA SCIENCE & MACHINE LEARNING',
    description:
      'Transforming raw data into meaningful insights through data processing, analysis, visualization, and machine learning models.',
    technologies: ['Python', 'NumPy', 'Pandas', 'Scikit-learn', 'Matplotlib'],
    details: [
      'Supervised and unsupervised model training, classification, and regression.',
      'Feature engineering, outlier detection, data cleansing, and EDA workflows.',
      'Performance evaluation using ROC-AUC, precision-recall, and cross-validation.',
      'Publication-grade exploratory visual analytics with Matplotlib and Seaborn.',
    ],
    icon: 'BarChart3',
  },
  {
    id: 'web-dev',
    number: '03',
    title: 'WEB DEVELOPMENT',
    description:
      'Developing responsive digital experiences and functional web applications with modern frontend and backend technologies.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'WordPress', 'SQL'],
    details: [
      'Clean modular frontend architecture with responsive mobile-first layouts.',
      'Backend REST API endpoints, routing, and database persistence in Node.js & SQL.',
      'Content management, academic portals, and institutional website integration.',
      'Semantic SEO markup, accessibility standards, and performant asset loading.',
    ],
    icon: 'Globe',
  },
  {
    id: 'mobile-dev',
    number: '04',
    title: 'MOBILE APPLICATION DEVELOPMENT',
    description:
      'Creating practical mobile applications with Flutter, Dart, Firebase integration, and local database solutions.',
    technologies: ['Flutter', 'Dart', 'Firebase', 'SQLite', 'Cloud Firestore'],
    details: [
      'Cross-platform responsive Android and iOS UI architecture with Flutter.',
      'Offline-first synchronization using local SQLite and Cloud Firestore.',
      'Role-based access control (Admin, Viewer) and device permission handling.',
      'Hardware and network integrations including Wi-Fi telemetry and Bluetooth.',
    ],
    icon: 'Smartphone',
  },
];

/** "My Process" timeline steps */
export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'DISCOVER',
    description: 'Understanding the problem, defining requirements, and exploring possible solutions.',
    highlight: 'Requirement Analysis & Solution Scoping',
  },
  {
    step: '02',
    title: 'DESIGN',
    description: 'Planning system architecture, application structure, and user experience.',
    highlight: 'Architecture & Interface Wireframing',
  },
  {
    step: '03',
    title: 'DEVELOP',
    description: 'Building functional applications using modern development tools and technologies.',
    highlight: 'Clean Code, Testing & Implementation',
  },
  {
    step: '04',
    title: 'DELIVER',
    description: 'Testing, refining, and preparing reliable solutions for real-world use.',
    highlight: 'Deployment, Polish & Performance Verification',
  },
];
