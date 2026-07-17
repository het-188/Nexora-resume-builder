import React from 'react';
import type { ResumeData } from '@/types/resume';
import { formatDate } from '@/utils/helpers';
import { useResume } from '@/context/ResumeContext';

interface TemplateProps { data: ResumeData; }

// CORPORATE BOLD | Full-width colored section bars, strong dual-column header, chip skills
export function VertexTemplate({ data }: TemplateProps) {
  const { personal, education, experience, projects, skills, certifications, languages, achievements, references, customSections } = data;
  const { themeConfig } = useResume();
  const accent = themeConfig.accentColor;

  const fs = themeConfig.fontSize === 'compact'
    ? { name: '20px', subtitle: '10px', h: '8.5px', ih: '10px', b: '9px', m: '8px' }
    : themeConfig.fontSize === 'spacious'
    ? { name: '30px', subtitle: '14px', h: '11px', ih: '13px', b: '11.5px', m: '10px' }
    : { name: '25px', subtitle: '12px', h: '9.5px', ih: '11px', b: '10px', m: '9px' };

  const gap = themeConfig.spacing === 'tight' ? '12px' : themeConfig.spacing === 'relaxed' ? '26px' : '18px';
  const pad = themeConfig.spacing === 'tight' ? '20px' : themeConfig.spacing === 'relaxed' ? '44px' : '32px';

  const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <div style={{ marginBottom: gap }}>
      <div style={{ backgroundColor: accent, padding:'4px 12px', marginBottom:'10px', display:'inline-block' }}>
        <h2 style={{ fontSize: fs.h, fontWeight:800, letterSpacing:'0.22em', color:'#fff', textTransform:'uppercase', margin:0 }}>{title}</h2>
      </div>
      <div style={{ paddingLeft:'4px' }}>{children}</div>
    </div>
  );

  const sO = data.sectionOrder || ['summary','experience','education','projects','skills','certifications','languages','achievements','references','customSections'];
  const sections = sO.filter(s => ['summary','experience','education','projects','skills','certifications','languages','achievements','references','customSections'].includes(s));

  return (
    <div style={{ minHeight:'100%', fontFamily: themeConfig.fontFamily, backgroundColor:'#FFFFFF', color:'#1E293B' }}>
      {/* Bold dual-column header */}
      <div style={{ backgroundColor:'#0F172A', padding:`${pad} ${pad} calc(${pad} * 0.75)` }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', gap:'24px' }}>
          <div style={{ flex:1 }}>
            {personal.avatar && (
              <img src={personal.avatar} alt="" style={{ width:'60px', height:'60px', borderRadius:'4px', objectFit:'cover', border:`2px solid ${accent}`, marginBottom:'10px', display:'block' }} />
            )}
            <h1 style={{ fontSize: fs.name, fontWeight:900, color:'#FFFFFF', letterSpacing:'0.02em', lineHeight:1, margin:0 }}>{personal.fullName}</h1>
            {personal.professionalTitle && (
              <div style={{ display:'flex', alignItems:'center', gap:'8px', marginTop:'6px' }}>
                <div style={{ width:'24px', height:'2px', backgroundColor: accent }} />
                <p style={{ fontSize: fs.subtitle, color: accent, fontWeight:600, margin:0, textTransform:'uppercase', letterSpacing:'0.08em' }}>{personal.professionalTitle}</p>
              </div>
            )}
          </div>
          <div style={{ display:'flex', flexDirection:'column', alignItems:'flex-end', gap:'4px', flexShrink:0 }}>
            {personal.email && <span style={{ fontSize: fs.m, color:'#94A3B8', fontFamily:'monospace' }}>{personal.email}</span>}
            {personal.phone && <span style={{ fontSize: fs.m, color:'#94A3B8' }}>{personal.phone}</span>}
            {personal.location && <span style={{ fontSize: fs.m, color:'#94A3B8' }}>{personal.location}</span>}
            {personal.linkedin && <span style={{ fontSize: fs.m, color: accent }}>{personal.linkedin}</span>}
            {personal.github && <span style={{ fontSize: fs.m, color: accent }}>{personal.github}</span>}
            {personal.portfolio && <span style={{ fontSize: fs.m, color: accent }}>{personal.portfolio}</span>}
          </div>
        </div>
        <div style={{ height:'3px', backgroundColor: accent, marginTop:'16px', borderRadius:'1px' }} />
      </div>

      {/* Body */}
      <div style={{ padding: pad }}>
        {sections.map(id => {
          if (id === 'summary' && personal.summary) return (
            <Section title="Summary" key="summary">
              <p style={{ fontSize: fs.b, color:'#475569', lineHeight:1.75 }}>{personal.summary}</p>
            </Section>
          );

          if (id === 'experience' && experience.length > 0) return (
            <Section title="Professional Experience" key="experience">
              <div style={{ display:'flex', flexDirection:'column', gap: gap }}>
                {experience.map(exp => (
                  <div key={exp.id} style={{ borderLeft:`3px solid ${accent}`, paddingLeft:'12px' }}>
                    <div style={{ display:'flex', justifyContent:'space-between', alignItems:'baseline', flexWrap:'wrap', gap:'4px' }}>
                      <div>
                        <span style={{ fontSize: fs.ih, fontWeight:800, color:'#0F172A' }}>{exp.role}</span>
                        <span style={{ fontSize: fs.b, color:'#475569', marginLeft:'8px', fontWeight:500 }}>{exp.company}</span>
                        {exp.location && <span style={{ fontSize: fs.m, color:'#94A3B8', marginLeft:'6px' }}>{exp.location}</span>}
                      </div>
                      <span style={{ fontSize: fs.m, color:'#fff', backgroundColor: accent, padding:'1px 8px', borderRadius:'2px', fontFamily:'monospace', fontWeight:600 }}>
                        {formatDate(exp.startDate)}{exp.startDate?' – ':''}{exp.current?'Present':formatDate(exp.endDate)}
                      </span>
                    </div>
                    {exp.responsibilities.filter(r=>r).length > 0 && (
                      <ul style={{ marginTop:'6px', display:'flex', flexDirection:'column', gap:'3px', paddingLeft:0, listStyle:'none' }}>
                        {exp.responsibilities.filter(r=>r).map((r,i) => (
                          <li key={i} style={{ fontSize: fs.b, color:'#475569', lineHeight:1.65, paddingLeft:'14px', position:'relative' }}>
                            <span style={{ position:'absolute', left:0, color: accent, fontWeight:700 }}>■</span>{r}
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
                  <div key={edu.id} style={{ display:'flex', justifyContent:'space-between', flexWrap:'wrap', gap:'4px', borderBottom:'1px solid #F1F5F9', paddingBottom:'8px' }}>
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
            <Section title="Skills" key="skills">
              <div style={{ display:'flex', flexWrap:'wrap', gap:'6px' }}>
                {skills.map(s => (
                  <span key={s.id} style={{ fontSize: fs.b, color:'#fff', backgroundColor: accent, padding:'3px 10px', borderRadius:'2px', fontWeight:600 }}>
                    {s.name}
                  </span>
                ))}
              </div>
            </Section>
          );

          if (id === 'projects' && projects.length > 0) return (
            <Section title="Projects" key="projects">
              <div style={{ display:'flex', flexDirection:'column', gap: gap }}>
                {projects.map(p => (
                  <div key={p.id} style={{ backgroundColor:'#F8FAFC', border:'1px solid #E2E8F0', borderRadius:'4px', padding:'10px 12px', borderTop:`3px solid ${accent}` }}>
                    <p style={{ fontSize: fs.ih, fontWeight:700, color:'#0F172A', margin:0 }}>{p.name}</p>
                    {p.description && <p style={{ fontSize: fs.b, color:'#475569', lineHeight:1.65, margin:'4px 0 0' }}>{p.description}</p>}
                    {p.technologies.length > 0 && (
                      <div style={{ display:'flex', flexWrap:'wrap', gap:'4px', marginTop:'6px' }}>
                        {p.technologies.map((t,i) => <span key={i} style={{ fontSize: fs.m, color: accent, backgroundColor:`${accent}15`, border:`1px solid ${accent}40`, borderRadius:'2px', padding:'1px 6px' }}>{t}</span>)}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </Section>
          );

          if (id === 'certifications' && certifications.length > 0) return (
            <Section title="Certifications" key="certifications">
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'10px' }}>
                {certifications.map(c => (
                  <div key={c.id} style={{ display:'flex', gap:'8px', alignItems:'flex-start' }}>
                    <div style={{ width:'3px', backgroundColor: accent, alignSelf:'stretch', borderRadius:'1px', flexShrink:0, marginTop:'2px' }} />
                    <div>
                      <p style={{ fontSize: fs.b, fontWeight:600, color:'#0F172A', margin:0 }}>{c.name}</p>
                      <p style={{ fontSize: fs.m, color:'#94A3B8', margin:'2px 0 0' }}>{c.organization}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Section>
          );

          if (id === 'languages' && languages.length > 0) return (
            <Section title="Languages" key="languages">
              <div style={{ display:'flex', flexWrap:'wrap', gap:'12px' }}>
                {languages.map(l => (
                  <span key={l.id} style={{ fontSize: fs.b, color:'#334155', backgroundColor:'#F8FAFC', border:'1px solid #E2E8F0', padding:'4px 12px', borderRadius:'2px' }}>
                    <strong>{l.language}</strong> | {l.proficiency}
                  </span>
                ))}
              </div>
            </Section>
          );

          if (id === 'achievements' && achievements.length > 0) return (
            <Section title="Achievements" key="achievements">
              {achievements.map(a => (
                <div key={a.id} style={{ display:'flex', justifyContent:'space-between', marginBottom:'6px', flexWrap:'wrap' }}>
                  <span style={{ fontSize: fs.b, color:'#334155', fontWeight:600 }}>■ {a.title}{a.organization ? ` | ${a.organization}` : ''}</span>
                  {a.date && <span style={{ fontSize: fs.m, color: accent, fontFamily:'monospace' }}>{formatDate(a.date)}</span>}
                </div>
              ))}
            </Section>
          );

          if (id === 'references' && references.length > 0) return (
            <Section title="References" key="references">
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'12px' }}>
                {references.map(r => (
                  <div key={r.id} style={{ backgroundColor:'#F8FAFC', border:'1px solid #E2E8F0', borderRadius:'4px', padding:'8px 10px' }}>
                    <p style={{ fontSize: fs.b, fontWeight:700, color:'#0F172A', margin:0 }}>{r.name}</p>
                    <p style={{ fontSize: fs.m, color:'#64748B', margin:'2px 0 0' }}>{r.position}{r.company ? `, ${r.company}` : ''}</p>
                    {r.email && <p style={{ fontSize: fs.m, color: accent, margin:'2px 0 0' }}>{r.email}</p>}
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
                      <span style={{ position:'absolute', left:0, color: accent }}>■</span>{item}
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
