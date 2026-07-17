import React from 'react';
import type { ResumeData } from '@/types/resume';
import { formatDate } from '@/utils/helpers';
import { useResume } from '@/context/ResumeContext';

interface TemplateProps { data: ResumeData; }

// LUXURY GOLD | Dark navy header, gold accent, off-white body, executive gravitas
export function PrestigeTemplate({ data }: TemplateProps) {
  const { personal, education, experience, projects, skills, certifications, languages, achievements, references, customSections } = data;
  const { themeConfig } = useResume();
  const accent = themeConfig.accentColor;

  const fs = themeConfig.fontSize === 'compact'
    ? { name: '20px', subtitle: '10px', h: '8px', ih: '10px', b: '9px', m: '8px' }
    : themeConfig.fontSize === 'spacious'
    ? { name: '30px', subtitle: '14px', h: '10.5px', ih: '12.5px', b: '11.5px', m: '10px' }
    : { name: '24px', subtitle: '12px', h: '9px', ih: '11px', b: '10px', m: '9px' };

  const gap = themeConfig.spacing === 'tight' ? '12px' : themeConfig.spacing === 'relaxed' ? '26px' : '18px';
  const pad = themeConfig.spacing === 'tight' ? '24px' : themeConfig.spacing === 'relaxed' ? '48px' : '36px';

  const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <div style={{ marginBottom: gap }}>
      <div style={{ display:'flex', alignItems:'center', gap:'10px', marginBottom:'10px' }}>
        <div style={{ width:'28px', height:'1px', backgroundColor: accent }} />
        <h2 style={{ fontSize: fs.h, fontWeight:800, letterSpacing:'0.28em', color:'#334155', textTransform:'uppercase', margin:0 }}>{title}</h2>
        <div style={{ flex:1, height:'1px', backgroundColor:'#E2E8F0' }} />
      </div>
      {children}
    </div>
  );

  const sO = data.sectionOrder || ['summary','experience','education','projects','skills','certifications','languages','achievements','references','customSections'];
  const sections = sO.filter(s => ['summary','experience','education','projects','skills','certifications','languages','achievements','references','customSections'].includes(s));

  return (
    <div style={{ minHeight:'100%', fontFamily: themeConfig.fontFamily, backgroundColor:'#FAFAF8', color:'#1E293B' }}>
      {/* Dark Navy Header */}
      <div style={{ backgroundColor:'#0A1628', padding:`${pad} ${pad} calc(${pad} - 8px)`, position:'relative' }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-end' }}>
          <div>
            {personal.avatar && (
              <img src={personal.avatar} alt="" style={{ width:'64px', height:'64px', borderRadius:'50%', objectFit:'cover', border:`2px solid ${accent}`, marginBottom:'12px' }} />
            )}
            <h1 style={{ fontSize: fs.name, fontWeight:800, color:'#FFFFFF', letterSpacing:'0.04em', lineHeight:1.1, textTransform:'uppercase', margin:0 }}>{personal.fullName}</h1>
            {personal.professionalTitle && (
              <p style={{ fontSize: fs.subtitle, color: accent, fontWeight:500, marginTop:'5px', letterSpacing:'0.08em' }}>{personal.professionalTitle}</p>
            )}
          </div>
          <div style={{ display:'flex', flexDirection:'column', alignItems:'flex-end', gap:'3px', marginBottom:'4px' }}>
            {personal.email && <span style={{ fontSize: fs.m, color:'#94A3B8', fontFamily:'monospace' }}>{personal.email}</span>}
            {personal.phone && <span style={{ fontSize: fs.m, color:'#94A3B8' }}>{personal.phone}</span>}
            {personal.location && <span style={{ fontSize: fs.m, color:'#94A3B8' }}>{personal.location}</span>}
            {personal.linkedin && <span style={{ fontSize: fs.m, color: accent }}>{personal.linkedin}</span>}
            {personal.github && <span style={{ fontSize: fs.m, color: accent }}>{personal.github}</span>}
          </div>
        </div>
        <div style={{ height:'2px', background:`linear-gradient(to right, ${accent}, transparent)`, marginTop:'16px' }} />
      </div>

      {/* Body */}
      <div style={{ padding: pad }}>
        {sections.map(id => {
          if (id === 'summary' && personal.summary) return (
            <Section title="Executive Summary" key="summary">
              <p style={{ fontSize: fs.b, color:'#475569', lineHeight:1.8, fontStyle:'italic' }}>{personal.summary}</p>
            </Section>
          );

          if (id === 'experience' && experience.length > 0) return (
            <Section title="Professional Experience" key="experience">
              <div style={{ display:'flex', flexDirection:'column', gap: gap }}>
                {experience.map(exp => (
                  <div key={exp.id} style={{ paddingLeft:'16px', borderLeft:`2px solid ${accent}` }}>
                    <div style={{ display:'flex', justifyContent:'space-between', alignItems:'baseline', flexWrap:'wrap', gap:'4px' }}>
                      <div>
                        <span style={{ fontSize: fs.ih, fontWeight:700, color:'#0F172A' }}>{exp.role}</span>
                        <span style={{ fontSize: fs.b, color:'#475569', marginLeft:'8px', fontWeight:500 }}>{exp.company}</span>
                        {exp.location && <span style={{ fontSize: fs.m, color:'#94A3B8', marginLeft:'6px' }}>· {exp.location}</span>}
                      </div>
                      <span style={{ fontSize: fs.m, color: accent, fontFamily:'monospace', fontWeight:600 }}>
                        {formatDate(exp.startDate)}{exp.startDate?' – ':''}{exp.current?'Present':formatDate(exp.endDate)}
                      </span>
                    </div>
                    {exp.responsibilities.filter(r=>r).length > 0 && (
                      <ul style={{ marginTop:'6px', display:'flex', flexDirection:'column', gap:'3px', paddingLeft:0, listStyle:'none' }}>
                        {exp.responsibilities.filter(r=>r).map((r,i) => (
                          <li key={i} style={{ fontSize: fs.b, color:'#475569', lineHeight:1.65, paddingLeft:'14px', position:'relative' }}>
                            <span style={{ position:'absolute', left:0, color: accent, fontWeight:700 }}>◆</span>{r}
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
              <div style={{ display:'flex', flexDirection:'column', gap: gap }}>
                {education.map(edu => (
                  <div key={edu.id} style={{ display:'flex', justifyContent:'space-between', flexWrap:'wrap', gap:'4px' }}>
                    <div>
                      <p style={{ fontSize: fs.ih, fontWeight:700, color:'#0F172A', margin:0 }}>{edu.degree}{edu.field ? ` in ${edu.field}` : ''}</p>
                      <p style={{ fontSize: fs.b, color:'#475569', margin:'2px 0 0' }}>{edu.institution}{edu.location ? ` · ${edu.location}` : ''}</p>
                      {edu.grade && <p style={{ fontSize: fs.m, color:'#94A3B8', margin:'2px 0 0' }}>GPA: {edu.grade}</p>}
                    </div>
                    <span style={{ fontSize: fs.m, color: accent, fontFamily:'monospace', fontWeight:600 }}>{formatDate(edu.startDate)}{edu.startDate?' – ':''}{edu.current?'Present':formatDate(edu.endDate)}</span>
                  </div>
                ))}
              </div>
            </Section>
          );

          if (id === 'skills' && skills.length > 0) return (
            <Section title="Core Competencies" key="skills">
              <div style={{ display:'flex', flexWrap:'wrap', gap:'6px' }}>
                {skills.map(s => (
                  <span key={s.id} style={{ fontSize: fs.b, color:'#334155', backgroundColor:'#fff', border:`1px solid #E2E8F0`, borderBottom:`2px solid ${accent}`, borderRadius:'4px', padding:'4px 10px', fontWeight:500 }}>
                    {s.name}
                  </span>
                ))}
              </div>
            </Section>
          );

          if (id === 'projects' && projects.length > 0) return (
            <Section title="Selected Projects" key="projects">
              <div style={{ display:'flex', flexDirection:'column', gap: gap }}>
                {projects.map(p => (
                  <div key={p.id} style={{ display:'grid', gridTemplateColumns:'3px 1fr', gap:'12px' }}>
                    <div style={{ backgroundColor: accent, borderRadius:'2px' }} />
                    <div>
                      <p style={{ fontSize: fs.ih, fontWeight:700, color:'#0F172A', margin:0 }}>{p.name}</p>
                      {p.description && <p style={{ fontSize: fs.b, color:'#475569', lineHeight:1.65, margin:'4px 0 0' }}>{p.description}</p>}
                      {p.technologies.length > 0 && (
                        <p style={{ fontSize: fs.m, color: accent, margin:'5px 0 0', fontFamily:'monospace' }}>{p.technologies.join(' · ')}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </Section>
          );

          if (id === 'certifications' && certifications.length > 0) return (
            <Section title="Certifications" key="certifications">
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'10px' }}>
                {certifications.map(c => (
                  <div key={c.id} style={{ backgroundColor:'#fff', border:'1px solid #E2E8F0', borderRadius:'4px', padding:'8px 12px' }}>
                    <p style={{ fontSize: fs.b, fontWeight:600, color:'#0F172A', margin:0 }}>{c.name}</p>
                    <p style={{ fontSize: fs.m, color:'#94A3B8', margin:'2px 0 0' }}>{c.organization}</p>
                  </div>
                ))}
              </div>
            </Section>
          );

          if (id === 'languages' && languages.length > 0) return (
            <Section title="Languages" key="languages">
              <div style={{ display:'flex', flexWrap:'wrap', gap:'16px' }}>
                {languages.map(l => (
                  <div key={l.id} style={{ textAlign:'center' }}>
                    <p style={{ fontSize: fs.b, fontWeight:600, color:'#334155', margin:0 }}>{l.language}</p>
                    <p style={{ fontSize: fs.m, color: accent, margin:'2px 0 0' }}>{l.proficiency}</p>
                  </div>
                ))}
              </div>
            </Section>
          );

          if (id === 'achievements' && achievements.length > 0) return (
            <Section title="Awards & Recognition" key="achievements">
              {achievements.map(a => (
                <div key={a.id} style={{ display:'flex', justifyContent:'space-between', marginBottom:'6px', flexWrap:'wrap' }}>
                  <span style={{ fontSize: fs.b, color:'#334155', fontWeight:500 }}>◆ {a.title}{a.organization ? ` | ${a.organization}` : ''}</span>
                  {a.date && <span style={{ fontSize: fs.m, color: accent, fontFamily:'monospace' }}>{formatDate(a.date)}</span>}
                </div>
              ))}
            </Section>
          );

          if (id === 'references' && references.length > 0) return (
            <Section title="References" key="references">
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'12px' }}>
                {references.map(r => (
                  <div key={r.id} style={{ backgroundColor:'#fff', border:'1px solid #E2E8F0', borderRadius:'4px', padding:'10px 12px' }}>
                    <p style={{ fontSize: fs.b, fontWeight:700, color:'#0F172A', margin:0 }}>{r.name}</p>
                    <p style={{ fontSize: fs.m, color:'#64748B', margin:'2px 0 0' }}>{r.position}{r.company ? `, ${r.company}` : ''}</p>
                    {r.email && <p style={{ fontSize: fs.m, color:'#94A3B8', margin:'2px 0 0' }}>{r.email}</p>}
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
                    <p key={i} style={{ fontSize: fs.b, color:'#475569', lineHeight:1.65, paddingLeft:'14px', position:'relative', marginBottom:'3px' }}>
                      <span style={{ position:'absolute', left:0, color: accent }}>◆</span>{item}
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
