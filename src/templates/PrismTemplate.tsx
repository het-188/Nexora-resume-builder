import React from 'react';
import type { ResumeData } from '@/types/resume';
import { formatDate } from '@/utils/helpers';
import { useResume } from '@/context/ResumeContext';

interface TemplateProps { data: ResumeData; }

// STARTUP MODERN | Bold split header, colored dot section markers, energetic startup feel
export function PrismTemplate({ data }: TemplateProps) {
  const { personal, education, experience, projects, skills, certifications, languages, achievements, references, customSections } = data;
  const { themeConfig } = useResume();
  const accent = themeConfig.accentColor;

  const fs = themeConfig.fontSize === 'compact'
    ? { name: '20px', subtitle: '10px', h: '8.5px', ih: '10.5px', b: '9.5px', m: '8.5px' }
    : themeConfig.fontSize === 'spacious'
    ? { name: '32px', subtitle: '14px', h: '11px', ih: '13px', b: '12px', m: '10.5px' }
    : { name: '26px', subtitle: '12px', h: '9.5px', ih: '11.5px', b: '10.5px', m: '9px' };

  const gap = themeConfig.spacing === 'tight' ? '12px' : themeConfig.spacing === 'relaxed' ? '26px' : '18px';
  const pad = themeConfig.spacing === 'tight' ? '24px' : themeConfig.spacing === 'relaxed' ? '48px' : '34px';

  const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <div style={{ marginBottom: gap }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
        <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: accent, flexShrink: 0 }} />
        <h2 style={{ fontSize: fs.h, fontWeight: 800, letterSpacing: '0.2em', color: '#111827', textTransform: 'uppercase', margin: 0 }}>{title}</h2>
        <div style={{ flex: 1, height: '1px', backgroundColor: '#F3F4F6' }} />
      </div>
      {children}
    </div>
  );

  const sO = data.sectionOrder || ['summary', 'experience', 'education', 'projects', 'skills', 'certifications', 'languages', 'achievements', 'references', 'customSections'];
  const sections = sO.filter(s => ['summary', 'experience', 'education', 'projects', 'skills', 'certifications', 'languages', 'achievements', 'references', 'customSections'].includes(s));

  return (
    <div style={{ minHeight: '100%', fontFamily: themeConfig.fontFamily, backgroundColor: '#FFFFFF', color: '#111827' }}>
      {/* Bold split header */}
      <div style={{ padding: `${pad} ${pad} calc(${pad} * 0.75)`, borderBottom: `3px solid ${accent}` }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '24px', flexWrap: 'wrap' }}>
          <div>
            {personal.avatar && (
              <img src={personal.avatar} alt="" style={{ width: '60px', height: '60px', borderRadius: '12px', objectFit: 'cover', marginBottom: '10px', display: 'block' }} />
            )}
            <h1 style={{ fontSize: fs.name, fontWeight: 900, color: '#111827', letterSpacing: '-0.02em', lineHeight: 1, margin: 0 }}>{personal.fullName}</h1>
            {personal.professionalTitle && (
              <p style={{ fontSize: fs.subtitle, color: accent, fontWeight: 600, margin: '5px 0 0', letterSpacing: '0.04em', textTransform: 'uppercase' }}>{personal.professionalTitle}</p>
            )}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', alignItems: 'flex-end' }}>
            {personal.email && <span style={{ fontSize: fs.m, color: '#4B5563', fontFamily: 'monospace' }}>{personal.email}</span>}
            {personal.phone && <span style={{ fontSize: fs.m, color: '#4B5563' }}>{personal.phone}</span>}
            {personal.location && <span style={{ fontSize: fs.m, color: '#4B5563' }}>{personal.location}</span>}
            {personal.linkedin && <span style={{ fontSize: fs.m, color: accent }}>{personal.linkedin}</span>}
            {personal.github && <span style={{ fontSize: fs.m, color: accent }}>{personal.github}</span>}
            {personal.portfolio && <span style={{ fontSize: fs.m, color: accent }}>{personal.portfolio}</span>}
          </div>
        </div>
      </div>

      <div style={{ padding: pad }}>
        {sections.map(id => {
          if (id === 'summary' && personal.summary) return (
            <Section title="About Me" key="summary">
              <p style={{ fontSize: fs.b, color: '#374151', lineHeight: 1.8, borderLeft: `3px solid ${accent}`, paddingLeft: '12px' }}>{personal.summary}</p>
            </Section>
          );

          if (id === 'experience' && experience.length > 0) return (
            <Section title="Experience" key="experience">
              <div style={{ display: 'flex', flexDirection: 'column', gap: gap }}>
                {experience.map(exp => (
                  <div key={exp.id} style={{ backgroundColor: '#FAFAFA', border: '1px solid #F3F4F6', borderRadius: '8px', padding: '12px 14px', borderLeft: `4px solid ${accent}` }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '4px' }}>
                      <div>
                        <span style={{ fontSize: fs.ih, fontWeight: 800, color: '#111827' }}>{exp.role}</span>
                        <span style={{ fontSize: fs.b, color: '#6B7280', marginLeft: '8px', fontWeight: 500 }}>{exp.company}{exp.location ? ` · ${exp.location}` : ''}</span>
                      </div>
                      <span style={{ fontSize: fs.m, color: accent, fontFamily: 'monospace', fontWeight: 700 }}>
                        {formatDate(exp.startDate)}{exp.startDate ? ' – ' : ''}{exp.current ? 'Now' : formatDate(exp.endDate)}
                      </span>
                    </div>
                    {exp.responsibilities.filter(r => r).length > 0 && (
                      <ul style={{ marginTop: '8px', display: 'flex', flexDirection: 'column', gap: '3px', paddingLeft: 0, listStyle: 'none' }}>
                        {exp.responsibilities.filter(r => r).map((r, i) => (
                          <li key={i} style={{ fontSize: fs.b, color: '#374151', lineHeight: 1.65, paddingLeft: '14px', position: 'relative' }}>
                            <span style={{ position: 'absolute', left: 0, color: accent, fontWeight: 700 }}>→</span>{r}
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
                  <div key={edu.id} style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '4px', paddingBottom: '8px', borderBottom: '1px solid #F3F4F6' }}>
                    <div>
                      <p style={{ fontSize: fs.ih, fontWeight: 700, color: '#111827', margin: 0 }}>{edu.degree}{edu.field ? ` in ${edu.field}` : ''}</p>
                      <p style={{ fontSize: fs.b, color: '#6B7280', margin: '2px 0 0' }}>{edu.institution}</p>
                      {edu.grade && <p style={{ fontSize: fs.m, color: '#9CA3AF', margin: '2px 0 0' }}>GPA: {edu.grade}</p>}
                    </div>
                    <span style={{ fontSize: fs.m, color: accent, fontFamily: 'monospace', fontWeight: 600 }}>{formatDate(edu.startDate)}{edu.startDate ? ' – ' : ''}{edu.current ? 'Now' : formatDate(edu.endDate)}</span>
                  </div>
                ))}
              </div>
            </Section>
          );

          if (id === 'skills' && skills.length > 0) return (
            <Section title="Skills" key="skills">
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {skills.map(s => (
                  <span key={s.id} style={{ fontSize: fs.b, color: accent, backgroundColor: `${accent}14`, border: `1px solid ${accent}35`, borderRadius: '6px', padding: '3px 12px', fontWeight: 600 }}>{s.name}</span>
                ))}
              </div>
            </Section>
          );

          if (id === 'projects' && projects.length > 0) return (
            <Section title="Projects" key="projects">
              <div style={{ display: 'flex', flexDirection: 'column', gap: gap }}>
                {projects.map(p => (
                  <div key={p.id} style={{ borderLeft: `3px solid ${accent}`, paddingLeft: '12px' }}>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', flexWrap: 'wrap' }}>
                      <p style={{ fontSize: fs.ih, fontWeight: 800, color: '#111827', margin: 0 }}>{p.name}</p>
                      {p.liveLink && <span style={{ fontSize: fs.m, color: accent }}>↗ {p.liveLink}</span>}
                    </div>
                    {p.description && <p style={{ fontSize: fs.b, color: '#374151', lineHeight: 1.65, margin: '4px 0 0' }}>{p.description}</p>}
                    {p.technologies.length > 0 && (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginTop: '6px' }}>
                        {p.technologies.map((t, i) => <span key={i} style={{ fontSize: fs.m, color: '#374151', backgroundColor: '#F3F4F6', borderRadius: '4px', padding: '1px 7px' }}>{t}</span>)}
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
                  <div key={c.id} style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: accent, flexShrink: 0 }} />
                    <div>
                      <p style={{ fontSize: fs.b, fontWeight: 600, color: '#111827', margin: 0 }}>{c.name}</p>
                      <p style={{ fontSize: fs.m, color: '#9CA3AF', margin: '1px 0 0' }}>{c.organization}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Section>
          );

          if (id === 'languages' && languages.length > 0) return (
            <Section title="Languages" key="languages">
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                {languages.map(l => (
                  <div key={l.id} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: accent }} />
                    <span style={{ fontSize: fs.b, color: '#374151' }}><strong>{l.language}</strong> – {l.proficiency}</span>
                  </div>
                ))}
              </div>
            </Section>
          );

          if (id === 'achievements' && achievements.length > 0) return (
            <Section title="Achievements" key="achievements">
              {achievements.map(a => (
                <div key={a.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', flexWrap: 'wrap', gap: '4px' }}>
                  <span style={{ fontSize: fs.b, color: '#374151', fontWeight: 600 }}>→ {a.title}{a.organization ? ` | ${a.organization}` : ''}</span>
                  {a.date && <span style={{ fontSize: fs.m, color: accent, fontFamily: 'monospace' }}>{formatDate(a.date)}</span>}
                </div>
              ))}
            </Section>
          );

          if (id === 'references' && references.length > 0) return (
            <Section title="References" key="references">
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                {references.map(r => (
                  <div key={r.id} style={{ backgroundColor: '#FAFAFA', border: '1px solid #F3F4F6', borderRadius: '6px', padding: '8px 10px' }}>
                    <p style={{ fontSize: fs.b, fontWeight: 700, color: '#111827', margin: 0 }}>{r.name}</p>
                    <p style={{ fontSize: fs.m, color: '#6B7280', margin: '2px 0 0' }}>{r.position}{r.company ? `, ${r.company}` : ''}</p>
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
                    <p key={i} style={{ fontSize: fs.b, color: '#374151', lineHeight: 1.65, paddingLeft: '14px', position: 'relative', marginBottom: '3px' }}>
                      <span style={{ position: 'absolute', left: 0, color: accent }}>→</span>{item}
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
