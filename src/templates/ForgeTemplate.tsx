import React from 'react';
import type { ResumeData } from '@/types/resume';
import { formatDate } from '@/utils/helpers';
import { useResume } from '@/context/ResumeContext';

interface TemplateProps { data: ResumeData; }

// ENGINEERING PRO | Monospace accents, icon-row contacts, code-inspired aesthetic
export function ForgeTemplate({ data }: TemplateProps) {
  const { personal, education, experience, projects, skills, certifications, languages, achievements, references, customSections } = data;
  const { themeConfig } = useResume();
  const accent = themeConfig.accentColor;

  const fs = themeConfig.fontSize === 'compact'
    ? { name: '18px', subtitle: '10px', h: '8px', ih: '10px', b: '9px', m: '8px' }
    : themeConfig.fontSize === 'spacious'
    ? { name: '28px', subtitle: '13px', h: '10px', ih: '12.5px', b: '11.5px', m: '10px' }
    : { name: '22px', subtitle: '11px', h: '9px', ih: '11px', b: '10px', m: '9px' };

  const gap = themeConfig.spacing === 'tight' ? '10px' : themeConfig.spacing === 'relaxed' ? '22px' : '15px';
  const pad = themeConfig.spacing === 'tight' ? '20px' : themeConfig.spacing === 'relaxed' ? '40px' : '28px';

  const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <div style={{ marginBottom: gap }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
        <span style={{ fontSize: fs.h, color: accent, fontFamily: 'monospace', fontWeight: 700 }}>//</span>
        <h2 style={{ fontSize: fs.h, fontWeight: 800, letterSpacing: '0.18em', color: '#1F2937', textTransform: 'uppercase', margin: 0 }}>{title}</h2>
        <div style={{ flex: 1, height: '1px', backgroundColor: '#E5E7EB' }} />
        <span style={{ fontSize: fs.h, color: '#D1D5DB', fontFamily: 'monospace' }}>{'}'}</span>
      </div>
      {children}
    </div>
  );

  const sO = data.sectionOrder || ['summary', 'experience', 'education', 'projects', 'skills', 'certifications', 'languages', 'achievements', 'references', 'customSections'];
  const sections = sO.filter(s => ['summary', 'experience', 'education', 'projects', 'skills', 'certifications', 'languages', 'achievements', 'references', 'customSections'].includes(s));
  const lvl = (l: string) => ['Beginner', 'Intermediate', 'Advanced', 'Expert'].indexOf(l) + 1;

  return (
    <div style={{ minHeight: '100%', fontFamily: themeConfig.fontFamily, backgroundColor: '#FFFFFF', color: '#1F2937' }}>
      {/* Header */}
      <div style={{ backgroundColor: '#111827', padding: pad }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '24px', flexWrap: 'wrap' }}>
          <div>
            {personal.avatar && (
              <img src={personal.avatar} alt="" style={{ width: '56px', height: '56px', borderRadius: '4px', objectFit: 'cover', border: `1.5px solid ${accent}`, marginBottom: '10px', display: 'block' }} />
            )}
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
              <span style={{ fontFamily: 'monospace', fontSize: fs.m, color: '#6B7280' }}>const</span>
              <h1 style={{ fontSize: fs.name, fontWeight: 800, color: '#FFFFFF', letterSpacing: '-0.01em', margin: 0 }}>{personal.fullName.replace(' ', '_')}</h1>
              <span style={{ fontFamily: 'monospace', fontSize: fs.m, color: '#6B7280' }}>= {'{'}</span>
            </div>
            {personal.professionalTitle && (
              <p style={{ fontSize: fs.subtitle, color: accent, fontWeight: 500, margin: '0 0 0 60px', fontFamily: 'monospace' }}>role: "{personal.professionalTitle}"</p>
            )}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontFamily: 'monospace' }}>
            {personal.email && <span style={{ fontSize: fs.m, color: '#9CA3AF' }}>// {personal.email}</span>}
            {personal.phone && <span style={{ fontSize: fs.m, color: '#9CA3AF' }}>// {personal.phone}</span>}
            {personal.location && <span style={{ fontSize: fs.m, color: '#9CA3AF' }}>// {personal.location}</span>}
            {personal.github && <span style={{ fontSize: fs.m, color: accent }}>// {personal.github}</span>}
            {personal.linkedin && <span style={{ fontSize: fs.m, color: accent }}>// {personal.linkedin}</span>}
          </div>
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: pad }}>
        {sections.map(id => {
          if (id === 'summary' && personal.summary) return (
            <Section title="Summary" key="summary">
              <p style={{ fontSize: fs.b, color: '#374151', lineHeight: 1.8, borderLeft: `2px solid ${accent}`, paddingLeft: '12px' }}>{personal.summary}</p>
            </Section>
          );

          if (id === 'experience' && experience.length > 0) return (
            <Section title="Experience" key="experience">
              <div style={{ display: 'flex', flexDirection: 'column', gap: gap }}>
                {experience.map(exp => (
                  <div key={exp.id} style={{ backgroundColor: '#F9FAFB', border: '1px solid #F3F4F6', borderRadius: '4px', padding: '10px 12px', borderLeft: `3px solid ${accent}` }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '4px' }}>
                      <div>
                        <span style={{ fontSize: fs.ih, fontWeight: 700, color: '#111827' }}>{exp.role}</span>
                        <span style={{ fontSize: fs.b, color: '#6B7280', marginLeft: '8px', fontFamily: 'monospace' }}>@ {exp.company}{exp.location ? ` (${exp.location})` : ''}</span>
                      </div>
                      <span style={{ fontSize: fs.m, color: accent, fontFamily: 'monospace' }}>
                        [{formatDate(exp.startDate)}{exp.startDate ? ' → ' : ''}{exp.current ? 'now' : formatDate(exp.endDate)}]
                      </span>
                    </div>
                    {exp.responsibilities.filter(r => r).length > 0 && (
                      <ul style={{ marginTop: '7px', display: 'flex', flexDirection: 'column', gap: '3px', paddingLeft: 0, listStyle: 'none' }}>
                        {exp.responsibilities.filter(r => r).map((r, i) => (
                          <li key={i} style={{ fontSize: fs.b, color: '#374151', lineHeight: 1.65, paddingLeft: '16px', position: 'relative', fontFamily: 'inherit' }}>
                            <span style={{ position: 'absolute', left: 0, color: accent, fontFamily: 'monospace', fontWeight: 700 }}>{'>'}</span>{r}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </Section>
          );

          if (id === 'education' && education.length > 0) return (
            <Section title="Education" key="education">
              <div style={{ display: 'flex', flexDirection: 'column', gap: gap }}>
                {education.map(edu => (
                  <div key={edu.id} style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '4px' }}>
                    <div>
                      <p style={{ fontSize: fs.ih, fontWeight: 700, color: '#111827', margin: 0 }}>{edu.degree}{edu.field ? ` in ${edu.field}` : ''}</p>
                      <p style={{ fontSize: fs.b, color: '#6B7280', margin: '2px 0 0', fontFamily: 'monospace' }}>@ {edu.institution}</p>
                      {edu.grade && <p style={{ fontSize: fs.m, color: '#9CA3AF', margin: '2px 0 0', fontFamily: 'monospace' }}>gpa: {edu.grade}</p>}
                    </div>
                    <span style={{ fontSize: fs.m, color: accent, fontFamily: 'monospace' }}>[{formatDate(edu.startDate)}{edu.startDate ? ' → ' : ''}{edu.current ? 'now' : formatDate(edu.endDate)}]</span>
                  </div>
                ))}
              </div>
            </Section>
          );

          if (id === 'skills' && skills.length > 0) return (
            <Section title="Tech Stack" key="skills">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {skills.map(s => (
                  <div key={s.id} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: fs.b, color: '#374151', fontWeight: 600, minWidth: '130px', fontFamily: 'monospace' }}>{s.name}</span>
                    <div style={{ display: 'flex', gap: '3px' }}>
                      {[1, 2, 3, 4].map(n => (
                        <div key={n} style={{ width: '16px', height: '6px', borderRadius: '2px', backgroundColor: n <= lvl(s.level) ? accent : '#E5E7EB' }} />
                      ))}
                    </div>
                    <span style={{ fontSize: fs.m, color: '#9CA3AF', fontFamily: 'monospace' }}>{s.level}</span>
                  </div>
                ))}
              </div>
            </Section>
          );

          if (id === 'projects' && projects.length > 0) return (
            <Section title="Projects" key="projects">
              <div style={{ display: 'flex', flexDirection: 'column', gap: gap }}>
                {projects.map(p => (
                  <div key={p.id} style={{ backgroundColor: '#F9FAFB', border: '1px solid #F3F4F6', borderRadius: '4px', padding: '10px 12px' }}>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', flexWrap: 'wrap' }}>
                      <p style={{ fontSize: fs.ih, fontWeight: 700, color: '#111827', margin: 0, fontFamily: 'monospace' }}>{p.name}</p>
                      {p.githubLink && <span style={{ fontSize: fs.m, color: accent, fontFamily: 'monospace' }}>→ {p.githubLink}</span>}
                    </div>
                    {p.description && <p style={{ fontSize: fs.b, color: '#374151', lineHeight: 1.65, margin: '4px 0 0' }}>{p.description}</p>}
                    {p.technologies.length > 0 && (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginTop: '6px' }}>
                        {p.technologies.map((t, i) => <span key={i} style={{ fontSize: fs.m, color: accent, backgroundColor: `${accent}14`, border: `1px solid ${accent}30`, borderRadius: '3px', padding: '1px 7px', fontFamily: 'monospace' }}>{t}</span>)}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </Section>
          );

          if (id === 'certifications' && certifications.length > 0) return (
            <Section title="Certifications" key="certifications">
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                {certifications.map(c => (
                  <div key={c.id} style={{ borderLeft: `2px solid ${accent}`, paddingLeft: '8px' }}>
                    <p style={{ fontSize: fs.b, fontWeight: 600, color: '#111827', margin: 0 }}>{c.name}</p>
                    <p style={{ fontSize: fs.m, color: '#9CA3AF', margin: '2px 0 0', fontFamily: 'monospace' }}>{c.organization}</p>
                  </div>
                ))}
              </div>
            </Section>
          );

          if (id === 'languages' && languages.length > 0) return (
            <Section title="Languages" key="languages">
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                {languages.map(l => (
                  <span key={l.id} style={{ fontSize: fs.b, color: '#374151', fontFamily: 'monospace' }}>
                    {l.language}: <span style={{ color: accent }}>{l.proficiency}</span>
                  </span>
                ))}
              </div>
            </Section>
          );

          if (id === 'achievements' && achievements.length > 0) return (
            <Section title="Achievements" key="achievements">
              {achievements.map(a => (
                <div key={a.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: fs.b, color: '#374151', fontWeight: 500 }}>{'>'} {a.title}{a.organization ? ` @ ${a.organization}` : ''}</span>
                  {a.date && <span style={{ fontSize: fs.m, color: accent, fontFamily: 'monospace' }}>[{formatDate(a.date)}]</span>}
                </div>
              ))}
            </Section>
          );

          if (id === 'references' && references.length > 0) return (
            <Section title="References" key="references">
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                {references.map(r => (
                  <div key={r.id} style={{ backgroundColor: '#F9FAFB', border: '1px solid #F3F4F6', borderRadius: '4px', padding: '8px 10px' }}>
                    <p style={{ fontSize: fs.b, fontWeight: 700, color: '#111827', margin: 0 }}>{r.name}</p>
                    <p style={{ fontSize: fs.m, color: '#6B7280', margin: '2px 0 0' }}>{r.position}{r.company ? `, ${r.company}` : ''}</p>
                    {r.email && <p style={{ fontSize: fs.m, color: accent, margin: '2px 0 0', fontFamily: 'monospace' }}>{r.email}</p>}
                  </div>
                ))}
              </div>
            </Section>
          );

          if (id === 'customSections' && customSections.length > 0) return (
            <React.Fragment key="custom">
              {customSections.map(cs => cs.title && cs.items.length > 0 && (
                <Section title={cs.title} key={cs.id}>
                  {cs.items.map((item, i) => (
                    <p key={i} style={{ fontSize: fs.b, color: '#374151', lineHeight: 1.65, paddingLeft: '16px', position: 'relative', marginBottom: '3px' }}>
                      <span style={{ position: 'absolute', left: 0, color: accent, fontFamily: 'monospace' }}>{'>'}</span>{item}
                    </p>
                  ))}
                </Section>
              ))}
            </React.Fragment>
          );
          return null;
        })}
      </div>
    </div>
  );
}
