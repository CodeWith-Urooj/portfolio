/**
 * =====================================================================
 *  EXPERIENCE & EDUCATION  ("Career Journey" section)
 * =====================================================================
 *  HOW TO ADD A NEW INTERNSHIP / JOB:
 *  Paste this template at the top (or bottom) of `EXPERIENCES`:
 *  {
 *    title: 'Role Title',
 *    organization: 'Company Name',
 *    location: 'Remote / City', // optional
 *    period: 'Month Year – Month Year',
 *    roleType: 'Internship', // or 'Full-time', 'Freelance', etc.
 *    points: [
 *      'What you built or achieved 1.',
 *      'What you built or achieved 2.',
 *    ],
 *  },
 *
 *  HOW TO ADD A NEW DEGREE / EDUCATION ENTRY:
 *  Paste this template inside `EDUCATION`:
 *  {
 *    degree: 'Degree Name',
 *    institution: 'University / College Name',
 *    gradeOrCgpa: 'CGPA 3.80 / 4.00',
 *    period: '2023 – 2027',
 *    details: 'Optional short summary of focus areas.',
 *  },
 * =====================================================================
 */

import { ExperienceItem, EducationItem } from '../../types/portfolio';

export const EXPERIENCES: ExperienceItem[] = [
  {
    title: 'Intern',
    organization: 'Inter-Services Public Relations (ISPR)',
    period: '29 July 2026 – 4 September 2026',
    roleType: 'Professional Internship',
    points: [
      'Completed an intensive internship program focused on strategic communication, organizational awareness, and institutional workflows.',
      'Built advanced communication, presentation, and media awareness skills with exposure to responsible information sharing.',
      'Practiced critical thinking, data verification, team collaboration, and time-critical project execution.',
    ],
  },
  {
    title: 'Data Science Intern',
    organization: '10Pearls',
    period: '13 July 2026 – 22 October 2026',
    roleType: 'Data Sciences Internship',
    points: [
      'Completed the 10Pearls Shine Virtual Internship Program in the domain of Data Sciences.',
      'Engaged with exploratory data analysis, dataset preprocessing, statistical evaluation, and predictive modeling pipelines.',
      'Worked with industry-standard data processing libraries and collaborated with engineering teams on data-driven solutions.',
    ],
  },
  {
    title: 'Data Science Intern',
    organization: 'Technify',
    period: '01 June 2026 – 31 July 2026',
    roleType: 'PSEB Certified Internship',
    points: [
      'Served as a Data Science Intern (Ref: TECH-INT-2025-0281) actively participating in collection, analysis, and interpretation of structured data.',
      'Demonstrated proficiency in Python, Pandas, NumPy, Matplotlib, Seaborn, and scikit-learn for model building and exploratory analysis.',
      'Engineered data cleansing pipelines, trained predictive models, and presented analytical findings to support data-driven decision making.',
    ],
  },
  {
    title: 'WordPress Designer & Developer',
    organization: 'MUET Alumni Development Cell, MUET Jamshoro',
    period: 'July 2024 – September 2024',
    roleType: 'Web Development',
    points: [
      'Completed a 3-month internship (Ref: CDT/2024/B5/05) as WordPress Designer at MUET Alumni Development Cell.',
      'Contributed to the Science & Technology Park website (stp.muet.edu.pk) and institutional portals as part of the engineering team.',
      'Implemented site architecture, responsive page layouts, incubator profiles, and stakeholder requirements.',
    ],
  },
  {
    title: 'App Development Remote Intern',
    organization: 'Qwetrum Technologies',
    period: '01 June 2026 – 30 June 2026',
    roleType: 'Mobile App Engineering',
    points: [
      'Successfully completed the Remote Internship Program in App Development (June 2026 Cohort).',
      'Contributed to mobile user interfaces, application modules, and component integration.',
    ],
  },
  {
    title: 'Website Developer / Dashboard Contributor',
    organization: 'Technical Incubation Center',
    period: 'Contributor',
    roleType: 'Web & UI Contributor',
    points: [
      'Contributed to internal portal dashboard features, user interface components, and digital resources for startup incubation.',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'BS Information Technology',
    institution: 'University of Sindh',
    gradeOrCgpa: 'CGPA 3.80 / 4.00',
    period: 'Final-year Student',
    details: 'Focused on AI agent development, machine learning, data structures, database architecture, and mobile engineering.',
  },
  {
    degree: 'Intermediate, Pre-Medical',
    institution: 'Workers Intermediate College',
    gradeOrCgpa: 'Grade A+',
    period: 'Higher Secondary',
    details: 'Strong analytical foundation in natural sciences, problem solving, and rigorous academic coursework.',
  },
  {
    degree: 'Matriculation',
    institution: 'Secondary Education',
    gradeOrCgpa: 'Grade A+',
    period: 'Secondary School',
    details: 'Graduated with high distinction, fostering early interest in computing and technology.',
  },
];
