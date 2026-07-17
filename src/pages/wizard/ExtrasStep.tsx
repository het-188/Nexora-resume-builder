import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, ChevronDown, ChevronUp, FolderOpen, Award, Globe, Trophy } from 'lucide-react';
import { useResume } from '@/context/ResumeContext';
import { generateId } from '@/utils/helpers';
import { MonthYearPicker } from '@/components/ui/MonthYearPicker';

interface StepProps { onNext: () => void; onBack: () => void; }

export function ExtrasStep({ onNext, onBack }: StepProps) {
  const { resumeData, updateResumeData } = useResume();
  const [openSection, setOpenSection] = useState<string | null>(null);

  const toggle = (s: string) => setOpenSection(openSection === s ? null : s);

  // Projects
  const addProject = () => {
    updateResumeData(prev => ({ ...prev, projects: [...prev.projects, { id: generateId(), name: '', description: '', technologies: [], githubLink: '', liveLink: '', duration: '', featured: false }] }));
  };
  const removeProject = (id: string) => { updateResumeData(prev => ({ ...prev, projects: prev.projects.filter(p => p.id !== id) })); };
  const updateProject = (id: string, u: Record<string, unknown>) => { updateResumeData(prev => ({ ...prev, projects: prev.projects.map(p => p.id === id ? { ...p, ...u } : p) })); };

  // Certifications
  const addCert = () => {
    updateResumeData(prev => ({ ...prev, certifications: [...prev.certifications, { id: generateId(), name: '', organization: '', issueDate: '', credentialId: '', credentialUrl: '', description: '' }] }));
  };
  const removeCert = (id: string) => { updateResumeData(prev => ({ ...prev, certifications: prev.certifications.filter(c => c.id !== id) })); };
  const updateCert = (id: string, u: Record<string, unknown>) => { updateResumeData(prev => ({ ...prev, certifications: prev.certifications.map(c => c.id === id ? { ...c, ...u } : c) })); };

  // Languages
  const addLang = () => {
    updateResumeData(prev => ({ ...prev, languages: [...prev.languages, { id: generateId(), language: '', proficiency: 'Intermediate' as const }] }));
  };
  const removeLang = (id: string) => { updateResumeData(prev => ({ ...prev, languages: prev.languages.filter(l => l.id !== id) })); };
  const updateLang = (id: string, u: Record<string, unknown>) => { updateResumeData(prev => ({ ...prev, languages: prev.languages.map(l => l.id === id ? { ...l, ...u } : l) })); };

  // Achievements
  const addAch = () => {
    updateResumeData(prev => ({ ...prev, achievements: [...prev.achievements, { id: generateId(), title: '', description: '', date: '', organization: '' }] }));
  };
  const removeAch = (id: string) => { updateResumeData(prev => ({ ...prev, achievements: prev.achievements.filter(a => a.id !== id) })); };
  const updateAch = (id: string, u: Record<string, unknown>) => { updateResumeData(prev => ({ ...prev, achievements: prev.achievements.map(a => a.id === id ? { ...a, ...u } : a) })); };

  const inputCls = 'w-full h-10 px-3 rounded-lg bg-[#0F172A] border border-[#334155] text-white text-sm focus:border-[#10B981] outline-none transition-all';

  const sections = [
    { id: 'projects', icon: <FolderOpen size={18} />, label: 'Projects', count: resumeData.projects.length },
    { id: 'certs', icon: <Award size={18} />, label: 'Certifications', count: resumeData.certifications.length },
    { id: 'languages', icon: <Globe size={18} />, label: 'Languages', count: resumeData.languages.length },
    { id: 'achievements', icon: <Trophy size={18} />, label: 'Achievements', count: resumeData.achievements.length },
  ];

  return (
    <div className="max-w-2xl mx-auto pb-24">
      <h2 className="text-3xl font-bold font-['Outfit'] text-white mb-2">Additional Sections</h2>
      <p className="text-[#64748B] mb-8">Add projects, certifications, languages, and achievements</p>

      <div className="space-y-3">
        {sections.map(sec => (
          <div key={sec.id} className="glass-card overflow-hidden">
            <button onClick={() => toggle(sec.id)} className="w-full flex items-center justify-between p-4 cursor-pointer">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#1E293B] flex items-center justify-center text-[#94A3B8]">{sec.icon}</div>
                <span className="text-sm font-medium text-white">{sec.label}</span>
                {sec.count > 0 && <span className="text-xs px-2 py-0.5 rounded-full bg-[#10B981]/20 text-[#10B981]">{sec.count}</span>}
              </div>
              {openSection === sec.id ? <ChevronUp size={16} className="text-[#475569]" /> : <ChevronDown size={16} className="text-[#475569]" />}
            </button>

            <AnimatePresence>
              {openSection === sec.id && (
                <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                  <div className="px-4 pb-4 space-y-3">
                    {sec.id === 'projects' && (<>
                      {resumeData.projects.map(p => (
                        <div key={p.id} className="p-3 rounded-xl bg-[#0F172A]/50 border border-[#334155]/50 space-y-2">
                          <div className="flex gap-2 items-end">
                            <div className="flex-1">
                              <label className="block text-xs text-[#94A3B8] mb-1">Project Name</label>
                              <input value={p.name} onChange={e => updateProject(p.id, { name: e.target.value })} className={inputCls} placeholder="E-commerce App" />
                            </div>
                            <button onClick={() => removeProject(p.id)} className="w-10 h-10 rounded-lg hover:bg-red-500/10 flex items-center justify-center text-[#475569] hover:text-red-400 shrink-0"><Trash2 size={14} /></button>
                          </div>
                          <div>
                            <label className="block text-xs text-[#94A3B8] mb-1">Description</label>
                            <textarea value={p.description} onChange={e => updateProject(p.id, { description: e.target.value })} rows={2} className="w-full px-3 py-2 rounded-lg bg-[#0F172A] border border-[#334155] text-white text-sm focus:border-[#10B981] outline-none resize-none" placeholder="Built a full stack e-commerce web application..." />
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <label className="block text-xs text-[#94A3B8] mb-1">GitHub Link</label>
                              <input value={p.githubLink || ''} onChange={e => updateProject(p.id, { githubLink: e.target.value })} className={inputCls} placeholder="https://github.com/..." />
                            </div>
                            <div>
                              <label className="block text-xs text-[#94A3B8] mb-1">Live Demo Link</label>
                              <input value={p.liveLink || ''} onChange={e => updateProject(p.id, { liveLink: e.target.value })} className={inputCls} placeholder="https://..." />
                            </div>
                          </div>
                        </div>
                      ))}
                      <button onClick={addProject} className="w-full p-3 rounded-xl border border-dashed border-[#334155] text-[#94A3B8] hover:border-[#10B981] hover:text-white text-sm flex items-center justify-center gap-1 transition-colors cursor-pointer"><Plus size={16} /> Add Project</button>
                    </>)}

                    {sec.id === 'certs' && (<>
                      {resumeData.certifications.map(c => (
                        <div key={c.id} className="p-3 rounded-xl bg-[#0F172A]/50 border border-[#334155]/50 space-y-2">
                          <div className="flex gap-2 items-end">
                            <div className="flex-1">
                              <label className="block text-xs text-[#94A3B8] mb-1">Certification Name</label>
                              <input value={c.name} onChange={e => updateCert(c.id, { name: e.target.value })} className={inputCls} placeholder="AWS Certified Solutions Architect" />
                            </div>
                            <button onClick={() => removeCert(c.id)} className="w-10 h-10 rounded-lg hover:bg-red-500/10 flex items-center justify-center text-[#475569] hover:text-red-400 shrink-0"><Trash2 size={14} /></button>
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <label className="block text-xs text-[#94A3B8] mb-1">Organization</label>
                              <input value={c.organization} onChange={e => updateCert(c.id, { organization: e.target.value })} className={inputCls} placeholder="Amazon Web Services" />
                            </div>
                            <div>
                              <label className="block text-xs text-[#94A3B8] mb-1">Credential URL</label>
                              <input value={c.credentialUrl || ''} onChange={e => updateCert(c.id, { credentialUrl: e.target.value })} className={inputCls} placeholder="https://..." />
                            </div>
                          </div>
                          <div>
                            <MonthYearPicker label="Issue Date" value={c.issueDate} onChange={v => updateCert(c.id, { issueDate: v })} />
                          </div>
                        </div>
                      ))}
                      <button onClick={addCert} className="w-full p-3 rounded-xl border border-dashed border-[#334155] text-[#94A3B8] hover:border-[#10B981] hover:text-white text-sm flex items-center justify-center gap-1 transition-colors cursor-pointer"><Plus size={16} /> Add Certification</button>
                    </>)}

                    {sec.id === 'languages' && (<>
                      {resumeData.languages.map(l => (
                        <div key={l.id} className="flex gap-2 items-end p-3 rounded-xl bg-[#0F172A]/30 border border-[#334155]/30">
                          <div className="flex-1">
                            <label className="block text-xs text-[#94A3B8] mb-1">Language</label>
                            <input value={l.language} onChange={e => updateLang(l.id, { language: e.target.value })} className={inputCls} placeholder="English" />
                          </div>
                          <div className="w-40">
                            <label className="block text-xs text-[#94A3B8] mb-1">Proficiency</label>
                            <select value={l.proficiency} onChange={e => updateLang(l.id, { proficiency: e.target.value })} className="w-full h-10 px-3 rounded-lg bg-[#0F172A] border border-[#334155] text-white text-sm outline-none">
                              <option>Beginner</option>
                              <option>Intermediate</option>
                              <option>Professional</option>
                              <option>Native</option>
                            </select>
                          </div>
                          <button onClick={() => removeLang(l.id)} className="w-10 h-10 rounded-lg hover:bg-red-500/10 flex items-center justify-center text-[#475569] hover:text-red-400 shrink-0"><Trash2 size={14} /></button>
                        </div>
                      ))}
                      <button onClick={addLang} className="w-full p-3 rounded-xl border border-dashed border-[#334155] text-[#94A3B8] hover:border-[#10B981] hover:text-white text-sm flex items-center justify-center gap-1 transition-colors cursor-pointer"><Plus size={16} /> Add Language</button>
                    </>)}

                    {sec.id === 'achievements' && (<>
                      {resumeData.achievements.map(a => (
                        <div key={a.id} className="p-3 rounded-xl bg-[#0F172A]/50 border border-[#334155]/50 space-y-2">
                          <div className="flex gap-2 items-end">
                            <div className="flex-1">
                              <label className="block text-xs text-[#94A3B8] mb-1">Achievement Title</label>
                              <input value={a.title} onChange={e => updateAch(a.id, { title: e.target.value })} className={inputCls} placeholder="1st Place Hackathon" />
                            </div>
                            <button onClick={() => removeAch(a.id)} className="w-10 h-10 rounded-lg hover:bg-red-500/10 flex items-center justify-center text-[#475569] hover:text-red-400 shrink-0"><Trash2 size={14} /></button>
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <label className="block text-xs text-[#94A3B8] mb-1">Organization</label>
                              <input value={a.organization || ''} onChange={e => updateAch(a.id, { organization: e.target.value })} className={inputCls} placeholder="TechStars" />
                            </div>
                            <div>
                              <label className="block text-xs text-[#94A3B8] mb-1">Description</label>
                              <input value={a.description || ''} onChange={e => updateAch(a.id, { description: e.target.value })} className={inputCls} placeholder="Winner out of 100+ teams" />
                            </div>
                          </div>
                          <div>
                            <MonthYearPicker label="Date" value={a.date} onChange={v => updateAch(a.id, { date: v })} />
                          </div>
                        </div>
                      ))}
                      <button onClick={addAch} className="w-full p-3 rounded-xl border border-dashed border-[#334155] text-[#94A3B8] hover:border-[#10B981] hover:text-white text-sm flex items-center justify-center gap-1 transition-colors cursor-pointer"><Plus size={16} /> Add Achievement</button>
                    </>)}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
}
