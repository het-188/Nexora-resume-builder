import React, { useState, useMemo } from 'react';
import { useResume } from '@/context/ResumeContext';
import { Button } from '@/components/ui/Button';
import { AlertCircle, CheckCircle, HelpCircle } from 'lucide-react';

const COMMON_SKILLS_KEYWORDS = [
  'javascript', 'typescript', 'react', 'next.js', 'node.js', 'vue', 'angular',
  'python', 'django', 'flask', 'fastapi', 'java', 'spring boot', 'c++', 'c#',
  'html', 'css', 'tailwind', 'bootstrap', 'sql', 'mysql', 'postgresql', 'mongodb',
  'redis', 'docker', 'kubernetes', 'aws', 'azure', 'gcp', 'git', 'github',
  'agile', 'scrum', 'project management', 'ui/ux', 'figma', 'graphql', 'rest api',
  'microservices', 'cicd', 'jenkins', 'unit testing', 'jest', 'cypress', 'seo',
  'machine learning', 'data science', 'analytics', 'tableau', 'power bi',
];

function extractKeywords(text: string): string[] {
  const normalized = text.toLowerCase();
  const found = new Set<string>();

  // 1. Match from pre-defined popular skills/keywords
  for (const kw of COMMON_SKILLS_KEYWORDS) {
    if (new RegExp(`\\b${kw.replace('.', '\\.')}\\b`, 'i').test(normalized)) {
      found.add(kw);
    }
  }

  // 2. Simple noun phrase heuristic: extract Capitalized consecutive words (proper nouns)
  const properNouns = text.match(/\b[A-Z][a-zA-Z0-9+#\.]*(?:\s+[A-Z][a-zA-Z0-9+#\.]*)*\b/g) || [];
  for (const word of properNouns) {
    const w = word.trim().toLowerCase();
    if (w.length > 2 && !['the', 'and', 'for', 'with', 'from', 'this', 'that', 'your', 'will', 'with'].includes(w)) {
      // Don't add generic words
      if (w.split(' ').every(part => part.length > 2)) {
        found.add(w);
      }
    }
  }

  return Array.from(found).slice(0, 15);
}

export function KeywordOptimizer() {
  const { resumeData } = useResume();
  const [jobDescription, setJobDescription] = useState('');
  const [analyzed, setAnalyzed] = useState(false);

  // Concatenate all resume text to search for keywords
  const resumeText = useMemo(() => {
    const p = resumeData.personal;
    const parts = [
      p.fullName,
      p.professionalTitle,
      p.summary,
      ...resumeData.skills.map(s => s.name),
      ...resumeData.experience.flatMap(e => [e.role, e.company, ...e.responsibilities, ...e.achievements]),
      ...resumeData.education.flatMap(edu => [edu.degree, edu.field, edu.institution, edu.description]),
      ...resumeData.projects.flatMap(proj => [proj.name, proj.description, ...proj.technologies]),
    ];
    return parts.filter(Boolean).join(' ').toLowerCase();
  }, [resumeData]);

  const { matchScore, presentKeywords, missingKeywords } = useMemo(() => {
    if (!jobDescription.trim()) return { matchScore: 0, presentKeywords: [], missingKeywords: [] };

    const jobKeywords = extractKeywords(jobDescription);
    if (jobKeywords.length === 0) return { matchScore: 0, presentKeywords: [], missingKeywords: [] };

    const present: string[] = [];
    const missing: string[] = [];

    jobKeywords.forEach(kw => {
      if (resumeText.includes(kw)) {
        present.push(kw);
      } else {
        missing.push(kw);
      }
    });

    const score = Math.round((present.length / jobKeywords.length) * 100);

    return {
      matchScore: score,
      presentKeywords: present,
      missingKeywords: missing,
    };
  }, [jobDescription, resumeText]);

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-xs font-semibold text-[#94A3B8] uppercase tracking-wider mb-2">Job Description</h3>
        <textarea
          value={jobDescription}
          onChange={e => { setJobDescription(e.target.value); setAnalyzed(false); }}
          placeholder="Paste the job description here to analyze missing keywords..."
          rows={5}
          className="w-full px-3 py-2 rounded-xl bg-[#1E293B] border border-[#334155] text-white text-xs focus:border-[#6366F1] outline-none resize-none placeholder:text-[#475569]"
        />
      </div>

      {jobDescription.trim() && (
        <Button
          variant="primary"
          size="sm"
          onClick={() => setAnalyzed(true)}
          className="w-full"
        >
          Analyze Matching Keywords
        </Button>
      )}

      {analyzed && (
        <div className="space-y-4 pt-3 border-t border-[#1E293B]">
          {/* Score Circle */}
          <div className="flex items-center justify-between bg-[#1E293B]/40 p-3 rounded-xl border border-[#334155]/40">
            <div>
              <p className="text-xs font-semibold text-white">Keyword Match</p>
              <p className="text-[10px] text-[#94A3B8] mt-0.5">Based on parsed keywords</p>
            </div>
            <div className="flex items-center gap-2">
              <span className={`text-lg font-bold ${
                matchScore >= 80 ? 'text-[#10B981]' : matchScore >= 50 ? 'text-[#F59E0B]' : 'text-[#EF4444]'
              }`}>{matchScore}%</span>
            </div>
          </div>

          {/* Present Keywords */}
          {presentKeywords.length > 0 && (
            <div>
              <div className="flex items-center gap-1.5 mb-2 text-[#10B981]">
                <CheckCircle size={13} />
                <span className="text-[11px] font-semibold uppercase tracking-wider">Matching Keywords ({presentKeywords.length})</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {presentKeywords.map(kw => (
                  <span key={kw} className="text-[10px] px-2 py-0.5 rounded bg-[#10B981]/10 text-[#10B981] font-medium border border-[#10B981]/20 capitalize">
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Missing Keywords */}
          {missingKeywords.length > 0 && (
            <div>
              <div className="flex items-center gap-1.5 mb-2 text-[#F59E0B]">
                <AlertCircle size={13} />
                <span className="text-[11px] font-semibold uppercase tracking-wider">Missing Keywords ({missingKeywords.length})</span>
              </div>
              <p className="text-[10.5px] text-[#94A3B8] mb-2 leading-relaxed">Consider adding these keywords to your skills, experience, or summary to improve ATS scoring:</p>
              <div className="flex flex-wrap gap-1.5">
                {missingKeywords.map(kw => (
                  <span key={kw} className="text-[10px] px-2 py-0.5 rounded bg-[#F59E0B]/10 text-[#F59E0B] font-medium border border-[#F59E0B]/20 capitalize">
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          )}

          {missingKeywords.length === 0 && presentKeywords.length > 0 && (
            <div className="p-3 bg-[#F0FDF4] rounded-xl border border-[#DCFCE7] flex items-center gap-2">
              <CheckCircle size={16} className="text-[#10B981] shrink-0" />
              <p className="text-[11px] text-[#10B981] font-medium">Excellent work! Your resume covers all extracted keywords.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
