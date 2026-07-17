import React from 'react';
import type { ResumeData } from '@/types/resume';
import { formatDate } from '@/utils/helpers';
import { useResume } from '@/context/ResumeContext';

interface TemplateProps { data: ResumeData; }

// DESIGNER PORTFOLIO | Large accent left column with name, asymmetric layout, project cards
export function CreativeBoldTemplate({ data }: TemplateProps) {
  const { personal, education, experience, projects, skills, certifications, languages, achievements, references, customSections } = data;
  const { themeConfig } = useResume();
  const accent = themeConfig.accentColor;

  const fs = themeConfig.fontSize === 'compact'
    ? { name: '20px', subtitle: '10px', h: '8px', ih: '10px', b: '9px', m: '8px' }
    : themeConfig.fontSize === 'spacious'
    ? { name: '30px', subtitle: '14px', h: '10px', ih: '13px', b: '11.5px', m: '10px' }
    : { name: '24px', subtitle: '12px', h: '9px', ih: '11px', b: '10px', m: '9px' };

  const gap = themeConfig.spacing === 'tight' ? '10px' : themeConfig.spacing === 'relaxed' ? '24px' : '16px';
  const pad = themeConfig.spacing === 'tight' ? '20px' : themeConfig.spacing === 'relaxed' ? '40px' : '28px';

  const MainSection = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <div style={{ marginBottom: gap }}>
      <div style={{ display:'flex', alignItems:'center', gap:'8px', marginBottom:'8px' }}>
        <div style={{ width:'20px', height:'2px', backgroundColor: accent, flexShrink:0 }} />
        <h2 style={{ fontSize: fs.h, fontWeight:800, letterSpacing:'0.2em', color:'#334155', textTransform:'uppercase', margin:0 }}>{title}</h2>
        <div style={{ flex:1, height:'0.5px', backgroundColor:'#E2E8F0' }} />
      </div>
      {children}
    </div>
  );

  const sO = data.sectionOrder || ['summary','experience','education','projects','achievements','references','customSections'];
  const main = sO.filter(s => ['summary','experience','education','projects','achievements','references','customSections'].includes(s));
  const side = sO.filter(s => ['skills','languages','certifications'].includes(s));

  return (
    <div style={{ display:'flex', minHeight:'100%', fontFamily: themeConfig.fontFamily, backgroundColor:'#fff', color:'#1E293B' }}>
      {/* Left accent column */}
      <div style={{ width:'35%', backgroundColor: accent, padding: pad, boxSizing:'border-box', flexShrink:0, display:'flex', flexDirection:'column' }}>
        {personal.avatar && (
          <img src={personal.avatar} alt="" style={{ width:'64px', height:'64px', borderRadius:'50%', objectFit:'cover', border:'3px solid rgba(255,255,255,0.3)', marginBottom:'16px' }} />
        )}
        <h1 style={{ fontSize: fs.name, fontWeight:900, color:'#fff', letterSpacing:'-0.01em', lineHeight:1.1, margin:0, wordBreak:'break-word' }}>{personal.fullName}</h1>
        {personal.professionalTitle && (
          <p style={{ fontSize: fs.subtitle, color:'rgba(255,255,255,0.8)', fontWeight:400, marginTop:'6px', letterSpacing:'0.04em' }}>{personal.professionalTitle}</p>
        )}

        <div style={{ height:'1px', backgroundColor:'rgba(255,255,255,0.3)', margin:`${gap} 0` }} />

        {/* Contact in sidebar */}
        <div style={{ marginBottom: gap }}>
          <p style={{ fontSize: fs.h, letterSpacing:'0.2em', color:'rgba(255,255,255,0.6)', fontWeight:800, textTransform:'uppercase', marginBottom:'8px' }}>Contact</p>
          <div style={{ display:'flex', flexDirection:'column', gap:'5px' }}>
            {personal.email && <span style={{ fontSize: fs.b, color:'rgba(255,255,255,0.9)', wordBreak:'break-all' }}>{personal.email}</span>}
            {personal.phone && <span style={{ fontSize: fs.b, color:'rgba(255,255,255,0.9)' }}>{personal.phone}</span>}
            {personal.location && <span style={{ fontSize: fs.b, color:'rgba(255,255,255,0.9)' }}>{personal.location}</span>}
            {personal.linkedin && <span style={{ fontSize: fs.m, color:'rgba(255,255,255,0.7)', wordBreak:'break-all' }}>{personal.linkedin}</span>}
            {personal.github && <span style={{ fontSize: fs.m, color:'rgba(255,255,255,0.7)', wordBreak:'break-all' }}>{personal.github}</span>}
            {personal.portfolio && <span style={{ fontSize: fs.m, color:'rgba(255,255,255,0.7)', wordBreak:'break-all' }}>{personal.portfolio}</span>}
          </div>
        </div>

        {side.map(id => {
          if (id === 'skills' && skills.length > 0) return (
            <div key="skills" style={{ marginBottom: gap }}>
              <p style={{ fontSize: fs.h, letterSpacing:'0.2em', color:'rgba(255,255,255,0.6)', fontWeight:800, textTransform:'uppercase', marginBottom:'8px' }}>Skills</p>
              <div style={{ display:'flex', flexWrap:'wrap', gap:'5px' }}>
                {skills.map(s => (
                  <span key={s.id} style={{ fontSize: fs.m, color: accent, backgroundColor:'rgba(255,255,255,0.92)', padding:'2px 8px', borderRadius:'2px', fontWeight:600 }}>{s.name}</span>
                ))}
              </div>
            </div>
          );
          if (id === 'languages' && languages.length > 0) return (
            <div key="languages" style={{ marginBottom: gap }}>
              <p style={{ fontSize: fs.h, letterSpacing:'0.2em', color:'rgba(255,255,255,0.6)', fontWeight:800, textTransform:'uppercase', marginBottom:'8px' }}>Languages</p>
              {languages.map(l => (
                <div key={l.id} style={{ display:'flex', justifyContent:'space-between', marginBottom:'4px' }}>
                  <span style={{ fontSize: fs.b, color:'rgba(255,255,255,0.9)', fontWeight:500 }}>{l.language}</span>
                  <span style={{ fontSize: fs.m, color:'rgba(255,255,255,0.6)' }}>{l.proficiency}</span>
                </div>
              ))}
            </div>
          );
          if (id === 'certifications' && certifications.length > 0) return (
            <div key="certifications" style={{ marginBottom: gap }}>
              <p style={{ fontSize: fs.h, letterSpacing:'0.2em', color:'rgba(255,255,255,0.6)', fontWeight:800, textTransform:'uppercase', marginBottom:'8px' }}>Certifications</p>
              {certifications.map(c => (
                <div key={c.id} style={{ borderLeft:'2px solid rgba(255,255,255,0.4)', paddingLeft:'8px', marginBottom:'8px' }}>
                  <p style={{ fontSize: fs.b, fontWeight:600, color:'#fff', margin:0 }}>{c.name}</p>
                  <p style={{ fontSize: fs.m, color:'rgba(255,255,255,0.6)', margin:'2px 0 0' }}>{c.organization}</p>
                </div>
              ))}
            </div>
          );
          return null;
        })}
      </div>

      {/* Right main content */}
      <div style={{ flex:1, padding: pad, boxSizing:'border-box' }}>
        {main.map(id => {
          if (id === 'summary' && personal.summary) return (
            <MainSection title="About" key="summary">
              <p style={{ fontSize: fs.b, color:'#475569', lineHeight:1.8 }}>{personal.summary}</p>
            </MainSection>
          );

          if (id === 'experience' && experience.length > 0) return (
            <MainSection title="Experience" key="experience">
              <div style={{ display:'flex', flexDirection:'column', gap: gap }}>
                {experience.map(exp => (
                  <div key={exp.id}>
                    <div style={{ display:'flex', justifyContent:'space-between', alignItems:'baseline', flexWrap:'wrap', gap:'4px' }}>
                      <div>
                        <span style={{ fontSize: fs.ih, fontWeight:800, color:'#0F172A' }}>{exp.role}</span>
                        <span style={{ fontSize: fs.b, color:'#64748B', marginLeft:'8px' }}>{exp.company}{exp.location ? ` · ${exp.location}` : ''}</span>
                      </div>
                      <span style={{ fontSize: fs.m, color: accent, fontFamily:'monospace', fontWeight:700 }}>
                        {formatDate(exp.startDate)}{exp.startDate?' – ':''}{exp.current?'Now':formatDate(exp.endDate)}
                      </span>
                    </div>
                    {exp.responsibilities.filter(r=>r).length > 0 && (
                      <ul style={{ marginTop:'6px', display:'flex', flexDirection:'column', gap:'3px', paddingLeft:0, listStyle:'none' }}>
                        {exp.responsibilities.filter(r=>r).map((r,i) => (
                          <li key={i} style={{ fontSize: fs.b, color:'#475569', lineHeight:1.65, paddingLeft:'14px', position:'relative' }}>
                            <span style={{ position:'absolute', left:0, color: accent, fontWeight:900 }}>+</span>{r}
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
                    <span style={{ fontSize: fs.m, color: accent, fontFamily:'monospace', fontWeight:700 }}>{formatDate(edu.startDate)}{edu.startDate?' – ':''}{edu.current?'Now':formatDate(edu.endDate)}</span>
                  </div>
                ))}
              </div>
            </MainSection>
          );

          if (id === 'projects' && projects.length > 0) return (
            <MainSection title="Projects" key="projects">
              <div style={{ display:'flex', flexDirection:'column', gap: gap }}>
                {projects.map(p => (
                  <div key={p.id} style={{ border:'1px solid #E2E8F0', borderRadius:'6px', padding:'10px 14px', borderLeft:`4px solid ${accent}` }}>
                    <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', flexWrap:'wrap', gap:'4px' }}>
                      <p style={{ fontSize: fs.ih, fontWeight:800, color:'#0F172A', margin:0 }}>{p.name}</p>
                      {p.liveLink && <span style={{ fontSize: fs.m, color: accent }}>{p.liveLink}</span>}
                    </div>
                    {p.description && <p style={{ fontSize: fs.b, color:'#475569', lineHeight:1.65, margin:'5px 0 0' }}>{p.description}</p>}
                    {p.technologies.length > 0 && (
                      <div style={{ display:'flex', flexWrap:'wrap', gap:'4px', marginTop:'7px' }}>
                        {p.technologies.map((t,i) => (
                          <span key={i} style={{ fontSize: fs.m, color: accent, backgroundColor:`${accent}15`, border:`1px solid ${accent}40`, borderRadius:'3px', padding:'1px 7px', fontWeight:600 }}>{t}</span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </MainSection>
          );

          if (id === 'achievements' && achievements.length > 0) return (
            <MainSection title="Recognition" key="achievements">
              {achievements.map(a => (
                <div key={a.id} style={{ display:'flex', justifyContent:'space-between', marginBottom:'6px', flexWrap:'wrap' }}>
                  <span style={{ fontSize: fs.b, color:'#334155', fontWeight:600 }}>+ {a.title}{a.organization ? ` | ${a.organization}` : ''}</span>
                  {a.date && <span style={{ fontSize: fs.m, color: accent, fontFamily:'monospace' }}>{formatDate(a.date)}</span>}
                </div>
              ))}
            </MainSection>
          );

          if (id === 'references' && references.length > 0) return (
            <MainSection title="References" key="references">
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'10px' }}>
                {references.map(r => (
                  <div key={r.id} style={{ border:'1px solid #E2E8F0', borderRadius:'4px', padding:'8px 10px' }}>
                    <p style={{ fontSize: fs.b, fontWeight:700, color:'#0F172A', margin:0 }}>{r.name}</p>
                    <p style={{ fontSize: fs.m, color:'#64748B', margin:'2px 0 0' }}>{r.position}{r.company ? `, ${r.company}` : ''}</p>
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
                  {cs.items.map((item, i) => (
                    <p key={i} style={{ fontSize: fs.b, color:'#475569', lineHeight:1.65, paddingLeft:'14px', position:'relative', marginBottom:'3px' }}>
                      <span style={{ position:'absolute', left:0, color: accent, fontWeight:900 }}>+</span>{item}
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
