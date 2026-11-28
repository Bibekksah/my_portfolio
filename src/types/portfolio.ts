export interface Project {
  id: string;
  slug: string;
  title: string;
  category: string;
  featured: boolean;
  shortDescription: string;
  problemStatement: string;
  objectives: string[];
  technicalApproach: string;
  architectureDiagram?: string;
  architectureSteps: { step: string; title: string; description: string }[];
  technologies: string[];
  implementationDetails: string[];
  resultsAndMetrics: string[];
  challengesAndLearnings: string[];
  githubUrl: string;
  liveUrl?: string;
  image?: string;
  workflowPdf?: string;
  status: 'In Active R&D' | 'Production Deployed' | 'Completed' | 'Research Prototype';
}

export interface SkillCategory {
  title: string;
  description: string;
  skills: {
    name: string;
    level: 'Core Expertise' | 'Production Deployed' | 'Applied Research' | 'Active Exploration';
    highlight?: boolean;
  }[];
}

export interface TimelineItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  location?: string;
  type: 'education' | 'experience' | 'hackathon' | 'milestone';
  description: string;
  highlights: string[];
  technologies?: string[];
  credentialLink?: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  credentialUrl?: string;
  category: 'Machine Learning' | 'Software Engineering' | 'Automation' | 'Systems';
  skillsVerified: string[];
}

export interface Achievement {
  id: string;
  title: string;
  organization: string;
  date: string;
  summary: string;
  evidenceLink?: string;
}

export interface PortfolioData {
  personal: {
    fullName: string;
    designation: string;
    subDesignation: string;
    educationHeadline: string;
    expectedGraduation: string;
    location: string;
    primaryHeadline: string;
    heroSubtitle: string;
    bioOverview: string;
    philosophyQuote: string;
    availabilityStatus: string;
    contactEmail: string;
    contactPhone: string;
    githubUrl: string;
    linkedinUrl: string;
    xUrl: string;
    resumePdfPath: string;
    profilePhotoPath: string;
  };
  narrative: {
    past: string;
    present: string;
    future: string;
    principles: { title: string; explanation: string }[];
  };
  projects: Project[];
  skillCategories: SkillCategory[];
  timeline: TimelineItem[];
  certifications: Certification[];
  achievements: Achievement[];
  futureFocus: {
    title: string;
    description: string;
    technologies: string[];
  }[];
}
