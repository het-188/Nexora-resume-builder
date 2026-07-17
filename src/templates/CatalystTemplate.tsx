import React from 'react';
import type { ResumeData } from '@/types/resume';
import { formatDate } from '@/utils/helpers';
import { useResume } from '@/context/ResumeContext';

interface TemplateProps { data: ResumeData; }

// TIMELINE FLOW | Vertical dot timeline, accent cards, right sidebar
export function CatalystTemplate({ data }: TemplateProps) {
  const { personal, education, experience, projects, skills, certifications, languages, achievements, references, customSections } = data;
  const { themeConfig } = useResume();
  const accent = themeConfig.accentColor;

  const fs = themeConfig.fontSize === 'compact'
    ? { name: '18px', subtitle: '10px', h: '8px', ih: '10px', b: '9px', m: '8px' }
    : themeConfig.fontSize === 'spacious'
    ? { name: '27px', subtitle: '14px', h: '10px', ih: '13px', b: '11.5px', m: '10px' }
    : { name: '22px', subtitle: '12px', h: '9px', ih: '11px', b: '10px', m: '9px' };

  const gap = themeConfig.spacing === 'tight' ? '10px' : themeConfig.spacing === 'relaxed' ? '22px' : '15px';
  const pad = themeConfig.spacing === 'tight' ? '18px' : themeConfig.spacing === 'relaxed' ? '32px' : '24px';

  const SideSection = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <div style={{ marginBottom: gap }}>
      <p style={{ fontSize: fs.h, letterSpacing:'0.2em', color:'#94A3B8', fontWeight:800, textTransform:'uppercase', marginBottom:'8px', paddingBottom:'5px', borderBottom:`1px solid #E2E8F0` }}>{title}</p>
      {children}
    </div>
  );

  const MainSection = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <div style={{ marginBottom: gap }}>
      <div style={{ display:'flex', alignItems:'center', gap:'8px', marginBottom:'10px' }}>
        <div style={{ width:'10px', height:'10px', borderRadius:'50%', backgroundColor: accent, flexShrink:0 }} />
        <h2 style={{ fontSize: fs.h, fontWeight:800, letterSpacing:'0.2em', color:'#334155', textTransform:'uppercase', margin:0 }}>{title}</h2>
        <div style={{ flex:1, height:'1px', backgroundColor:'#E2E8F0' }} />
      </div>
      {children}
    </div>
  );

  const sO = data.sectionOrder || ['summary','experience','education','projects','achievements','references','customSections'];
  const main = sO.filter(s => ['summary','experience','education','projects','achievements','references','customSections'].includes(s));
  const side = sO.filter(s => ['skills','languages','certifications'].includes(s));
  const lvl = (l: string) => ['Beginner','Intermediate','Advanced','Expert'].indexOf(l) + 1;

  return (
    <div style={{ display:'flex', minHeight:'100%', fontFamily: themeConfig.fontFamily, backgroundColor:'#fff', color:'#1E293B' }}>
      {/* Main */}
      <div style={{ flex:1, padding: pad, boxSizing:'border-box' }}>
        {/* Name */}
        <div style={{ marginBottom: gap, paddingBottom: gap, borderBottom:`2px solid #0F172A` }}>
          <h1 style={{ fontSize: fs.name, fontWeight:800, color:'#0F172A', letterSpacing:'-0.02em', margin:0 }}>{personal.fullName}</h1>
          {personal.professionalTitle && <p style={{ fontSize: fs.subtitle, color: accent, fontWeight:500, marginTop:'4px' }}>{personal.professionalTitle}</p>}
        </div>

        {/* Timeline sections */}
        <div style={{ position:'relative' }}>
          {/* Vertical line */}
          <div style={{ position:'absolute', left:'4px', top:'5px', bottom:'5px', width:'1px', backgroundColor:'#E2E8F0' }} />
          <div style={{ paddingLeft:'24px' }}>
            {main.map(id => {
              if (id === 'summary' && personal.summary) return (
                <MainSection title="Profile" key="summary">
                  <p style={{ fontSize: fs.b, color:'#475569', lineHeight:1.8 }}>{personal.summary}</p>
                </MainSection>
              );

              if (id === 'experience' && experience.length > 0) return (
                <MainSection title="Experience" key="experience">
                  <div style={{ display:'flex', flexDirection:'column', gap: gap }}>
                    {experience.map(exp => (
                      <div key={exp.id} style={{ borderLeft:`2px solid ${accent}`, paddingLeft:'12px', marginLeft:'0' }}>
                        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'baseline', flexWrap:'wrap', gap:'4px' }}>
                          <div>
                            <span style={{ fontSize: fs.ih, fontWeight:700, color:'#0F172A' }}>{exp.role}</span>
                            <span style={{ fontSize: fs.b, color:'#64748B', marginLeft:'8px' }}>{exp.company}{exp.location ? ` · ${exp.location}` : ''}</span>
                          </div>
                          <span style={{ fontSize: fs.m, color: accent, fontFamily:'monospace', whiteSpace:'nowrap' }}>
                            {formatDate(exp.startDate)}{exp.startDate?' – ':''}{exp.current?'Present':formatDate(exp.endDate)}
                          </span>
                        </div>
                        {exp.responsibilities.filter(r=>r).length > 0 && (
                          <ul style={{ marginTop:'6px', display:'flex', flexDirection:'column', gap:'3px', paddingLeft:0, listStyle:'none' }}>
                            {exp.responsibilities.filter(r=>r).map((r,i) => (
                              <li key={i} style={{ fontSize: fs.b, color:'#475569', lineHeight:1.65, paddingLeft:'12px', position:'relative' }}>
                                <span style={{ position:'absolute', left:0, color: accent }}>›</span>{r}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                </MainSection>
              );

              if (id === 'education' && education.length > 0) return (
                <MainSection title="Education" key="education">
                  <div style={{ display:'flex', flexDirection:'column', gap: gap }}>
                    {education.map(edu => (
                      <div key={edu.id} style={{ display:'flex', justifyContent:'space-between', flexWrap:'wrap', gap:'4px' }}>
                        <div>
                          <p style={{ fontSize: fs.ih, fontWeight:700, color:'#0F172A', margin:0 }}>{edu.degree}{edu.field ? ` in ${edu.field}` : ''}</p>
                          <p style={{ fontSize: fs.b, color:'#64748B', margin:'2px 0 0' }}>{edu.institution}</p>
                          {edu.grade && <p style={{ fontSize: fs.m, color:'#94A3B8', margin:'2px 0 0' }}>GPA: {edu.grade}</p>}
                        </div>
                        <span style={{ fontSize: fs.m, color:'#94A3B8', fontFamily:'monospace' }}>{formatDate(edu.startDate)}{edu.startDate?' – ':''}{edu.current?'Present':formatDate(edu.endDate)}</span>
                      </div>
                    ))}
                  </div>
                </MainSection>
              );

              if (id === 'projects' && projects.length > 0) return (
                <MainSection title="Projects" key="projects">
                  <div style={{ display:'flex', flexDirection:'column', gap: gap }}>
                    {projects.map(p => (
                      <div key={p.id} style={{ backgroundColor:'#F8FAFC', border:'1px solid #E2E8F0', borderRadius:'6px', padding:'10px 12px', borderTop:`2px solid ${accent}` }}>
                        <p style={{ fontSize: fs.ih, fontWeight:700, color:'#0F172A', margin:0 }}>{p.name}</p>
                        {p.description && <p style={{ fontSize: fs.b, color:'#475569', lineHeight:1.65, margin:'4px 0 0' }}>{p.description}</p>}
                        {p.technologies.length > 0 && (
                          <div style={{ display:'flex', flexWrap:'wrap', gap:'4px', marginTop:'6px' }}>
                            {p.technologies.map((t,i) => <span key={i} style={{ fontSize: fs.m, color: accent, backgroundColor:`${accent}12`, border:`1px solid ${accent}30`, borderRadius:'3px', padding:'1px 6px' }}>{t}</span>)}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </MainSection>
              );

              if (id === 'achievements' && achievements.length > 0) return (
                <MainSection title="Achievements" key="achievements">
                  {achievements.map(a => (
                    <div key={a.id} style={{ display:'flex', justifyContent:'space-between', marginBottom:'5px', flexWrap:'wrap' }}>
                      <span style={{ fontSize: fs.b, color:'#334155', fontWeight:500 }}>› {a.title}{a.organization ? ` | ${a.organization}` : ''}</span>
                      {a.date && <span style={{ fontSize: fs.m, color:'#94A3B8', fontFamily:'monospace' }}>{formatDate(a.date)}</span>}
                    </div>
                  ))}
                </MainSection>
              );

              if (id === 'references' && references.length > 0) return (
                <MainSection title="References" key="references">
                  <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'10px' }}>
                    {references.map(r => (
                      <div key={r.id}>
                        <p style={{ fontSize: fs.b, fontWeight:700, color:'#0F172A', margin:0 }}>{r.name}</p>
                        <p style={{ fontSize: fs.m, color:'#64748B', margin:'2px 0 0' }}>{r.position}{r.company ? `, ${r.company}` : ''}</p>
                        {r.email && <p style={{ fontSize: fs.m, color:'#94A3B8', margin:'2px 0 0' }}>{r.email}</p>}
                      </div>
                    ))}
                  </div>
                </MainSection>
              );

              if (id === 'customSections' && customSections.length > 0) return (
                <React.Fragment key="custom">
                  {customSections.map(cs => cs.title && cs.items.length > 0 && (
                    <MainSection title={cs.title} key={cs.id}>
                      {cs.items.map((item, i) => (
                        <p key={i} style={{ fontSize: fs.b, color:'#475569', lineHeight:1.65, paddingLeft:'12px', position:'relative', marginBottom:'3px' }}>
                          <span style={{ position:'absolute', left:0, color: accent }}>›</span>{item}
                        </p>
                      ))}
                    </MainSection>
                  ))}
                </React.Fragment>
              );
              return null;
            })}
          </div>
        </div>
      </div>

      {/* Right sidebar */}
      <div style={{ width:'30%', backgroundColor:'#F8FAFC', borderLeft:'1px solid #E2E8F0', padding: pad, boxSizing:'border-box', flexShrink:0 }}>
        {/* Contact */}
        <SideSection title="Contact">
          <div style={{ display:'flex', flexDirection:'column', gap:'4px' }}>
            {personal.email && <span style={{ fontSize: fs.b, color:'#475569', wordBreak:'break-all' }}>{personal.email}</span>}
            {personal.phone && <span style={{ fontSize: fs.b, color:'#475569' }}>{personal.phone}</span>}
            {personal.location && <span style={{ fontSize: fs.b, color:'#475569' }}>{personal.location}</span>}
            {personal.linkedin && <span style={{ fontSize: fs.m, color: accent, wordBreak:'break-all' }}>{personal.linkedin}</span>}
            {personal.github && <span style={{ fontSize: fs.m, color: accent, wordBreak:'break-all' }}>{personal.github}</span>}
            {personal.portfolio && <span style={{ fontSize: fs.m, color: accent, wordBreak:'break-all' }}>{personal.portfolio}</span>}
          </div>
        </SideSection>

        {side.map(id => {
          if (id === 'skills' && skills.length > 0) return (
            <SideSection title="Skills" key="skills">
              <div style={{ display:'flex', flexDirection:'column', gap:'8px' }}>
                {skills.map(s => (
                  <div key={s.id}>
                    <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'3px' }}>
                      <span style={{ fontSize: fs.b, color:'#334155', fontWeight:500 }}>{s.name}</span>
                      <span style={{ fontSize: fs.m, color:'#94A3B8' }}>{lvl(s.level)}/4</span>
                    </div>
                    <div style={{ height:'3px', backgroundColor:'#E2E8F0', borderRadius:'2px' }}>
                      <div style={{ height:'3px', width:`${lvl(s.level)*25}%`, backgroundColor: accent, borderRadius:'2px' }} />
                    </div>
                  </div>
                ))}
              </div>
            </SideSection>
          );
          if (id === 'languages' && languages.length > 0) return (
            <SideSection title="Languages" key="languages">
              {languages.map(l => (
                <div key={l.id} style={{ display:'flex', justifyContent:'space-between', marginBottom:'5px' }}>
                  <span style={{ fontSize: fs.b, color:'#334155', fontWeight:500 }}>{l.language}</span>
                  <span style={{ fontSize: fs.m, color:'#94A3B8' }}>{l.proficiency}</span>
                </div>
              ))}
            </SideSection>
          );
          if (id === 'certifications' && certifications.length > 0) return (
            <SideSection title="Certifications" key="certifications">
              {certifications.map(c => (
                <div key={c.id} style={{ marginBottom:'8px', borderLeft:`2px solid ${accent}`, paddingLeft:'8px' }}>
                  <p style={{ fontSize: fs.b, fontWeight:600, color:'#334155', margin:0 }}>{c.name}</p>
                  <p style={{ fontSize: fs.m, color:'#94A3B8', margin:'2px 0 0' }}>{c.organization}</p>
                </div>
              ))}
            </SideSection>
          );
          return null;
        })}
      </div>
    </div>
  );
}
