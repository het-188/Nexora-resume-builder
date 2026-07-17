import React from 'react';
import type { ResumeData } from '@/types/resume';
import { formatDate } from '@/utils/helpers';
import { useResume } from '@/context/ResumeContext';

interface TemplateProps { data: ResumeData; }

// SILICON VALLEY | Stripe-inspired single column, editorial, clean and modern
export function AuroraTemplate({ data }: TemplateProps) {
  const { personal, education, experience, projects, skills, certifications, languages, achievements, references, customSections } = data;
  const { themeConfig } = useResume();
  const accent = themeConfig.accentColor;

  const fs = themeConfig.fontSize === 'compact'
    ? { name: '22px', subtitle: '11px', h: '8.5px', ih: '10.5px', b: '9.5px', m: '8.5px' }
    : themeConfig.fontSize === 'spacious'
    ? { name: '34px', subtitle: '15px', h: '11px', ih: '13px', b: '12px', m: '10.5px' }
    : { name: '28px', subtitle: '13px', h: '9.5px', ih: '11.5px', b: '10.5px', m: '9.5px' };

  const gap = themeConfig.spacing === 'tight' ? '12px' : themeConfig.spacing === 'relaxed' ? '28px' : '20px';
  const pad = themeConfig.spacing === 'tight' ? '28px' : themeConfig.spacing === 'relaxed' ? '56px' : '40px';

  const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <div style={{ marginBottom: gap }}>
      <div style={{ display:'flex', alignItems:'center', gap:'12px', marginBottom:'10px', paddingBottom:'8px', borderBottom:`1px solid #F1F5F9` }}>
        <span style={{ width:'3px', height:'14px', backgroundColor: accent, borderRadius:'2px', flexShrink:0, display:'inline-block' }} />
        <h2 style={{ fontSize: fs.h, fontWeight:800, letterSpacing:'0.18em', color:'#94A3B8', textTransform:'uppercase', margin:0 }}>{title}</h2>
      </div>
      {children}
    </div>
  );

  const sO = data.sectionOrder || ['summary','experience','education','projects','skills','certifications','languages','achievements','references','customSections'];
  const sections = sO.filter(s => ['summary','experience','education','projects','skills','certifications','languages','achievements','references','customSections'].includes(s));

  return (
    <div style={{ minHeight:'100%', fontFamily: themeConfig.fontFamily, backgroundColor:'#fff', color:'#1E293B', padding: pad, boxSizing:'border-box' }}>
      {/* Header */}
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom: gap, paddingBottom: gap, borderBottom:`2px solid #0F172A` }}>
        <div>
          <h1 style={{ fontSize: fs.name, fontWeight:800, color:'#0F172A', letterSpacing:'-0.03em', lineHeight:1.05, margin:0 }}>{personal.fullName}</h1>
          {personal.professionalTitle && (
            <p style={{ fontSize: fs.subtitle, color: accent, fontWeight:500, marginTop:'6px', letterSpacing:'0.02em' }}>{personal.professionalTitle}</p>
          )}
        </div>
        <div style={{ display:'flex', flexDirection:'column', alignItems:'flex-end', gap:'3px', flexShrink:0 }}>
          {personal.email && <span style={{ fontSize: fs.m, color:'#64748B', fontFamily:'monospace' }}>{personal.email}</span>}
          {personal.phone && <span style={{ fontSize: fs.m, color:'#64748B' }}>{personal.phone}</span>}
          {personal.location && <span style={{ fontSize: fs.m, color:'#64748B' }}>{personal.location}</span>}
          {personal.linkedin && <span style={{ fontSize: fs.m, color: accent }}>{personal.linkedin}</span>}
          {personal.github && <span style={{ fontSize: fs.m, color: accent }}>{personal.github}</span>}
          {personal.portfolio && <span style={{ fontSize: fs.m, color: accent }}>{personal.portfolio}</span>}
        </div>
      </div>

      {/* Sections */}
      {sections.map(id => {
        if (id === 'summary' && personal.summary) return (
          <Section title="Summary" key="summary">
            <p style={{ fontSize: fs.b, color:'#475569', lineHeight:1.8, maxWidth:'680px' }}>{personal.summary}</p>
          </Section>
        );

        if (id === 'experience' && experience.length > 0) return (
          <Section title="Experience" key="experience">
            <div style={{ display:'flex', flexDirection:'column', gap: gap }}>
              {experience.map(exp => (
                <div key={exp.id} style={{ display:'grid', gridTemplateColumns:'140px 1fr', gap:'16px' }}>
                  <div style={{ textAlign:'right', paddingTop:'2px' }}>
                    <span style={{ fontSize: fs.m, color:'#94A3B8', fontFamily:'monospace', display:'block' }}>{formatDate(exp.startDate)}</span>
                    <span style={{ fontSize: fs.m, color:'#94A3B8', fontFamily:'monospace', display:'block' }}>{exp.current ? 'Present' : formatDate(exp.endDate)}</span>
                    {exp.location && <span style={{ fontSize: fs.m, color:'#CBD5E1', display:'block', marginTop:'2px' }}>{exp.location}</span>}
                  </div>
                  <div style={{ borderLeft:`1px solid #E2E8F0`, paddingLeft:'16px' }}>
                    <p style={{ fontSize: fs.ih, fontWeight:700, color:'#0F172A', margin:0 }}>{exp.role}</p>
                    <p style={{ fontSize: fs.b, color:'#64748B', margin:'2px 0 0', fontWeight:500 }}>{exp.company}</p>
                    {exp.responsibilities.filter(r=>r).length > 0 && (
                      <ul style={{ marginTop:'8px', display:'flex', flexDirection:'column', gap:'4px', paddingLeft:0, listStyle:'none' }}>
                        {exp.responsibilities.filter(r=>r).map((r,i) => (
                          <li key={i} style={{ fontSize: fs.b, color:'#475569', lineHeight:1.65, paddingLeft:'12px', position:'relative' }}>
                            <span style={{ position:'absolute', left:0, color: accent }}>–</span>{r}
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
                <div key={edu.id} style={{ display:'grid', gridTemplateColumns:'140px 1fr', gap:'16px' }}>
                  <div style={{ textAlign:'right', paddingTop:'2px' }}>
                    <span style={{ fontSize: fs.m, color:'#94A3B8', fontFamily:'monospace', display:'block' }}>{formatDate(edu.startDate)}</span>
                    <span style={{ fontSize: fs.m, color:'#94A3B8', fontFamily:'monospace', display:'block' }}>{edu.current?'Present':formatDate(edu.endDate)}</span>
                  </div>
                  <div style={{ borderLeft:`1px solid #E2E8F0`, paddingLeft:'16px' }}>
                    <p style={{ fontSize: fs.ih, fontWeight:700, color:'#0F172A', margin:0 }}>{edu.degree}{edu.field ? ` in ${edu.field}` : ''}</p>
                    <p style={{ fontSize: fs.b, color:'#64748B', margin:'2px 0 0' }}>{edu.institution}</p>
                    {edu.grade && <p style={{ fontSize: fs.m, color:'#94A3B8', margin:'2px 0 0' }}>GPA: {edu.grade}</p>}
                  </div>
                </div>
              ))}
            </div>
          </Section>
        );

        if (id === 'skills' && skills.length > 0) return (
          <Section title="Skills" key="skills">
            <div style={{ display:'flex', flexWrap:'wrap', gap:'6px' }}>
              {skills.map(s => (
                <span key={s.id} style={{ fontSize: fs.b, color:'#334155', backgroundColor:'#F8FAFC', border:'1px solid #E2E8F0', borderRadius:'4px', padding:'3px 10px', fontWeight:500 }}>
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
                <div key={p.id}>
                  <div style={{ display:'flex', alignItems:'baseline', gap:'8px' }}>
                    <p style={{ fontSize: fs.ih, fontWeight:700, color:'#0F172A', margin:0 }}>{p.name}</p>
                    {p.liveLink && <span style={{ fontSize: fs.m, color: accent }}>{p.liveLink}</span>}
                  </div>
                  {p.description && <p style={{ fontSize: fs.b, color:'#475569', lineHeight:1.65, marginTop:'4px' }}>{p.description}</p>}
                  {p.technologies.length > 0 && (
                    <div style={{ display:'flex', flexWrap:'wrap', gap:'4px', marginTop:'6px' }}>
                      {p.technologies.map((t,i) => (
                        <span key={i} style={{ fontSize: fs.m, color: accent, backgroundColor:`${accent}12`, borderRadius:'3px', padding:'1px 7px' }}>{t}</span>
                      ))}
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
                <div key={c.id} style={{ padding:'8px 12px', border:'1px solid #E2E8F0', borderRadius:'6px', borderLeft:`3px solid ${accent}` }}>
                  <p style={{ fontSize: fs.b, fontWeight:600, color:'#0F172A', margin:0 }}>{c.name}</p>
                  <p style={{ fontSize: fs.m, color:'#94A3B8', margin:'2px 0 0' }}>{c.organization}</p>
                </div>
              ))}
            </div>
          </Section>
        );

        if (id === 'languages' && languages.length > 0) return (
          <Section title="Languages" key="languages">
            <div style={{ display:'flex', flexWrap:'wrap', gap:'8px' }}>
              {languages.map(l => (
                <div key={l.id} style={{ display:'flex', alignItems:'center', gap:'6px' }}>
                  <span style={{ fontSize: fs.b, fontWeight:600, color:'#334155' }}>{l.language}</span>
                  <span style={{ fontSize: fs.m, color:'#94A3B8' }}>({l.proficiency})</span>
                </div>
              ))}
            </div>
          </Section>
        );

        if (id === 'achievements' && achievements.length > 0) return (
          <Section title="Achievements" key="achievements">
            {achievements.map(a => (
              <div key={a.id} style={{ display:'flex', justifyContent:'space-between', marginBottom:'5px', flexWrap:'wrap' }}>
                <span style={{ fontSize: fs.b, color:'#334155', fontWeight:500 }}>{a.title}{a.organization ? ` | ${a.organization}` : ''}</span>
                {a.date && <span style={{ fontSize: fs.m, color:'#94A3B8', fontFamily:'monospace' }}>{formatDate(a.date)}</span>}
              </div>
            ))}
          </Section>
        );

        if (id === 'references' && references.length > 0) return (
          <Section title="References" key="references">
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'12px' }}>
              {references.map(r => (
                <div key={r.id}>
                  <p style={{ fontSize: fs.b, fontWeight:700, color:'#0F172A', margin:0 }}>{r.name}</p>
                  <p style={{ fontSize: fs.m, color:'#64748B', margin:'2px 0 0' }}>{r.position}{r.company ? `, ${r.company}` : ''}</p>
                  {r.email && <p style={{ fontSize: fs.m, color:'#94A3B8', margin:'1px 0 0' }}>{r.email}</p>}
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
                  <p key={i} style={{ fontSize: fs.b, color:'#475569', lineHeight:1.65, paddingLeft:'12px', position:'relative', marginBottom:'3px' }}>
                    <span style={{ position:'absolute', left:0, color: accent }}>–</span>{item}
                  </p>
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
