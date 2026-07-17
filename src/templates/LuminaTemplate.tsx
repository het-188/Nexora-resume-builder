import React from 'react';
import type { ResumeData } from '@/types/resume';
import { formatDate } from '@/utils/helpers';
import { useResume } from '@/context/ResumeContext';

interface TemplateProps { data: ResumeData; }

// APPLE MINIMAL | Centered layout, ultra-clean, SF-inspired, large photo support
export function LuminaTemplate({ data }: TemplateProps) {
  const { personal, education, experience, projects, skills, certifications, languages, achievements, references, customSections } = data;
  const { themeConfig } = useResume();
  const accent = themeConfig.accentColor;

  const fs = themeConfig.fontSize === 'compact'
    ? { name: '22px', subtitle: '11px', h: '8.5px', ih: '10.5px', b: '9.5px', m: '8.5px' }
    : themeConfig.fontSize === 'spacious'
    ? { name: '36px', subtitle: '16px', h: '11px', ih: '13px', b: '12px', m: '10.5px' }
    : { name: '30px', subtitle: '13px', h: '9.5px', ih: '11.5px', b: '10.5px', m: '9px' };

  const gap = themeConfig.spacing === 'tight' ? '14px' : themeConfig.spacing === 'relaxed' ? '32px' : '22px';
  const pad = themeConfig.spacing === 'tight' ? '32px' : themeConfig.spacing === 'relaxed' ? '64px' : '48px';

  const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <div style={{ marginBottom: gap }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '10px' }}>
        <div style={{ flex: 1, height: '0.5px', backgroundColor: '#E5E7EB' }} />
        <h2 style={{ fontSize: fs.h, fontWeight: 700, letterSpacing: '0.22em', color: '#6B7280', textTransform: 'uppercase', margin: 0 }}>{title}</h2>
        <div style={{ flex: 1, height: '0.5px', backgroundColor: '#E5E7EB' }} />
      </div>
      {children}
    </div>
  );

  const sO = data.sectionOrder || ['summary', 'experience', 'education', 'projects', 'skills', 'certifications', 'languages', 'achievements', 'references', 'customSections'];
  const sections = sO.filter(s => ['summary', 'experience', 'education', 'projects', 'skills', 'certifications', 'languages', 'achievements', 'references', 'customSections'].includes(s));

  return (
    <div style={{ minHeight: '100%', fontFamily: themeConfig.fontFamily, backgroundColor: '#FFFFFF', color: '#111827', padding: pad, boxSizing: 'border-box' }}>
      {/* Centered Apple-style header */}
      <div style={{ textAlign: 'center', marginBottom: gap }}>
        {personal.avatar && (
          <img src={personal.avatar} alt="" style={{ width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover', border: `3px solid ${accent}`, marginBottom: '16px', display: 'inline-block' }} />
        )}
        <h1 style={{ fontSize: fs.name, fontWeight: 700, color: '#111827', letterSpacing: '-0.03em', lineHeight: 1.05, margin: 0 }}>{personal.fullName}</h1>
        {personal.professionalTitle && (
          <p style={{ fontSize: fs.subtitle, color: accent, fontWeight: 400, margin: '6px 0 0', letterSpacing: '0.03em' }}>{personal.professionalTitle}</p>
        )}
        <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '16px', marginTop: '12px' }}>
          {[personal.email, personal.phone, personal.location].filter(Boolean).map((v, i) => (
            <span key={i} style={{ fontSize: fs.m, color: '#6B7280' }}>{v}</span>
          ))}
        </div>
        {(personal.linkedin || personal.github || personal.portfolio) && (
          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '12px', marginTop: '6px' }}>
            {[personal.linkedin, personal.github, personal.portfolio].filter(Boolean).map((v, i) => (
              <span key={i} style={{ fontSize: fs.m, color: accent }}>{v}</span>
            ))}
          </div>
        )}
      </div>

      {sections.map(id => {
        if (id === 'summary' && personal.summary) return (
          <Section title="About" key="summary">
            <p style={{ fontSize: fs.b, color: '#374151', lineHeight: 1.85, textAlign: 'center', maxWidth: '560px', margin: '0 auto' }}>{personal.summary}</p>
          </Section>
        );

        if (id === 'experience' && experience.length > 0) return (
          <Section title="Experience" key="experience">
            <div style={{ display: 'flex', flexDirection: 'column', gap: gap }}>
              {experience.map(exp => (
                <div key={exp.id} style={{ display: 'grid', gridTemplateColumns: '120px 1fr', gap: '16px' }}>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ fontSize: fs.m, color: '#9CA3AF', margin: 0, lineHeight: 1.5 }}>{formatDate(exp.startDate)}</p>
                    <p style={{ fontSize: fs.m, color: '#9CA3AF', margin: 0, lineHeight: 1.5 }}>{exp.current ? 'Present' : formatDate(exp.endDate)}</p>
                    {exp.location && <p style={{ fontSize: fs.m, color: '#D1D5DB', margin: '3px 0 0' }}>{exp.location}</p>}
                  </div>
                  <div style={{ borderLeft: `1.5px solid ${accent}`, paddingLeft: '16px' }}>
                    <p style={{ fontSize: fs.ih, fontWeight: 700, color: '#111827', margin: 0 }}>{exp.role}</p>
                    <p style={{ fontSize: fs.b, color: '#6B7280', margin: '2px 0 0' }}>{exp.company}</p>
                    {exp.responsibilities.filter(r => r).length > 0 && (
                      <ul style={{ marginTop: '8px', display: 'flex', flexDirection: 'column', gap: '4px', paddingLeft: 0, listStyle: 'none' }}>
                        {exp.responsibilities.filter(r => r).map((r, i) => (
                          <li key={i} style={{ fontSize: fs.b, color: '#374151', lineHeight: 1.7, paddingLeft: '12px', position: 'relative' }}>
                            <span style={{ position: 'absolute', left: 0, color: accent }}>·</span>{r}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Section>
        );

        if (id === 'education' && education.length > 0) return (
          <Section title="Education" key="education">
            <div style={{ display: 'flex', flexDirection: 'column', gap: gap }}>
              {education.map(edu => (
                <div key={edu.id} style={{ display: 'grid', gridTemplateColumns: '120px 1fr', gap: '16px' }}>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ fontSize: fs.m, color: '#9CA3AF', margin: 0 }}>{formatDate(edu.startDate)}</p>
                    <p style={{ fontSize: fs.m, color: '#9CA3AF', margin: 0 }}>{edu.current ? 'Present' : formatDate(edu.endDate)}</p>
                  </div>
                  <div style={{ borderLeft: `1.5px solid ${accent}`, paddingLeft: '16px' }}>
                    <p style={{ fontSize: fs.ih, fontWeight: 700, color: '#111827', margin: 0 }}>{edu.degree}{edu.field ? ` in ${edu.field}` : ''}</p>
                    <p style={{ fontSize: fs.b, color: '#6B7280', margin: '2px 0 0' }}>{edu.institution}</p>
                    {edu.grade && <p style={{ fontSize: fs.m, color: '#9CA3AF', margin: '2px 0 0' }}>GPA {edu.grade}</p>}
                  </div>
                </div>
              ))}
            </div>
          </Section>
        );

        if (id === 'skills' && skills.length > 0) return (
          <Section title="Skills" key="skills">
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '6px' }}>
              {skills.map(s => (
                <span key={s.id} style={{ fontSize: fs.b, color: '#374151', backgroundColor: '#F9FAFB', border: '1px solid #E5E7EB', borderRadius: '20px', padding: '4px 14px', fontWeight: 500 }}>{s.name}</span>
              ))}
            </div>
          </Section>
        );

        if (id === 'projects' && projects.length > 0) return (
          <Section title="Projects" key="projects">
            <div style={{ display: 'flex', flexDirection: 'column', gap: gap }}>
              {projects.map(p => (
                <div key={p.id} style={{ textAlign: 'center' }}>
                  <p style={{ fontSize: fs.ih, fontWeight: 700, color: '#111827', margin: 0 }}>{p.name}</p>
                  {p.description && <p style={{ fontSize: fs.b, color: '#374151', lineHeight: 1.7, margin: '5px auto 0', maxWidth: '500px' }}>{p.description}</p>}
                  {p.technologies.length > 0 && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '4px', marginTop: '6px' }}>
                      {p.technologies.map((t, i) => <span key={i} style={{ fontSize: fs.m, color: accent, backgroundColor: `${accent}12`, borderRadius: '10px', padding: '1px 8px' }}>{t}</span>)}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </Section>
        );

        if (id === 'certifications' && certifications.length > 0) return (
          <Section title="Certifications" key="certifications">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '7px' }}>
              {certifications.map(c => (
                <div key={c.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '4px' }}>
                  <span style={{ fontSize: fs.b, fontWeight: 600, color: '#111827' }}>{c.name}</span>
                  <span style={{ fontSize: fs.m, color: '#9CA3AF' }}>{c.organization}</span>
                </div>
              ))}
            </div>
          </Section>
        );

        if (id === 'languages' && languages.length > 0) return (
          <Section title="Languages" key="languages">
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '16px' }}>
              {languages.map(l => (
                <span key={l.id} style={{ fontSize: fs.b, color: '#374151' }}><strong>{l.language}</strong> · {l.proficiency}</span>
              ))}
            </div>
          </Section>
        );

        if (id === 'achievements' && achievements.length > 0) return (
          <Section title="Recognition" key="achievements">
            {achievements.map(a => (
              <div key={a.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', flexWrap: 'wrap' }}>
                <span style={{ fontSize: fs.b, color: '#374151', fontWeight: 500 }}>{a.title}{a.organization ? ` | ${a.organization}` : ''}</span>
                {a.date && <span style={{ fontSize: fs.m, color: '#9CA3AF' }}>{formatDate(a.date)}</span>}
              </div>
            ))}
          </Section>
        );

        if (id === 'references' && references.length > 0) return (
          <Section title="References" key="references">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
              {references.map(r => (
                <div key={r.id} style={{ textAlign: 'center' }}>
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
                  <p key={i} style={{ fontSize: fs.b, color: '#374151', lineHeight: 1.7, textAlign: 'center', marginBottom: '3px' }}>{item}</p>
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
