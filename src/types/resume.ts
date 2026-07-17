export type SkillLevel = 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
export type LanguageProficiency = 'Beginner' | 'Intermediate' | 'Professional' | 'Native';
export type EmploymentType = 'Full-time' | 'Part-time' | 'Contract' | 'Freelance' | 'Internship' | 'Remote';

export interface PersonalInfo {
  fullName: string;
  professionalTitle: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
  portfolio: string;
  website: string;
  summary: string;
  avatar: string; // base64
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  grade: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  location: string;
  employmentType: EmploymentType;
  startDate: string;
  endDate: string;
  current: boolean;
  responsibilities: string[];
  achievements: string[];
}

export interface Project {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  githubLink: string;
  liveLink: string;
  duration: string;
  featured: boolean;
}

export interface Skill {
  id: string;
  name: string;
  category: string;
  level: SkillLevel;
}

export interface Certification {
  id: string;
  name: string;
  organization: string;
  issueDate: string;
  credentialId: string;
  credentialUrl: string;
  description: string;
}

export interface Language {
  id: string;
  language: string;
  proficiency: LanguageProficiency;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  date: string;
  organization: string;
}

export interface Reference {
  id: string;
  name: string;
  company: string;
  position: string;
  phone: string;
  email: string;
}

export interface CustomSection {
  id: string;
  title: string;
  items: string[];
}

export interface ResumeData {
  personal: PersonalInfo;
  education: Education[];
  experience: Experience[];
  projects: Project[];
  skills: Skill[];
  certifications: Certification[];
  languages: Language[];
  achievements: Achievement[];
  references: Reference[];
  customSections: CustomSection[];
  sectionOrder: string[];
}

export const DEFAULT_RESUME: ResumeData = {
  personal: {
    fullName: '',
    professionalTitle: '',
    email: '',
    phone: '',
    location: '',
    linkedin: '',
    github: '',
    portfolio: '',
    website: '',
    summary: '',
    avatar: '',
  },
  education: [],
  experience: [],
  projects: [],
  skills: [],
  certifications: [],
  languages: [],
  achievements: [],
  references: [],
  customSections: [],
  sectionOrder: [
    'summary',
    'education',
    'experience',
    'projects',
    'skills',
    'certifications',
    'languages',
    'achievements',
    'references',
    'customSections',
  ],
};

