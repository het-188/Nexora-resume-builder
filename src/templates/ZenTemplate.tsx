import React from 'react';
import type { ResumeData } from '@/types/resume';
import { formatDate } from '@/utils/helpers';
import { useResume } from '@/context/ResumeContext';

interface TemplateProps { data: ResumeData; }

// SCANDINAVIAN CLEAN | Geometric section markers, airy whitespace, ultra-minimal borders
export function ZenTemplate({ data }: TemplateProps) {
  const { personal, education, experience, projects, skills, certifications, languages, achievements, references, customSections } = data;
  const { themeConfig } = useResume();
  const accent = themeConfig.accentColor;

  const fs = themeConfig.fontSize === 'compact'
    ? { name: '20px', subtitle: '10px', h: '8px', ih: '10px', b: '9.5px', m: '8.5px' }
    : themeConfig.fontSize === 'spacious'
    ? { name: '32px', subtitle: '14px', h: '10.5px', ih: '13px', b: '12px', m: '10.5px' }
    : { name: '26px', subtitle: '12px', h: '9px', ih: '11px', b: '10.5px', m: '9px' };

  const gap = themeConfig.spacing === 'tight' ? '16px' : themeConfig.spacing === 'relaxed' ? '34px' : '24px';
  const pad = themeConfig.spacing === 'tight' ? '30px' : themeConfig.spacing === 'relaxed' ? '60px' : '44px';

  const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <div style={{ marginBottom: gap, display: 'grid', gridTemplateColumns: '140px 1fr', gap: '20px' }}>
      <div style={{ paddingTop: '2px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: '10px', height: '10px', border: `2px solid ${accent}`, borderRadius: '2px', transform: 'rotate(45deg)', flexShrink: 0 }} />
          <h2 style={{ fontSize: fs.h, fontWeight: 700, letterSpacing: '0.15em', color: '#6B7280', textTransform: 'uppercase', margin: 0, whiteSpace: 'nowrap' }}>{title}</h2>
        </div>
      </div>
      <div>{children}</div>
    </div>
  );

  const sO = data.sectionOrder || ['summary', 'experience', 'education', 'projects', 'skills', 'certifications', 'languages', 'achievements', 'references', 'customSections'];
  const sections = sO.filter(s => ['summary', 'experience', 'education', 'projects', 'skills', 'certifications', 'languages', 'achievements', 'references', 'customSections'].includes(s));

  return (
    <div style={{ minHeight: '100%', fontFamily: themeConfig.fontFamily, backgroundColor: '#FAFAF8', color: '#111827', padding: pad, boxSizing: 'border-box' }}>
      {/* Header */}
      <div style={{ marginBottom: gap, display: 'grid', gridTemplateColumns: '140px 1fr', gap: '20px', alignItems: 'center' }}>
        <div>
          {personal.avatar && (
            <img src={personal.avatar} alt="" style={{ width: '72px', height: '72px', borderRadius: '8px', objectFit: 'cover', border: `2px solid ${accent}` }} />
          )}
        </div>
        <div>
          <h1 style={{ fontSize: fs.name, fontWeight: 300, color: '#111827', letterSpacing: '0.05em', lineHeight: 1.1, margin: 0, textTransform: 'uppercase' }}>{personal.fullName}</h1>
          {personal.professionalTitle && <p style={{ fontSize: fs.subtitle, color: accent, fontWeight: 400, margin: '5px 0 0' }}>{personal.professionalTitle}</p>}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '10px' }}>
            {[personal.email, personal.phone, personal.location].filter(Boolean).map((v, i) => (
              <span key={i} style={{ fontSize: fs.m, color: '#6B7280' }}>{v}</span>
            ))}
            {[personal.linkedin, personal.github, personal.portfolio].filter(Boolean).map((v, i) => (
              <span key={i + 10} style={{ fontSize: fs.m, color: accent }}>{v}</span>
            ))}
          </div>
        </div>
      </div>

      <div style={{ height: '1px', backgroundColor: '#E5E7EB', margin: `${gap} 0` }} />

      {sections.map(id => {
        if (id === 'summary' && personal.summary) return (
          <Section title="About" key="summary">
            <p style={{ fontSize: fs.b, color: '#374151', lineHeight: 1.85, fontWeight: 300, margin: 0 }}>{personal.summary}</p>
          </Section>
        );

        if (id === 'experience' && experience.length > 0) return (
          <Section title="Work" key="experience">
            <div style={{ display: 'flex', flexDirection: 'column', gap: gap }}>
              {experience.map(exp => (
                <div key={exp.id}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '4px' }}>
                    <div>
                      <span style={{ fontSize: fs.ih, fontWeight: 600, color: '#111827' }}>{exp.role}</span>
                      <span style={{ fontSize: fs.b, color: '#9CA3AF', marginLeft: '8px', fontWeight: 300 }}>{exp.company}{exp.location ? ` · ${exp.location}` : ''}</span>
                    </div>
                    <span style={{ fontSize: fs.m, color: accent }}>{formatDate(exp.startDate)}{exp.startDate ? ' – ' : ''}{exp.current ? 'Now' : formatDate(exp.endDate)}</span>
                  </div>
                  {exp.responsibilities.filter(r => r).length > 0 && (
                    <ul style={{ marginTop: '6px', display: 'flex', flexDirection: 'column', gap: '3px', paddingLeft: 0, listStyle: 'none' }}>
                      {exp.responsibilities.filter(r => r).map((r, i) => (
                        <li key={i} style={{ fontSize: fs.b, color: '#4B5563', lineHeight: 1.7, paddingLeft: '12px', position: 'relative', fontWeight: 300 }}>
                          <span style={{ position: 'absolute', left: 0, color: '#D1D5DB' }}>-</span>{r}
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
                <div key={edu.id}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '4px' }}>
                    <span style={{ fontSize: fs.ih, fontWeight: 600, color: '#111827' }}>{edu.degree}{edu.field ? ` in ${edu.field}` : ''}</span>
                    <span style={{ fontSize: fs.m, color: accent }}>{formatDate(edu.startDate)}{edu.startDate ? ' – ' : ''}{edu.current ? 'Now' : formatDate(edu.endDate)}</span>
                  </div>
                  <p style={{ fontSize: fs.b, color: '#9CA3AF', margin: '2px 0 0', fontWeight: 300 }}>{edu.institution}</p>
                  {edu.grade && <p style={{ fontSize: fs.m, color: '#9CA3AF', margin: '2px 0 0' }}>GPA {edu.grade}</p>}
                </div>
              ))}
            </div>
          </Section>
        );

        if (id === 'skills' && skills.length > 0) return (
          <Section title="Skills" key="skills">
            <p style={{ fontSize: fs.b, color: '#374151', lineHeight: 2.1, margin: 0, fontWeight: 300 }}>
              {skills.map((s, i) => (
                <React.Fragment key={s.id}>
                  <span style={{ color: '#111827', fontWeight: 500 }}>{s.name}</span>
                  {i < skills.length - 1 && <span style={{ color: '#E5E7EB', margin: '0 10px' }}>◇</span>}
                </React.Fragment>
              ))}
            </p>
          </Section>
        );

        if (id === 'projects' && projects.length > 0) return (
          <Section title="Projects" key="projects">
            <div style={{ display: 'flex', flexDirection: 'column', gap: gap }}>
              {projects.map(p => (
                <div key={p.id}>
                  <p style={{ fontSize: fs.ih, fontWeight: 600, color: '#111827', margin: 0 }}>{p.name}</p>
                  {p.description && <p style={{ fontSize: fs.b, color: '#4B5563', lineHeight: 1.75, margin: '4px 0 0', fontWeight: 300 }}>{p.description}</p>}
                  {p.technologies.length > 0 && <p style={{ fontSize: fs.m, color: '#9CA3AF', margin: '4px 0 0' }}>{p.technologies.join(' · ')}</p>}
                </div>
              ))}
            </div>
          </Section>
        );

        if (id === 'certifications' && certifications.length > 0) return (
          <Section title="Credentials" key="certifications">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {certifications.map(c => (
                <div key={c.id} style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '4px' }}>
                  <span style={{ fontSize: fs.b, fontWeight: 500, color: '#111827' }}>{c.name}</span>
                  <span style={{ fontSize: fs.m, color: '#9CA3AF' }}>{c.organization}</span>
                </div>
              ))}
            </div>
          </Section>
        );

        if (id === 'languages' && languages.length > 0) return (
          <Section title="Languages" key="languages">
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
              {languages.map(l => (
                <span key={l.id} style={{ fontSize: fs.b, color: '#374151', fontWeight: 300 }}>
                  <span style={{ color: '#111827', fontWeight: 500 }}>{l.language}</span> | {l.proficiency}
                </span>
              ))}
            </div>
          </Section>
        );

        if (id === 'achievements' && achievements.length > 0) return (
          <Section title="Awards" key="achievements">
            {achievements.map(a => (
              <div key={a.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', flexWrap: 'wrap' }}>
                <span style={{ fontSize: fs.b, color: '#374151', fontWeight: 300 }}>{a.title}{a.organization ? ` | ${a.organization}` : ''}</span>
                {a.date && <span style={{ fontSize: fs.m, color: accent }}>{formatDate(a.date)}</span>}
              </div>
            ))}
          </Section>
        );

        if (id === 'references' && references.length > 0) return (
          <Section title="References" key="references">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              {references.map(r => (
                <div key={r.id}>
                  <p style={{ fontSize: fs.b, fontWeight: 600, color: '#111827', margin: 0 }}>{r.name}</p>
                  <p style={{ fontSize: fs.m, color: '#6B7280', margin: '2px 0 0', fontWeight: 300 }}>{r.position}{r.company ? `, ${r.company}` : ''}</p>
                  {r.email && <p style={{ fontSize: fs.m, color: accent, margin: '2px 0 0' }}>{r.email}</p>}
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
                  <p key={i} style={{ fontSize: fs.b, color: '#4B5563', lineHeight: 1.7, fontWeight: 300, marginBottom: '3px' }}>- {item}</p>
                ))}
              </Section>
            ))}
          </React.Fragment>
        );
        return null;
      })}
    </div>
  );
}
