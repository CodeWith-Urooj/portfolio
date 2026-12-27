/**
 * =====================================================================
 *  PROJECTS LIST  ("Featured Works" section)
 * =====================================================================
 *  HOW TO ADD A NEW PROJECT:
 *  1. Save your screenshot/image in:  public/projects/my-project.png
 *  2. Copy the template below and paste it inside the `PROJECTS` array
 *     (put it at the top if you want it shown first!).
 *  3. Set `type` to 'Web', 'Mobile', or 'AI / ML' — filter tabs update
 *     AUTOMATICALLY based on the types in this list!
 *  4. If `type` is 'Web' and `liveUrl` + `image` are set, the screenshot
 *     automatically renders inside a clickable browser preview frame.
 *
 *  COPY-PASTE TEMPLATE:
 *  {
 *    id: 'my-new-project',
 *    title: 'My New Project Title',
 *    category: 'Web Development / Category',
 *    type: 'Web', // 'Web' | 'Mobile' | 'AI / ML'
 *    status: 'Live Website', // optional
 *    description: 'Short 1–2 line summary shown on the card.',
 *    fullDescription: 'Detailed description shown inside the Details popup.',
 *    technologies: ['React', 'Tailwind CSS', 'Node.js'],
 *    liveUrl: 'https://your-live-site.netlify.app/', // optional
 *    githubUrl: 'https://github.com/CodeWith-Urooj/repo', // optional
 *    image: '/projects/my-project.png', // optional
 *    highlights: [
 *      'Key feature or achievement 1',
 *      'Key feature or achievement 2',
 *    ],
 *  },
 * =====================================================================
 */

import { Project } from '../../types/portfolio';
import cyberguardPreview from '../../assets/images/project_cyberguard_preview_1793693205536.jpg';

export const PROJECTS: Project[] = [
  {
    id: 'cyberguard-mobile',
    title: 'CyberGuard Mobile',
    category: 'AI / Mobile Security / Final Year Project',
    type: 'Mobile',
    status: 'In Progress',
    description:
      'An Android mobile security and privacy monitoring application designed to identify potential security risks.',
    fullDescription:
      'CyberGuard Mobile is a comprehensive final-year Android security suite built by a team of three engineers. The application proactively monitors device communications and alerts users to unauthorized traffic or insecure connections. Urooj Fatima is responsible for engineering the Wi-Fi Security Checker and Network/Data Flow Monitoring modules.',
    technologies: ['Flutter', 'Kotlin', 'Firebase', 'Python'],
    githubUrl: 'https://github.com/uroojfatimaaftabkhan/CyberGuard-Mobile',
    image: cyberguardPreview,
    highlights: [
      'Developed real-time Wi-Fi Security Checker verifying encryption protocols and rogue AP detection.',
      'Engineered Network/Data Flow Monitoring telemetry to trace live inbound and outbound payload volumes.',
      'Integrated Firebase real-time alerts for critical device anomalies.',
      'Designed responsive Flutter screens ensuring seamless usability across varied Android devices.',
    ],
  },
  {
    id: 'gourmet-restaurant-web',
    title: 'Gourmet — Restaurant & Ordering Website',
    category: 'Web Development / Hospitality & E-Commerce',
    type: 'Web',
    status: 'Live Website',
    description:
      'Modern restaurant landing and online ordering web application featuring an appetizing hero showcase, interactive menu, chef specials, table reservation, and live cart.',
    fullDescription:
      'Designed and built a modern gourmet restaurant web experience hosted on Netlify. Features an engaging dark culinary hero banner, streamlined navigation across About, Menu, Specials, and Reservation sections, real-time cart item counter, and quick ordering CTAs.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI', 'Netlify'],
    liveUrl: 'https://urooj-fatima-restaurant.netlify.app/',
    image: '/assets/aistudio/image_cda509d8.png',
    highlights: [
      'High-conversion restaurant hero section with plated dish visual framing and dual CTAs.',
      'Interactive menu browsing, chef specials showcase, and integrated shopping cart counter.',
      'Dedicated table reservation workflow and fast mobile-responsive navigation.',
      'Deployed live on Netlify with crisp typography and optimized asset loading.',
    ],
  },
  {
    id: 'uroojtech-media-platform',
    title: 'UroojTech — AI & Technology Portal',
    category: 'Web Development / Tech & AI Publication',
    type: 'Web',
    status: 'Live Website',
    description:
      'Futuristic technology and AI editorial web platform covering Artificial Intelligence, Innovations, Gadgets, WebTech, Cybersecurity, and curated developer tools.',
    fullDescription:
      'Created UroojTech, a modern digital technology magazine and portal hosted at techwithuroojfatima.netlify.app. Structured with dedicated hubs across AI, Innovations, Gadgets, WebTech, Cybersecurity, and Developer Tools in a sleek dark-violet aesthetic.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Editorial UI', 'Netlify'],
    liveUrl: 'https://techwithuroojfatima.netlify.app/',
    image: '/assets/aistudio/image_49ad770d.png',
    highlights: [
      'Futuristic AI-themed editorial hero visual paired with crisp readable typography.',
      'Multi-category navigation spanning AI, Innovations, Gadgets, WebTech, and Cybersecurity.',
      'Curated Tools and Posts architecture built for rapid discovery across tech domains.',
      'Deployed live on Netlify with responsive desktop and mobile viewports.',
    ],
  },
  {
    id: 'muet-science-tech-park',
    title: 'MUET Science & Technology Park Website',
    category: 'Web Development / Institutional',
    type: 'Web',
    status: 'Live Website',
    description:
      'Contributed to the Science and Technology Park website at Mehran University of Engineering and Technology, working on website structure, frontend implementation, and content organization.',
    fullDescription:
      'Official web portal for the Science and Technology Park (STP) at Mehran University of Engineering and Technology (MUET), Jamshoro. Collaborated within an engineering team to structure information architecture, implement responsive frontend templates, organize incubator listings, and fulfill university stakeholder requirements.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
    liveUrl: 'https://stp.muet.edu.pk/',
    image: '/assets/aistudio/image_d148eaf6.png',
    highlights: [
      'Designed responsive page layouts adhering to institutional branding standards.',
      'Structured technical incubator documentation, program offerings, and news updates.',
      'Optimized load performance and multi-device navigation hierarchy.',
      'Worked closely with university stakeholders to translate functional requirements.',
    ],
  },
];
