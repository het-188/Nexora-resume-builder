import type { ResumeData } from '@/types/resume';

export interface AtsSection {
  name: string;
  score: number;
  maxScore: number;
  suggestions: string[];
}

export interface AtsResult {
  total: number;
  sections: AtsSection[];
  topSuggestions: string[];
}

function scorePersonal(data: ResumeData): AtsSection {
  const p = data.personal;
  let score = 0;
  const suggestions: string[] = [];

  if (p.fullName) score += 10;
  if (p.email) score += 10;
  if (p.phone) score += 5;
  if (p.location) score += 5;
  if (p.linkedin) { score += 5; } else { suggestions.push('Add your LinkedIn profile URL'); }
  if (p.professionalTitle) { score += 5; } else { suggestions.push('Add a professional title'); }

  return { name: 'Contact Info', score: Math.min(score, 40), maxScore: 40, suggestions };
}

function scoreSummary(data: ResumeData): AtsSection {
  const summary = data.personal.summary;
  let score = 0;
  const suggestions: string[] = [];

  if (summary.length > 0) score += 5;
  if (summary.length >= 100) { score += 10; } else { suggestions.push('Expand your summary to 100+ characters'); }
  if (summary.length >= 200) { score += 5; }
  if (summary.split(' ').length >= 50) { score += 5; } else { suggestions.push('Use 50+ words in your summary'); }

  return { name: 'Summary', score: Math.min(score, 25), maxScore: 25, suggestions };
}

function scoreExperience(data: ResumeData): AtsSection {
  let score = 0;
  const suggestions: string[] = [];

  if (data.experience.length === 0) {
    suggestions.push('Add at least one work experience');
    return { name: 'Experience', score: 0, maxScore: 25, suggestions };
  }

  score += Math.min(data.experience.length * 5, 15);

  const hasDescriptions = data.experience.some(
    e => e.responsibilities.length > 0 || e.achievements.length > 0
  );
  if (hasDescriptions) { score += 10; } else { suggestions.push('Add responsibilities/achievements to your experience'); }

  return { name: 'Experience', score: Math.min(score, 25), maxScore: 25, suggestions };
}

function scoreEducation(data: ResumeData): AtsSection {
  let score = 0;
  const suggestions: string[] = [];

  if (data.education.length === 0) {
    suggestions.push('Add your educational background');
    return { name: 'Education', score: 0, maxScore: 20, suggestions };
  }

  score += Math.min(data.education.length * 10, 20);

  return { name: 'Education', score: Math.min(score, 20), maxScore: 20, suggestions };
}

function scoreSkills(data: ResumeData): AtsSection {
  let score = 0;
  const suggestions: string[] = [];

  if (data.skills.length === 0) {
    suggestions.push('Add your key skills');
    return { name: 'Skills', score: 0, maxScore: 20, suggestions };
  }

  if (data.skills.length >= 5) { score += 10; } else { suggestions.push('Add at least 5 skills for better ATS matching'); }
  if (data.skills.length >= 10) score += 5;
  if (data.skills.length >= 15) score += 5;

  return { name: 'Skills', score: Math.min(score, 20), maxScore: 20, suggestions };
}

function scoreProjects(data: ResumeData): AtsSection {
  let score = 0;
  const suggestions: string[] = [];

  if (data.projects.length === 0) {
    suggestions.push('Add portfolio projects to stand out');
    return { name: 'Projects', score: 0, maxScore: 15, suggestions };
  }

  score += Math.min(data.projects.length * 5, 10);
  const hasTech = data.projects.some(p => p.technologies.length > 0);
  if (hasTech) { score += 5; } else { suggestions.push('Add technologies used in your projects'); }

  return { name: 'Projects', score: Math.min(score, 15), maxScore: 15, suggestions };
}

export function computeAtsScore(data: ResumeData): AtsResult {
  const sections = [
    scorePersonal(data),
    scoreSummary(data),
    scoreExperience(data),
    scoreEducation(data),
    scoreSkills(data),
    scoreProjects(data),
  ];

  const totalScore = sections.reduce((a, s) => a + s.score, 0);
  const maxTotal = sections.reduce((a, s) => a + s.maxScore, 0);
  const percentage = Math.round((totalScore / maxTotal) * 100);

  const topSuggestions = sections
    .flatMap(s => s.suggestions)
    .slice(0, 5);

  return { total: percentage, sections, topSuggestions };
}
