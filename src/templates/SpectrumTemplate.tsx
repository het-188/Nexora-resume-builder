import React from 'react';
import type { ResumeData } from '@/types/resume';
import { formatDate } from '@/utils/helpers';
import { useResume } from '@/context/ResumeContext';

interface TemplateProps { data: ResumeData; }

// DUAL COLUMN GRID | True equal two-column body layout, split header, grid structure
export function SpectrumTemplate({ data }: TemplateProps) {
  const { personal, education, experience, projects, skills, certifications, languages, achievements, references, customSections } = data;
  const { themeConfig } = useResume();
  const accent = themeConfig.accentColor;

  const fs = themeConfig.fontSize === 'compact'
    ? { name: '20px', subtitle: '10px', h: '8.5px', ih: '10px', b: '9px', m: '8px' }
    : themeConfig.fontSize === 'spacious'
    ? { name: '30px', subtitle: '14px', h: '11px', ih: '12.5px', b: '11px', m: '9.5px' }
    : { name: '24px', subtitle: '12px', h: '9.5px', ih: '11px', b: '10px', m: '9px' };

  const gap = themeConfig.spacing === 'tight' ? '12px' : themeConfig.spacing === 'relaxed' ? '26px' : '18px';
  const pad = themeConfig.spacing === 'tight' ? '22px' : themeConfig.spacing === 'relaxed' ? '44px' : '32px';

  const ColSection = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <div style={{ marginBottom: gap }}>
      <div style={{ borderBottom: `2px solid ${accent}`, paddingBottom: '4px', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
        <h2 style={{ fontSize: fs.h, fontWeight: 800, letterSpacing: '0.2em', color: '#111827', textTransform: 'uppercase', margin: 0 }}>{title}</h2>
      </div>
      {children}
    </div>
  );

  const sO = data.sectionOrder || ['summary', 'experience', 'education', 'projects', 'skills', 'certifications', 'languages', 'achievements', 'references', 'customSections'];

  return (
    <div style={{ minHeight: '100%', fontFamily: themeConfig.fontFamily, backgroundColor: '#FFFFFF', color: '#111827' }}>
      {/* Header */}
      <div style={{ backgroundColor: '#0F172A', padding: `${pad} ${pad} calc(${pad} * 0.75)` }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            {personal.avatar && (
              <img src={personal.avatar} alt="" style={{ width: '60px', height: '60px', borderRadius: '50%', objectFit: 'cover', border: `2px solid ${accent}`, marginBottom: '10px', display: 'block' }} />
            )}
            <h1 style={{ fontSize: fs.name, fontWeight: 900, color: '#FFFFFF', letterSpacing: '-0.02em', lineHeight: 1, margin: 0 }}>{personal.fullName}</h1>
            {personal.professionalTitle && (
              <p style={{ fontSize: fs.subtitle, color: accent, fontWeight: 500, margin: '6px 0 0' }}>{personal.professionalTitle}</p>
            )}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '3px' }}>
            {personal.email && <span style={{ fontSize: fs.m, color: '#9CA3AF', fontFamily: 'monospace' }}>{personal.email}</span>}
            {personal.phone && <span style={{ fontSize: fs.m, color: '#9CA3AF' }}>{personal.phone}</span>}
            {personal.location && <span style={{ fontSize: fs.m, color: '#9CA3AF' }}>{personal.location}</span>}
            {personal.linkedin && <span style={{ fontSize: fs.m, color: accent }}>{personal.linkedin}</span>}
            {personal.github && <span style={{ fontSize: fs.m, color: accent }}>{personal.github}</span>}
          </div>
        </div>
        {personal.summary && (
          <p style={{ fontSize: fs.b, color: '#9CA3AF', lineHeight: 1.75, marginTop: '16px', borderTop: `1px solid #1E293B`, paddingTop: '12px' }}>{personal.summary}</p>
        )}
      </div>

      {/* Two-column body */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0', padding: `${pad} 0` }}>
        {/* Left column */}
        <div style={{ padding: `0 ${pad}`, borderRight: '1px solid #F3F4F6', boxSizing: 'border-box' }}>
          {experience.length > 0 && sO.includes('experience') && (
            <ColSection title="Experience">
              <div style={{ display: 'flex', flexDirection: 'column', gap: gap }}>
                {experience.map(exp => (
                  <div key={exp.id}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '2px' }}>
                      <p style={{ fontSize: fs.ih, fontWeight: 700, color: '#111827', margin: 0 }}>{exp.role}</p>
                      <span style={{ fontSize: fs.m, color: accent, fontFamily: 'monospace' }}>{formatDate(exp.startDate)}{exp.startDate ? ' – ' : ''}{exp.current ? 'Now' : formatDate(exp.endDate)}</span>
                    </div>
                    <p style={{ fontSize: fs.b, color: '#6B7280', margin: '2px 0 0', fontWeight: 500 }}>{exp.company}{exp.location ? ` · ${exp.location}` : ''}</p>
                    {exp.responsibilities.filter(r => r).length > 0 && (
                      <ul style={{ marginTop: '5px', display: 'flex', flexDirection: 'column', gap: '2px', paddingLeft: 0, listStyle: 'none' }}>
                        {exp.responsibilities.filter(r => r).map((r, i) => (
                          <li key={i} style={{ fontSize: fs.b, color: '#374151', lineHeight: 1.6, paddingLeft: '12px', position: 'relative' }}>
                            <span style={{ position: 'absolute', left: 0, color: accent }}>›</span>{r}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </ColSection>
          )}

          {projects.length > 0 && sO.includes('projects') && (
            <ColSection title="Projects">
              <div style={{ display: 'flex', flexDirection: 'column', gap: gap }}>
                {projects.map(p => (
                  <div key={p.id} style={{ borderLeft: `2px solid ${accent}`, paddingLeft: '10px' }}>
                    <p style={{ fontSize: fs.ih, fontWeight: 700, color: '#111827', margin: 0 }}>{p.name}</p>
                    {p.description && <p style={{ fontSize: fs.b, color: '#374151', lineHeight: 1.6, margin: '3px 0 0' }}>{p.description}</p>}
                    {p.technologies.length > 0 && <p style={{ fontSize: fs.m, color: accent, margin: '3px 0 0', fontFamily: 'monospace' }}>{p.technologies.join(' · ')}</p>}
                  </div>
                ))}
              </div>
            </ColSection>
          )}

          {achievements.length > 0 && sO.includes('achievements') && (
            <ColSection title="Achievements">
              {achievements.map(a => (
                <div key={a.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px', flexWrap: 'wrap', gap: '4px' }}>
                  <span style={{ fontSize: fs.b, color: '#374151', fontWeight: 500 }}>{a.title}{a.organization ? ` | ${a.organization}` : ''}</span>
                  {a.date && <span style={{ fontSize: fs.m, color: accent }}>{formatDate(a.date)}</span>}
                </div>
              ))}
            </ColSection>
          )}
        </div>

        {/* Right column */}
        <div style={{ padding: `0 ${pad}`, boxSizing: 'border-box' }}>
          {education.length > 0 && sO.includes('education') && (
            <ColSection title="Education">
              <div style={{ display: 'flex', flexDirection: 'column', gap: gap }}>
                {education.map(edu => (
                  <div key={edu.id}>
                    <p style={{ fontSize: fs.ih, fontWeight: 700, color: '#111827', margin: 0 }}>{edu.degree}{edu.field ? ` in ${edu.field}` : ''}</p>
                    <p style={{ fontSize: fs.b, color: '#6B7280', margin: '2px 0 0' }}>{edu.institution}</p>
                    <p style={{ fontSize: fs.m, color: accent, margin: '2px 0 0' }}>{formatDate(edu.startDate)}{edu.startDate ? ' – ' : ''}{edu.current ? 'Present' : formatDate(edu.endDate)}</p>
                    {edu.grade && <p style={{ fontSize: fs.m, color: '#9CA3AF', margin: '1px 0 0' }}>GPA: {edu.grade}</p>}
                  </div>
                ))}
              </div>
            </ColSection>
          )}

          {skills.length > 0 && sO.includes('skills') && (
            <ColSection title="Skills">
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                {skills.map(s => (
                  <span key={s.id} style={{ fontSize: fs.b, color: '#374151', backgroundColor: '#F9FAFB', border: '1px solid #E5E7EB', borderRadius: '4px', padding: '3px 9px', fontWeight: 500 }}>{s.name}</span>
                ))}
              </div>
            </ColSection>
          )}

          {certifications.length > 0 && sO.includes('certifications') && (
            <ColSection title="Certifications">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '7px' }}>
                {certifications.map(c => (
                  <div key={c.id} style={{ borderLeft: `2px solid ${accent}`, paddingLeft: '8px' }}>
                    <p style={{ fontSize: fs.b, fontWeight: 600, color: '#111827', margin: 0 }}>{c.name}</p>
                    <p style={{ fontSize: fs.m, color: '#9CA3AF', margin: '1px 0 0' }}>{c.organization}</p>
                  </div>
                ))}
              </div>
            </ColSection>
          )}

          {languages.length > 0 && sO.includes('languages') && (
            <ColSection title="Languages">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                {languages.map(l => (
                  <div key={l.id} style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: fs.b, color: '#374151', fontWeight: 500 }}>{l.language}</span>
                    <span style={{ fontSize: fs.m, color: '#9CA3AF' }}>{l.proficiency}</span>
                  </div>
                ))}
              </div>
            </ColSection>
          )}

          {references.length > 0 && sO.includes('references') && (
            <ColSection title="References">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {references.map(r => (
                  <div key={r.id}>
                    <p style={{ fontSize: fs.b, fontWeight: 700, color: '#111827', margin: 0 }}>{r.name}</p>
                    <p style={{ fontSize: fs.m, color: '#6B7280', margin: '1px 0 0' }}>{r.position}{r.company ? `, ${r.company}` : ''}</p>
                    {r.email && <p style={{ fontSize: fs.m, color: accent, margin: '1px 0 0' }}>{r.email}</p>}
                  </div>
                ))}
              </div>
            </ColSection>
          )}

          {customSections.length > 0 && sO.includes('customSections') && customSections.map(cs => cs.title && cs.items.length > 0 && (
            <ColSection title={cs.title} key={cs.id}>
              {cs.items.map((item, i) => (
                <p key={i} style={{ fontSize: fs.b, color: '#374151', lineHeight: 1.6, paddingLeft: '12px', position: 'relative', marginBottom: '3px' }}>
                  <span style={{ position: 'absolute', left: 0, color: accent }}>›</span>{item}
                </p>
              ))}
            </ColSection>
          ))}
        </div>
      </div>
    </div>
  );
}
