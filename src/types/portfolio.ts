export interface Project {
  id: string;
  title: string;
  category: string;
  type: 'AI / ML' | 'Mobile' | 'Web' | 'All';
  description: string;
  fullDescription: string;
  technologies: string[];
  status?: string;
  githubUrl?: string;
  liveUrl?: string;
  image?: string;
  highlights: string[];
}

export interface ExpertiseItem {
  id: string;
  number: string;
  title: string;
  description: string;
  technologies: string[];
  details: string[];
  icon: string;
}

export interface TechItem {
  name: string;
  category: string;
  iconType: string;
  color?: string;
}

export interface ExperienceItem {
  title: string;
  organization: string;
  location?: string;
  period: string;
  roleType: string;
  points: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  gradeOrCgpa: string;
  period: string;
  details?: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  period?: string;
  verified: boolean;
}

export interface Certificate {
  id: number;
  title: string;
  issuer: string;
  year: string;
  category: string;
  image: string;
  isPlaceholder: boolean;
  verifyUrl?: string;
  credentialId?: string;
  originalPdf?: string;
}

