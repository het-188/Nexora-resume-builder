import React from 'react';
import type { ResumeData } from '@/types/resume';
import { formatDate } from '@/utils/helpers';
import { useResume } from '@/context/ResumeContext';

interface TemplateProps { data: ResumeData; }

// NORDIC MINIMAL | Pure white, maximum whitespace, hairline headers, elegant restraint
export function HorizonTemplate({ data }: TemplateProps) {
  const { personal, education, experience, projects, skills, certifications, languages, achievements, references, customSections } = data;
  const { themeConfig } = useResume();
  const accent = themeConfig.accentColor;

  const fs = themeConfig.fontSize === 'compact'
    ? { name: '22px', subtitle: '11px', h: '8px', ih: '10px', b: '9.5px', m: '8.5px' }
    : themeConfig.fontSize === 'spacious'
    ? { name: '36px', subtitle: '15px', h: '11px', ih: '13px', b: '12px', m: '10.5px' }
    : { name: '29px', subtitle: '13px', h: '9.5px', ih: '11.5px', b: '10.5px', m: '9px' };

  const gap = themeConfig.spacing === 'tight' ? '14px' : themeConfig.spacing === 'relaxed' ? '32px' : '22px';
  const pad = themeConfig.spacing === 'tight' ? '28px' : themeConfig.spacing === 'relaxed' ? '60px' : '44px';

  const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <div style={{ marginBottom: gap }}>
      <div style={{ display:'flex', alignItems:'baseline', gap:'12px', marginBottom:'10px' }}>
        <h2 style={{ fontSize: fs.h, fontWeight:700, letterSpacing:'0.25em', color:'#94A3B8', textTransform:'uppercase', margin:0, flexShrink:0 }}>{title}</h2>
        <div style={{ flex:1, height:'0.5px', backgroundColor:'#E2E8F0' }} />
      </div>
      {children}
    </div>
  );

  const sO = data.sectionOrder || ['summary','experience','education','projects','skills','certifications','languages','achievements','references','customSections'];
  const sections = sO.filter(s => ['summary','experience','education','projects','skills','certifications','languages','achievements','references','customSections'].includes(s));

  return (
    <div style={{ minHeight:'100%', fontFamily: themeConfig.fontFamily, backgroundColor:'#FFFFFF', color:'#1E293B', padding: pad, boxSizing:'border-box' }}>
      {/* Minimal Header */}
      <div style={{ marginBottom: `calc(${gap} * 1.5)` }}>
        <h1 style={{ fontSize: fs.name, fontWeight:300, color:'#0F172A', letterSpacing:'0.06em', lineHeight:1.1, margin:0, textTransform:'uppercase' }}>{personal.fullName}</h1>
        {personal.professionalTitle && (
          <p style={{ fontSize: fs.subtitle, color: accent, fontWeight:400, marginTop:'6px', letterSpacing:'0.05em' }}>{personal.professionalTitle}</p>
        )}
        <div style={{ display:'flex', flexWrap:'wrap', gap:'20px', marginTop:'12px' }}>
          {personal.email && <span style={{ fontSize: fs.m, color:'#64748B' }}>{personal.email}</span>}
          {personal.phone && <span style={{ fontSize: fs.m, color:'#64748B' }}>{personal.phone}</span>}
          {personal.location && <span style={{ fontSize: fs.m, color:'#64748B' }}>{personal.location}</span>}
          {personal.linkedin && <span style={{ fontSize: fs.m, color: accent }}>{personal.linkedin}</span>}
          {personal.github && <span style={{ fontSize: fs.m, color: accent }}>{personal.github}</span>}
          {personal.portfolio && <span style={{ fontSize: fs.m, color: accent }}>{personal.portfolio}</span>}
        </div>
        <div style={{ height:'0.5px', backgroundColor:'#0F172A', marginTop:'16px' }} />
      </div>

      {sections.map(id => {
        if (id === 'summary' && personal.summary) return (
          <Section title="About" key="summary">
            <p style={{ fontSize: fs.b, color:'#475569', lineHeight:1.85, fontWeight:300, maxWidth:'600px' }}>{personal.summary}</p>
          </Section>
        );

        if (id === 'experience' && experience.length > 0) return (
          <Section title="Experience" key="experience">
            <div style={{ display:'flex', flexDirection:'column', gap: gap }}>
              {experience.map(exp => (
                <div key={exp.id} style={{ display:'grid', gridTemplateColumns:'100px 1fr', gap:'20px', alignItems:'start' }}>
                  <div>
                    <p style={{ fontSize: fs.m, color:'#94A3B8', margin:0, lineHeight:1.5 }}>{formatDate(exp.startDate)}</p>
                    <p style={{ fontSize: fs.m, color:'#94A3B8', margin:0, lineHeight:1.5 }}>{exp.current ? 'Now' : formatDate(exp.endDate)}</p>
                  </div>
                  <div style={{ borderTop:`0.5px solid #E2E8F0`, paddingTop:'2px' }}>
                    <p style={{ fontSize: fs.ih, fontWeight:600, color:'#0F172A', margin:0 }}>{exp.role}</p>
                    <p style={{ fontSize: fs.b, color: accent, margin:'2px 0 0', fontWeight:400 }}>{exp.company}{exp.location ? ` · ${exp.location}` : ''}</p>
                    {exp.responsibilities.filter(r=>r).length > 0 && (
                      <ul style={{ marginTop:'8px', display:'flex', flexDirection:'column', gap:'4px', paddingLeft:0, listStyle:'none' }}>
                        {exp.responsibilities.filter(r=>r).map((r,i) => (
                          <li key={i} style={{ fontSize: fs.b, color:'#64748B', lineHeight:1.7, paddingLeft:'12px', position:'relative', fontWeight:300 }}>
                            <span style={{ position:'absolute', left:0, color:'#CBD5E1' }}>-</span>{r}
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
            <div style={{ display:'flex', flexDirection:'column', gap: gap }}>
              {education.map(edu => (
                <div key={edu.id} style={{ display:'grid', gridTemplateColumns:'100px 1fr', gap:'20px' }}>
                  <div>
                    <p style={{ fontSize: fs.m, color:'#94A3B8', margin:0 }}>{formatDate(edu.startDate)}</p>
                    <p style={{ fontSize: fs.m, color:'#94A3B8', margin:0 }}>{edu.current?'Now':formatDate(edu.endDate)}</p>
                  </div>
                  <div style={{ borderTop:`0.5px solid #E2E8F0`, paddingTop:'2px' }}>
                    <p style={{ fontSize: fs.ih, fontWeight:600, color:'#0F172A', margin:0 }}>{edu.degree}{edu.field ? ` in ${edu.field}` : ''}</p>
                    <p style={{ fontSize: fs.b, color:'#64748B', margin:'2px 0 0', fontWeight:300 }}>{edu.institution}</p>
                    {edu.grade && <p style={{ fontSize: fs.m, color:'#94A3B8', margin:'2px 0 0' }}>GPA {edu.grade}</p>}
                  </div>
                </div>
              ))}
            </div>
          </Section>
        );

        if (id === 'skills' && skills.length > 0) return (
          <Section title="Skills" key="skills">
            <p style={{ fontSize: fs.b, color:'#475569', lineHeight:2, fontWeight:300 }}>
              {skills.map((s, i) => (
                <React.Fragment key={s.id}>
                  <span style={{ color:'#334155', fontWeight:500 }}>{s.name}</span>
                  {i < skills.length - 1 && <span style={{ color:'#CBD5E1', margin:'0 8px' }}>·</span>}
                </React.Fragment>
              ))}
            </p>
          </Section>
        );

        if (id === 'projects' && projects.length > 0) return (
          <Section title="Projects" key="projects">
            <div style={{ display:'flex', flexDirection:'column', gap: gap }}>
              {projects.map(p => (
                <div key={p.id}>
                  <div style={{ display:'flex', alignItems:'center', gap:'8px' }}>
                    <p style={{ fontSize: fs.ih, fontWeight:600, color:'#0F172A', margin:0 }}>{p.name}</p>
                    {p.liveLink && <span style={{ fontSize: fs.m, color: accent, fontWeight:300 }}>↗ {p.liveLink}</span>}
                  </div>
                  {p.description && <p style={{ fontSize: fs.b, color:'#64748B', lineHeight:1.75, margin:'4px 0 0', fontWeight:300 }}>{p.description}</p>}
                  {p.technologies.length > 0 && (
                    <p style={{ fontSize: fs.m, color:'#94A3B8', margin:'5px 0 0' }}>{p.technologies.join(' · ')}</p>
                  )}
                </div>
              ))}
            </div>
          </Section>
        );

        if (id === 'certifications' && certifications.length > 0) return (
          <Section title="Certifications" key="certifications">
            <div style={{ display:'flex', flexDirection:'column', gap:'6px' }}>
              {certifications.map(c => (
                <div key={c.id} style={{ display:'flex', justifyContent:'space-between', borderBottom:'0.5px solid #F1F5F9', paddingBottom:'6px' }}>
                  <span style={{ fontSize: fs.b, fontWeight:500, color:'#334155' }}>{c.name}</span>
                  <span style={{ fontSize: fs.m, color:'#94A3B8' }}>{c.organization}</span>
                </div>
              ))}
            </div>
          </Section>
        );

        if (id === 'languages' && languages.length > 0) return (
          <Section title="Languages" key="languages">
            <div style={{ display:'flex', flexWrap:'wrap', gap:'20px' }}>
              {languages.map(l => (
                <span key={l.id} style={{ fontSize: fs.b, color:'#475569', fontWeight:300 }}>
                  <span style={{ color:'#334155', fontWeight:500 }}>{l.language}</span> | {l.proficiency}
                </span>
              ))}
            </div>
          </Section>
        );

        if (id === 'achievements' && achievements.length > 0) return (
          <Section title="Recognition" key="achievements">
            {achievements.map(a => (
              <div key={a.id} style={{ display:'flex', justifyContent:'space-between', marginBottom:'6px', flexWrap:'wrap' }}>
                <span style={{ fontSize: fs.b, color:'#334155', fontWeight:300 }}>{a.title}{a.organization ? ` | ${a.organization}` : ''}</span>
                {a.date && <span style={{ fontSize: fs.m, color:'#94A3B8' }}>{formatDate(a.date)}</span>}
              </div>
            ))}
          </Section>
        );

        if (id === 'references' && references.length > 0) return (
          <Section title="References" key="references">
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'16px' }}>
              {references.map(r => (
                <div key={r.id}>
                  <p style={{ fontSize: fs.b, fontWeight:600, color:'#0F172A', margin:0 }}>{r.name}</p>
                  <p style={{ fontSize: fs.m, color:'#64748B', margin:'2px 0 0', fontWeight:300 }}>{r.position}{r.company ? `, ${r.company}` : ''}</p>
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
                  <p key={i} style={{ fontSize: fs.b, color:'#64748B', lineHeight:1.7, fontWeight:300, marginBottom:'3px' }}>- {item}</p>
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
