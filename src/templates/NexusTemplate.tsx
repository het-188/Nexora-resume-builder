import React from 'react';
import type { ResumeData } from '@/types/resume';
import { formatDate } from '@/utils/helpers';
import { useResume } from '@/context/ResumeContext';

interface TemplateProps { data: ResumeData; }

// DARK PRO | Full dark background, neon accent, two-column sidebar layout
export function NexusTemplate({ data }: TemplateProps) {
  const { personal, education, experience, projects, skills, certifications, languages, achievements, references, customSections } = data;
  const { themeConfig } = useResume();
  const accent = themeConfig.accentColor;

  const fs = themeConfig.fontSize === 'compact'
    ? { name: '18px', subtitle: '10px', h: '8px', ih: '10px', b: '9px', m: '8px' }
    : themeConfig.fontSize === 'spacious'
    ? { name: '28px', subtitle: '14px', h: '10px', ih: '13px', b: '11.5px', m: '10px' }
    : { name: '22px', subtitle: '12px', h: '9px', ih: '11px', b: '10px', m: '9px' };

  const gap = themeConfig.spacing === 'tight' ? '10px' : themeConfig.spacing === 'relaxed' ? '22px' : '15px';
  const pad = themeConfig.spacing === 'tight' ? '18px' : themeConfig.spacing === 'relaxed' ? '32px' : '22px';

  const dark = '#0D1117';
  const darkCard = '#161B22';
  const border = '#30363D';
  const muted = '#8B949E';

  const SideTitle = ({ t }: { t: string }) => (
    <p style={{ fontSize: fs.h, letterSpacing:'0.22em', color: accent, fontWeight:800, textTransform:'uppercase', marginBottom:'8px', borderBottom:`1px solid ${border}`, paddingBottom:'5px' }}>{t}</p>
  );
  const MainSection = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <div style={{ marginBottom: gap }}>
      <div style={{ display:'flex', alignItems:'center', gap:'8px', marginBottom:'8px' }}>
        <span style={{ width:'8px', height:'1.5px', backgroundColor: accent, display:'inline-block' }} />
        <h2 style={{ fontSize: fs.h, letterSpacing:'0.2em', color: accent, fontWeight:800, textTransform:'uppercase', margin:0 }}>{title}</h2>
        <div style={{ flex:1, height:'1px', backgroundColor: border }} />
      </div>
      {children}
    </div>
  );

  const lvl = (l: string) => ['Beginner','Intermediate','Advanced','Expert'].indexOf(l) + 1;
  const sO = data.sectionOrder || ['summary','experience','education','projects','achievements','references','customSections'];
  const main = sO.filter(s => ['summary','experience','education','projects','achievements','references','customSections'].includes(s));
  const side = sO.filter(s => ['skills','languages','certifications'].includes(s));

  return (
    <div style={{ display:'flex', minHeight:'100%', fontFamily: themeConfig.fontFamily, backgroundColor: dark, color:'#C9D1D9' }}>
      {/* Sidebar */}
      <div style={{ width:'32%', backgroundColor: darkCard, borderRight:`1px solid ${border}`, padding: pad, boxSizing:'border-box', flexShrink:0 }}>
        {personal.avatar && (
          <img src={personal.avatar} alt="" style={{ width:'56px', height:'56px', borderRadius:'8px', objectFit:'cover', border:`1.5px solid ${accent}`, marginBottom:'14px' }} />
        )}
        <h1 style={{ fontSize: fs.name, fontWeight:800, color:'#E6EDF3', letterSpacing:'-0.01em', lineHeight:1.1, margin:0 }}>{personal.fullName}</h1>
        {personal.professionalTitle && (
          <p style={{ fontSize: fs.subtitle, color: accent, fontWeight:500, marginTop:'5px', marginBottom:'16px' }}>{personal.professionalTitle}</p>
        )}
        <div style={{ height:'1px', backgroundColor: border, margin:`${gap} 0` }} />
        <div style={{ marginBottom: gap }}>
          <SideTitle t="Contact" />
          <div style={{ display:'flex', flexDirection:'column', gap:'5px' }}>
            {personal.email && <span style={{ fontSize: fs.b, color: muted, wordBreak:'break-all' }}>{personal.email}</span>}
            {personal.phone && <span style={{ fontSize: fs.b, color: muted }}>{personal.phone}</span>}
            {personal.location && <span style={{ fontSize: fs.b, color: muted }}>{personal.location}</span>}
            {personal.linkedin && <span style={{ fontSize: fs.m, color: accent, wordBreak:'break-all' }}>{personal.linkedin}</span>}
            {personal.github && <span style={{ fontSize: fs.m, color: accent, wordBreak:'break-all' }}>{personal.github}</span>}
            {personal.portfolio && <span style={{ fontSize: fs.m, color: accent, wordBreak:'break-all' }}>{personal.portfolio}</span>}
          </div>
        </div>
        {side.map(id => {
          if (id === 'skills' && skills.length > 0) return (
            <div key="skills" style={{ marginBottom: gap }}>
              <SideTitle t="Skills" />
              <div style={{ display:'flex', flexDirection:'column', gap:'8px' }}>
                {skills.map(s => (
                  <div key={s.id}>
                    <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'3px' }}>
                      <span style={{ fontSize: fs.b, color:'#E6EDF3', fontWeight:500 }}>{s.name}</span>
                      <span style={{ fontSize: fs.m, color: accent }}>{s.level.slice(0,3)}</span>
                    </div>
                    <div style={{ height:'2px', backgroundColor: border, borderRadius:'1px' }}>
                      <div style={{ height:'2px', width:`${lvl(s.level)*25}%`, backgroundColor: accent, borderRadius:'1px', boxShadow:`0 0 4px ${accent}` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
          if (id === 'languages' && languages.length > 0) return (
            <div key="languages" style={{ marginBottom: gap }}>
              <SideTitle t="Languages" />
              {languages.map(l => (
                <div key={l.id} style={{ display:'flex', justifyContent:'space-between', marginBottom:'4px' }}>
                  <span style={{ fontSize: fs.b, color:'#E6EDF3' }}>{l.language}</span>
                  <span style={{ fontSize: fs.m, color: muted }}>{l.proficiency}</span>
                </div>
              ))}
            </div>
          );
          if (id === 'certifications' && certifications.length > 0) return (
            <div key="certifications" style={{ marginBottom: gap }}>
              <SideTitle t="Certifications" />
              {certifications.map(c => (
                <div key={c.id} style={{ borderLeft:`2px solid ${accent}`, paddingLeft:'8px', marginBottom:'8px' }}>
                  <p style={{ fontSize: fs.b, fontWeight:600, color:'#E6EDF3', margin:0 }}>{c.name}</p>
                  <p style={{ fontSize: fs.m, color: muted, margin:'2px 0 0' }}>{c.organization}</p>
                </div>
              ))}
            </div>
          );
          return null;
        })}
      </div>

      {/* Main */}
      <div style={{ flex:1, padding: pad, boxSizing:'border-box' }}>
        {main.map(id => {
          if (id === 'summary' && personal.summary) return (
            <MainSection title="Profile" key="summary">
              <p style={{ fontSize: fs.b, color:'#8B949E', lineHeight:1.8 }}>{personal.summary}</p>
            </MainSection>
          );
          if (id === 'experience' && experience.length > 0) return (
            <MainSection title="Experience" key="experience">
              <div style={{ display:'flex', flexDirection:'column', gap: gap }}>
                {experience.map(exp => (
                  <div key={exp.id} style={{ backgroundColor: darkCard, borderRadius:'6px', padding:'12px', border:`1px solid ${border}`, borderLeft:`3px solid ${accent}` }}>
                    <div style={{ display:'flex', justifyContent:'space-between', alignItems:'baseline', flexWrap:'wrap', gap:'4px' }}>
                      <div>
                        <span style={{ fontSize: fs.ih, fontWeight:700, color:'#E6EDF3' }}>{exp.role}</span>
                        <span style={{ fontSize: fs.b, color: muted, marginLeft:'8px' }}>{exp.company}{exp.location ? ` · ${exp.location}` : ''}</span>
                      </div>
                      <span style={{ fontSize: fs.m, color: accent, fontFamily:'monospace' }}>{formatDate(exp.startDate)}{exp.startDate?' – ':''}{exp.current?'Present':formatDate(exp.endDate)}</span>
                    </div>
                    {exp.responsibilities.filter(r=>r).length > 0 && (
                      <ul style={{ marginTop:'8px', display:'flex', flexDirection:'column', gap:'3px', paddingLeft:0, listStyle:'none' }}>
                        {exp.responsibilities.filter(r=>r).map((r,i) => (
                          <li key={i} style={{ fontSize: fs.b, color:'#8B949E', lineHeight:1.65, paddingLeft:'14px', position:'relative' }}>
                            <span style={{ position:'absolute', left:0, color: accent }}>▸</span>{r}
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
                  <div key={edu.id} style={{ display:'flex', justifyContent:'space-between', flexWrap:'wrap', gap:'4px', borderBottom:`1px solid ${border}`, paddingBottom:'8px' }}>
                    <div>
                      <p style={{ fontSize: fs.ih, fontWeight:700, color:'#E6EDF3', margin:0 }}>{edu.degree}{edu.field ? ` in ${edu.field}` : ''}</p>
                      <p style={{ fontSize: fs.b, color: muted, margin:'2px 0 0' }}>{edu.institution}</p>
                      {edu.grade && <p style={{ fontSize: fs.m, color: accent, margin:'2px 0 0' }}>GPA: {edu.grade}</p>}
                    </div>
                    <span style={{ fontSize: fs.m, color: accent, fontFamily:'monospace' }}>{formatDate(edu.startDate)}{edu.startDate?' – ':''}{edu.current?'Present':formatDate(edu.endDate)}</span>
                  </div>
                ))}
              </div>
            </MainSection>
          );
          if (id === 'projects' && projects.length > 0) return (
            <MainSection title="Projects" key="projects">
              <div style={{ display:'flex', flexDirection:'column', gap: gap }}>
                {projects.map(p => (
                  <div key={p.id} style={{ backgroundColor: darkCard, borderRadius:'6px', padding:'10px 12px', border:`1px solid ${border}` }}>
                    <p style={{ fontSize: fs.ih, fontWeight:700, color:'#E6EDF3', margin:0 }}>{p.name}</p>
                    {p.description && <p style={{ fontSize: fs.b, color: muted, lineHeight:1.65, margin:'4px 0 0' }}>{p.description}</p>}
                    {p.technologies.length > 0 && (
                      <div style={{ display:'flex', flexWrap:'wrap', gap:'4px', marginTop:'6px' }}>
                        {p.technologies.map((t,i) => <span key={i} style={{ fontSize: fs.m, color: accent, backgroundColor:`${accent}1A`, borderRadius:'3px', padding:'1px 6px', border:`1px solid ${accent}40` }}>{t}</span>)}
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
                  <span style={{ fontSize: fs.b, color:'#C9D1D9', fontWeight:500 }}>▸ {a.title}{a.organization ? ` | ${a.organization}` : ''}</span>
                  {a.date && <span style={{ fontSize: fs.m, color: accent, fontFamily:'monospace' }}>{formatDate(a.date)}</span>}
                </div>
              ))}
            </MainSection>
          );
          if (id === 'references' && references.length > 0) return (
            <MainSection title="References" key="references">
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'10px' }}>
                {references.map(r => (
                  <div key={r.id} style={{ backgroundColor: darkCard, border:`1px solid ${border}`, borderRadius:'4px', padding:'8px 10px' }}>
                    <p style={{ fontSize: fs.b, fontWeight:700, color:'#E6EDF3', margin:0 }}>{r.name}</p>
                    <p style={{ fontSize: fs.m, color: muted, margin:'2px 0 0' }}>{r.position}{r.company ? `, ${r.company}` : ''}</p>
                    {r.email && <p style={{ fontSize: fs.m, color: accent, margin:'2px 0 0' }}>{r.email}</p>}
                  </div>
                ))}
              </div>
            </MainSection>
          );
          if (id === 'customSections' && customSections.length > 0) return (
            <React.Fragment key="custom">
              {customSections.map(cs => cs.title && cs.items.length > 0 && (
                <MainSection title={cs.title} key={cs.id}>
                  {cs.items.map((item,i) => (
                    <p key={i} style={{ fontSize: fs.b, color:'#8B949E', lineHeight:1.65, paddingLeft:'14px', position:'relative', marginBottom:'3px' }}>
                      <span style={{ position:'absolute', left:0, color: accent }}>▸</span>{item}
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
  );
}
