import React from 'react';
import type { ResumeData } from '@/types/resume';
import { formatDate } from '@/utils/helpers';
import { useResume } from '@/context/ResumeContext';

interface TemplateProps { data: ResumeData; }

// ATS CLEAN | Ultra-readable, zero decoration, maximum machine-parseability
export function AtsProTemplate({ data }: TemplateProps) {
  const { personal, education, experience, projects, skills, certifications, languages, achievements, references, customSections } = data;
  const { themeConfig } = useResume();

  const fs = themeConfig.fontSize === 'compact'
    ? { name: '16px', subtitle: '10px', h: '10px', ih: '10.5px', b: '9.5px', m: '9px' }
    : themeConfig.fontSize === 'spacious'
    ? { name: '22px', subtitle: '13px', h: '13px', ih: '13px', b: '12px', m: '11px' }
    : { name: '18px', subtitle: '11.5px', h: '11.5px', ih: '11.5px', b: '10.5px', m: '10px' };

  const gap = themeConfig.spacing === 'tight' ? '10px' : themeConfig.spacing === 'relaxed' ? '22px' : '15px';
  const pad = themeConfig.spacing === 'tight' ? '24px' : themeConfig.spacing === 'relaxed' ? '48px' : '36px';

  const Rule = () => <div style={{ borderTop:'1px solid #000', margin:'5px 0 8px' }} />;
  const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <div style={{ marginBottom: gap }}>
      <h2 style={{ fontSize: fs.h, fontWeight:700, color:'#000', textTransform:'uppercase', letterSpacing:'0.05em', margin:0 }}>{title}</h2>
      <Rule />
      {children}
    </div>
  );

  const sO = data.sectionOrder || ['summary','experience','education','projects','skills','certifications','languages','achievements','references','customSections'];
  const sections = sO.filter(s => ['summary','experience','education','projects','skills','certifications','languages','achievements','references','customSections'].includes(s));

  return (
    <div style={{ minHeight:'100%', fontFamily: themeConfig.fontFamily || 'Arial, sans-serif', backgroundColor:'#fff', color:'#000', padding: pad, boxSizing:'border-box' }}>
      {/* Header */}
      <div style={{ textAlign:'center', marginBottom: gap }}>
        <h1 style={{ fontSize: fs.name, fontWeight:700, color:'#000', margin:0, letterSpacing:'0.04em' }}>{personal.fullName}</h1>
        {personal.professionalTitle && (
          <p style={{ fontSize: fs.subtitle, color:'#000', margin:'3px 0 0', fontWeight:400 }}>{personal.professionalTitle}</p>
        )}
        <p style={{ fontSize: fs.b, color:'#000', margin:'6px 0 0' }}>
          {[personal.email, personal.phone, personal.location, personal.linkedin, personal.github, personal.portfolio].filter(Boolean).join('  |  ')}
        </p>
      </div>
      <div style={{ borderTop:'2px solid #000', marginBottom: gap }} />

      {sections.map(id => {
        if (id === 'summary' && personal.summary) return (
          <Section title="Professional Summary" key="summary">
            <p style={{ fontSize: fs.b, color:'#000', lineHeight:1.65, margin:0 }}>{personal.summary}</p>
          </Section>
        );

        if (id === 'experience' && experience.length > 0) return (
          <Section title="Work Experience" key="experience">
            <div style={{ display:'flex', flexDirection:'column', gap: gap }}>
              {experience.map(exp => (
                <div key={exp.id}>
                  <div style={{ display:'flex', justifyContent:'space-between', alignItems:'baseline', flexWrap:'wrap' }}>
                    <div>
                      <span style={{ fontSize: fs.ih, fontWeight:700, color:'#000' }}>{exp.role}</span>
                      <span style={{ fontSize: fs.b, color:'#000', marginLeft:'8px' }}>{exp.company}{exp.location ? `, ${exp.location}` : ''}{exp.employmentType ? ` (${exp.employmentType})` : ''}</span>
                    </div>
                    <span style={{ fontSize: fs.b, color:'#000', fontWeight:400 }}>
                      {formatDate(exp.startDate)}{exp.startDate?' - ':''}{exp.current?'Present':formatDate(exp.endDate)}
                    </span>
                  </div>
                  {exp.responsibilities.filter(r=>r).length > 0 && (
                    <ul style={{ margin:'5px 0 0 16px', padding:0, display:'flex', flexDirection:'column', gap:'2px' }}>
                      {exp.responsibilities.filter(r=>r).map((r,i) => (
                        <li key={i} style={{ fontSize: fs.b, color:'#000', lineHeight:1.6 }}>{r}</li>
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
                <div key={edu.id} style={{ display:'flex', justifyContent:'space-between', flexWrap:'wrap' }}>
                  <div>
                    <span style={{ fontSize: fs.ih, fontWeight:700, color:'#000' }}>{edu.degree}{edu.field ? ` in ${edu.field}` : ''}</span>
                    <span style={{ fontSize: fs.b, color:'#000', marginLeft:'8px' }}>{edu.institution}{edu.location ? `, ${edu.location}` : ''}</span>
                    {edu.grade && <span style={{ fontSize: fs.b, color:'#000', marginLeft:'8px' }}>| GPA: {edu.grade}</span>}
                  </div>
                  <span style={{ fontSize: fs.b, color:'#000' }}>{formatDate(edu.startDate)}{edu.startDate?' - ':''}{edu.current?'Present':formatDate(edu.endDate)}</span>
                </div>
              ))}
            </div>
          </Section>
        );

        if (id === 'skills' && skills.length > 0) return (
          <Section title="Skills" key="skills">
            <p style={{ fontSize: fs.b, color:'#000', margin:0, lineHeight:1.8 }}>
              {skills.map(s => `${s.name} (${s.level})`).join(' | ')}
            </p>
          </Section>
        );

        if (id === 'projects' && projects.length > 0) return (
          <Section title="Projects" key="projects">
            <div style={{ display:'flex', flexDirection:'column', gap: gap }}>
              {projects.map(p => (
                <div key={p.id}>
                  <div style={{ display:'flex', justifyContent:'space-between', flexWrap:'wrap' }}>
                    <span style={{ fontSize: fs.ih, fontWeight:700, color:'#000' }}>{p.name}</span>
                    {p.duration && <span style={{ fontSize: fs.b, color:'#000' }}>{p.duration}</span>}
                  </div>
                  {p.description && <p style={{ fontSize: fs.b, color:'#000', margin:'3px 0 0', lineHeight:1.6 }}>{p.description}</p>}
                  {p.technologies.length > 0 && <p style={{ fontSize: fs.b, color:'#000', margin:'2px 0 0' }}>Technologies: {p.technologies.join(', ')}</p>}
                  {p.githubLink && <p style={{ fontSize: fs.m, color:'#000', margin:'2px 0 0' }}>GitHub: {p.githubLink}</p>}
                </div>
              ))}
            </div>
          </Section>
        );

        if (id === 'certifications' && certifications.length > 0) return (
          <Section title="Certifications" key="certifications">
            <div style={{ display:'flex', flexDirection:'column', gap:'5px' }}>
              {certifications.map(c => (
                <div key={c.id} style={{ display:'flex', justifyContent:'space-between', flexWrap:'wrap' }}>
                  <span style={{ fontSize: fs.b, color:'#000', fontWeight:600 }}>{c.name}</span>
                  <span style={{ fontSize: fs.b, color:'#000' }}>{c.organization}{c.issueDate ? ` | ${formatDate(c.issueDate)}` : ''}</span>
                </div>
              ))}
            </div>
          </Section>
        );

        if (id === 'languages' && languages.length > 0) return (
          <Section title="Languages" key="languages">
            <p style={{ fontSize: fs.b, color:'#000', margin:0 }}>
              {languages.map(l => `${l.language}: ${l.proficiency}`).join(' | ')}
            </p>
          </Section>
        );

        if (id === 'achievements' && achievements.length > 0) return (
          <Section title="Achievements & Awards" key="achievements">
            <div style={{ display:'flex', flexDirection:'column', gap:'4px' }}>
              {achievements.map(a => (
                <div key={a.id} style={{ display:'flex', justifyContent:'space-between', flexWrap:'wrap' }}>
                  <span style={{ fontSize: fs.b, color:'#000' }}>{a.title}{a.organization ? ` - ${a.organization}` : ''}</span>
                  {a.date && <span style={{ fontSize: fs.b, color:'#000' }}>{formatDate(a.date)}</span>}
                </div>
              ))}
            </div>
          </Section>
        );

        if (id === 'references' && references.length > 0) return (
          <Section title="References" key="references">
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'10px' }}>
              {references.map(r => (
                <div key={r.id}>
                  <p style={{ fontSize: fs.b, fontWeight:700, color:'#000', margin:0 }}>{r.name}</p>
                  <p style={{ fontSize: fs.m, color:'#000', margin:'1px 0 0' }}>{r.position}{r.company ? `, ${r.company}` : ''}</p>
                  {(r.email||r.phone) && <p style={{ fontSize: fs.m, color:'#000', margin:'1px 0 0' }}>{[r.email, r.phone].filter(Boolean).join(' | ')}</p>}
                </div>
              ))}
            </div>
          </Section>
        );

        if (id === 'customSections' && customSections.length > 0) return (
          <React.Fragment key="custom">
            {customSections.map(cs => cs.title && cs.items.length > 0 && (
              <Section title={cs.title} key={cs.id}>
                <ul style={{ margin:'0 0 0 16px', padding:0, display:'flex', flexDirection:'column', gap:'2px' }}>
                  {cs.items.map((item, i) => <li key={i} style={{ fontSize: fs.b, color:'#000', lineHeight:1.6 }}>{item}</li>)}
                </ul>
              </Section>
            ))}
          </React.Fragment>
        );
        return null;
      })}
    </div>
  );
}