export const DEMO_RESUME: ResumeData = {
  personal: {
    fullName: 'Alexander Wright',
    professionalTitle: 'Senior Full Stack Engineer',
    email: 'alexander.wright@dev.com',
    phone: '+1 (555) 342-9102',
    location: 'San Francisco, CA',
    linkedin: 'linkedin.com/in/alexanderwright',
    github: 'github.com/alexwright',
    portfolio: 'alexwright.dev',
    website: '',
    summary: 'Passionate and results-driven Senior Full Stack Engineer with 7+ years of experience crafting scalable web applications. Expert in React, Node.js, and cloud infrastructure, with a proven track record of optimizing database performance by 40% and leading high-velocity engineering teams to deliver pixel-perfect user experiences.',
    avatar: '',
  },
  education: [
    {
      id: 'demo-edu-1',
      institution: 'Stanford University',
      degree: 'Master of Science',
      field: 'Computer Science',
      grade: 'GPA 3.9',
      location: 'Stanford, CA',
      startDate: '2016-09',
      endDate: '2018-06',
      current: false,
      description: 'Specialized in Distributed Systems and Human-Computer Interaction.',
    },
    {
      id: 'demo-edu-2',
      institution: 'University of California, Berkeley',
      degree: 'Bachelor of Science',
      field: 'Software Engineering',
      grade: 'Honors',
      location: 'Berkeley, CA',
      startDate: '2012-09',
      endDate: '2016-06',
      current: false,
      description: 'Core coursework in Algorithms, Database Systems, and Computer Networks.',
    }
  ],
  experience: [
    {
      id: 'demo-exp-1',
      company: 'Google',
      role: 'Senior Software Engineer',
      location: 'Mountain View, CA',
      employmentType: 'Full-time',
      startDate: '2021-06',
      endDate: '',
      current: true,
      responsibilities: [
        'Spearheaded the optimization of legacy web applications, resulting in a 45% latency reduction across user portals.',
        'Architected real-time telemetry dashboard using React and WebSockets to monitor system performance at scale.',
        'Mentored 6 junior engineers, driving code quality metrics upward and reducing deployment pull-request cycles.'
      ],
      achievements: [
        'Received Engineering Excellence Award for delivering critical security patch ahead of schedule.',
        'Redesigned continuous integration pipelines, boosting developer velocity by 25%.'
      ]
    },
    {
      id: 'demo-exp-2',
      company: 'Vercel',
      role: 'Full Stack Developer',
      location: 'Remote',
      employmentType: 'Remote',
      startDate: '2018-08',
      endDate: '2021-05',
      current: false,
      responsibilities: [
        'Coordinated closely with visual UI designers to craft interactive, accessible web interfaces and component libraries.',
        'Developed robust backend endpoints in NodeJS, implementing secure JWT authorization protocols.'
      ],
      achievements: [
        'Delivered complete product billing overhaul, increasing checkout conversions by 15%.'
      ]
    }
  ],
  projects: [
    {
      id: 'demo-proj-1',
      name: 'SaaS Analytics Platform',
      description: 'A cloud-native telemetry dashboard monitoring server metrics, database performance, and response latency spikes in real-time.',
      technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Docker'],
      githubLink: 'github.com/alexwright/telemetry',
      liveLink: 'telemetry-dashboard.dev',
      duration: '6 months',
      featured: true
    },
    {
      id: 'demo-proj-2',
      name: 'Glassmorphic Design Library',
      description: 'An open-source library of modern frontend components styled with frosted glass aesthetics, CSS animations, and full accessibility guidelines.',
      technologies: ['React', 'CSS', 'Framer Motion', 'Tailwind'],
      githubLink: 'github.com/alexwright/glass-ui',
      liveLink: 'glass-ui.dev',
      duration: '3 months',
      featured: false
    }
  ],
  skills: [
    { id: 'demo-skill-1', name: 'React & Next.js', category: 'Frontend', level: 'Expert' },
    { id: 'demo-skill-2', name: 'TypeScript', category: 'Frontend', level: 'Expert' },
    { id: 'demo-skill-3', name: 'Node.js', category: 'Backend', level: 'Expert' },
    { id: 'demo-skill-4', name: 'PostgreSQL & SQL', category: 'Database', level: 'Advanced' },
    { id: 'demo-skill-5', name: 'Docker & AWS', category: 'DevOps', level: 'Advanced' }
  ],
  certifications: [
    {
      id: 'demo-cert-1',
      name: 'AWS Solutions Architect Associate',
      organization: 'Amazon Web Services',
      issueDate: '2023-04',
      credentialId: 'AWS-ASA-9921',
      credentialUrl: '',
      description: 'Validated expertise in architecting resilient cloud systems.'
    }
  ],
  languages: [
    { id: 'demo-lang-1', language: 'English', proficiency: 'Native' },
    { id: 'demo-lang-2', language: 'Spanish', proficiency: 'Intermediate' }
  ],
  achievements: [
    {
      id: 'demo-ach-1',
      title: 'Hackathon Grand Prize Winner',
      description: 'Won 1st place out of 120 teams for developing an offline-first emergency navigation map app.',
      date: '2022-10',
      organization: 'TechCrunch Disrupt'
    }
  ],
  references: [],
  customSections: [],
  sectionOrder: [
    'summary',
    'education',
    'experience',
    'projects',
    'skills',
    'certifications',
    'languages',
    'achievements',
    'references',
    'customSections',
  ],
};

