import React from 'react';
import type { ResumeData } from '@/types/resume';
import { formatDate } from '@/utils/helpers';
import { useResume } from '@/context/ResumeContext';

interface TemplateProps { data: ResumeData; }

export function MetroTemplate({ data }: TemplateProps) {
  const { personal, education, experience, projects, skills, certifications, languages, achievements, references, customSections } = data;
  const { themeConfig } = useResume();
  const accent = themeConfig.accentColor;

  const fs = themeConfig.fontSize === 'compact'
    ? { name: '18px', subtitle: '10px', h: '8px', ih: '10px', b: '9px', m: '8px' }
    : themeConfig.fontSize === 'spacious'
    ? { name: '27px', subtitle: '13px', h: '10px', ih: '12px', b: '11px', m: '9.5px' }
    : { name: '22px', subtitle: '11px', h: '9px', ih: '11px', b: '10px', m: '9px' };

  const gap = themeConfig.spacing === 'tight' ? '10px' : themeConfig.spacing === 'relaxed' ? '24px' : '16px';
  const pad = themeConfig.spacing === 'tight' ? '18px' : themeConfig.spacing === 'relaxed' ? '32px' : '24px';
  const lvl = (l: string) => ['Beginner','Intermediate','Advanced','Expert'].indexOf(l) + 1;

  const SideTitle = ({ t }: { t: string }) => (
    <h2 style={{ fontSize: fs.h, letterSpacing:'0.2em', color:'#94A3B8', fontWeight:700, textTransform:'uppercase', marginBottom:'8px', margin: 0 }}>{t}</h2>
  );
  const MainSection = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <div style={{ marginBottom: gap }}>
      <div style={{ display:'flex', alignItems:'center', gap:'8px', marginBottom:'8px' }}>
        <h2 style={{ fontSize: fs.h, letterSpacing:'0.22em', color:'#64748B', fontWeight:800, textTransform:'uppercase', margin: 0 }}>{title}</h2>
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
      <div style={{ width:'3px', backgroundColor: accent, flexShrink:0 }} />
      <div style={{ width:'30%', backgroundColor:'#F8FAFC', borderRight:'1px solid #E2E8F0', padding: pad, flexShrink:0, boxSizing:'border-box' }}>
        {personal.avatar && <img src={personal.avatar} alt="" style={{ width:'56px', height:'56px', borderRadius:'8px', objectFit:'cover', marginBottom:'14px', border:'1px solid #E2E8F0' }} />}
        <div style={{ marginBottom: gap }}>
          <SideTitle t="Contact" />
          <div style={{ display:'flex', flexDirection:'column', gap:'4px' }}>
            {personal.email && <span style={{ fontSize: fs.b, color:'#475569', wordBreak:'break-all', fontFamily:'monospace' }}>{personal.email}</span>}
            {personal.phone && <span style={{ fontSize: fs.b, color:'#475569' }}>{personal.phone}</span>}
            {personal.location && <span style={{ fontSize: fs.b, color:'#475569' }}>{personal.location}</span>}
            {personal.linkedin && <span style={{ fontSize: fs.m, color:'#94A3B8', wordBreak:'break-all' }}>{personal.linkedin}</span>}
            {personal.github && <span style={{ fontSize: fs.m, color:'#94A3B8', wordBreak:'break-all' }}>{personal.github}</span>}
            {personal.portfolio && <span style={{ fontSize: fs.m, color:'#94A3B8', wordBreak:'break-all' }}>{personal.portfolio}</span>}
          </div>
        </div>
        {side.map(id => {
          if (id === 'skills' && skills.length > 0) return (
            <div key="skills" style={{ marginBottom: gap }}>
              <SideTitle t="Skills" />
              <div style={{ display:'flex', flexDirection:'column', gap:'7px' }}>
                {skills.map(s => (
                  <div key={s.id}>
                    <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'3px' }}>
                      <span style={{ fontSize: fs.b, color:'#334155', fontWeight:500 }}>{s.name}</span>
                      <span style={{ fontSize: fs.m, color:'#94A3B8', fontFamily:'monospace' }}>{s.level.slice(0,3).toUpperCase()}</span>
                    </div>
                    <div style={{ height:'2px', backgroundColor:'#E2E8F0', borderRadius:'1px' }}>
                      <div style={{ height:'2px', width:`${lvl(s.level)*25}%`, backgroundColor: accent, borderRadius:'1px' }} />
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
                  <span style={{ fontSize: fs.b, color:'#334155' }}>{l.language}</span>
                  <span style={{ fontSize: fs.m, color:'#94A3B8' }}>{l.proficiency}</span>
                </div>
              ))}
            </div>
          );
          if (id === 'certifications' && certifications.length > 0) return (
            <div key="certifications" style={{ marginBottom: gap }}>
              <SideTitle t="Certifications" />
              {certifications.map(c => (
                <div key={c.id} style={{ borderLeft:`2px solid ${accent}`, paddingLeft:'8px', marginBottom:'8px' }}>
                  <p style={{ fontSize: fs.b, fontWeight:600, color:'#334155' }}>{c.name}</p>
                  <p style={{ fontSize: fs.m, color:'#94A3B8' }}>{c.organization}</p>
                </div>
              ))}
            </div>
          );
          return null;
        })}
      </div>
      <div style={{ flex:1, padding: pad, boxSizing:'border-box' }}>
        <div style={{ marginBottom: gap }}>
          <h1 style={{ fontSize: fs.name, fontWeight:800, color:'#0F172A', letterSpacing:'-0.02em', lineHeight:1.1 }}>{personal.fullName}</h1>
          {personal.professionalTitle && <p style={{ fontSize: fs.subtitle, color: accent, fontWeight:500, marginTop:'4px' }}>{personal.professionalTitle}</p>}
        </div>
        {main.map(id => {
          if (id === 'summary' && personal.summary) return (
            <MainSection title="Profile" key="summary">
              <p style={{ fontSize: fs.b, color:'#475569', lineHeight:1.75 }}>{personal.summary}</p>
            </MainSection>
          );
          if (id === 'experience' && experience.length > 0) return (
            <MainSection title="Experience" key="experience">
              <div style={{ display:'flex', flexDirection:'column', gap: gap }}>
                {experience.map(exp => (
                  <div key={exp.id}>
                    <div style={{ display:'flex', justifyContent:'space-between', flexWrap:'wrap', gap:'4px' }}>
                      <div>
                        <span style={{ fontSize: fs.ih, fontWeight:700, color:'#0F172A' }}>{exp.role}</span>
                        <span style={{ fontSize: fs.b, color:'#64748B', marginLeft:'8px' }}>{exp.company}{exp.location ? ` · ${exp.location}` : ''}</span>
                      </div>
                      <span style={{ fontSize: fs.m, color:'#94A3B8', fontFamily:'monospace' }}>{formatDate(exp.startDate)}{exp.startDate?' – ':''}{exp.current?'Present':formatDate(exp.endDate)}</span>
                    </div>
                    {exp.responsibilities.filter(r=>r).length > 0 && (
                      <ul style={{ marginTop:'5px', display:'flex', flexDirection:'column', gap:'3px' }}>
                        {exp.responsibilities.filter(r=>r).map((r,i) => (
                          <li key={i} style={{ fontSize: fs.b, color:'#475569', lineHeight:1.65, paddingLeft:'13px', position:'relative' }}>
                            <span style={{ position:'absolute', left:0, color: accent, fontWeight:700 }}>▸</span>{r}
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
                      <span style={{ fontSize: fs.ih, fontWeight:700, color:'#0F172A' }}>{edu.degree}{edu.field ? ` in ${edu.field}` : ''}</span>
                      <span style={{ fontSize: fs.b, color:'#64748B', marginLeft:'8px' }}>{edu.institution}</span>
                      {edu.grade && <span style={{ fontSize: fs.m, color:'#94A3B8', marginLeft:'6px' }}>GPA {edu.grade}</span>}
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
                  <div key={p.id} style={{ borderLeft:`2px solid ${accent}`, paddingLeft:'10px' }}>
                    <p style={{ fontSize: fs.ih, fontWeight:700, color:'#0F172A' }}>{p.name}</p>
                    {p.description && <p style={{ fontSize: fs.b, color:'#475569', marginTop:'3px', lineHeight:1.6 }}>{p.description}</p>}
                    {p.technologies.length > 0 && <p style={{ fontSize: fs.m, color:'#94A3B8', marginTop:'4px', fontFamily:'monospace' }}>{p.technologies.join(' · ')}</p>}
                  </div>
                ))}
              </div>
            </MainSection>
          );
          if (id === 'achievements' && achievements.length > 0) return (
            <MainSection title="Achievements" key="achievements">
              {achievements.map(a => (
                <div key={a.id} style={{ display:'flex', justifyContent:'space-between', marginBottom:'5px', flexWrap:'wrap', gap:'4px' }}>
                  <span style={{ fontSize: fs.b, color:'#334155', fontWeight:500 }}>{a.title}{a.organization ? ` | ${a.organization}` : ''}</span>
                  {a.date && <span style={{ fontSize: fs.m, color:'#94A3B8', fontFamily:'monospace' }}>{formatDate(a.date)}</span>}
                </div>
              ))}
            </MainSection>
          );
          if (id === 'references' && references.length > 0) return (
            <MainSection title="References" key="references">
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'12px' }}>
                {references.map(r => (
                  <div key={r.id}>
                    <p style={{ fontSize: fs.b, fontWeight:700, color:'#0F172A' }}>{r.name}</p>
                    <p style={{ fontSize: fs.m, color:'#64748B' }}>{r.position}{r.company ? `, ${r.company}` : ''}</p>
                    {r.email && <p style={{ fontSize: fs.m, color:'#94A3B8', fontFamily:'monospace' }}>{r.email}</p>}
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
                    <p key={i} style={{ fontSize: fs.b, color:'#475569', lineHeight:1.65, paddingLeft:'13px', position:'relative', marginBottom:'3px' }}>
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
