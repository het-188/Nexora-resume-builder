import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, ChevronDown, ChevronUp } from 'lucide-react';
import { useResume } from '@/context/ResumeContext';
import { generateId } from '@/utils/helpers';
import type { Experience, EmploymentType } from '@/types/resume';
import { MonthYearPicker } from '@/components/ui/MonthYearPicker';

interface StepProps { onNext: () => void; onBack: () => void; }

const employmentTypes: EmploymentType[] = ['Full-time', 'Part-time', 'Contract', 'Freelance', 'Internship', 'Remote'];

export function ExperienceStep({ onNext, onBack }: StepProps) {
  const { resumeData, updateResumeData } = useResume();
  const [openId, setOpenId] = useState<string | null>(null);

  const addExp = () => {
    const newExp: Experience = {
      id: generateId(), company: '', role: '', location: '',
      employmentType: 'Full-time', startDate: '', endDate: '',
      current: false, responsibilities: [''], achievements: [],
    };
    updateResumeData(prev => ({ ...prev, experience: [...prev.experience, newExp] }));
    setOpenId(newExp.id);
  };

  const updateExp = (id: string, updates: Partial<Experience>) => {
    updateResumeData(prev => ({
      ...prev,
      experience: prev.experience.map(e => e.id === id ? { ...e, ...updates } : e),
    }));
  };

  const removeExp = (id: string) => {
    updateResumeData(prev => ({ ...prev, experience: prev.experience.filter(e => e.id !== id) }));
  };

  const updateResponsibility = (expId: string, index: number, value: string) => {
    const exp = resumeData.experience.find(e => e.id === expId);
    if (!exp) return;
    const resps = [...exp.responsibilities];
    resps[index] = value;
    updateExp(expId, { responsibilities: resps });
  };

  const addResponsibility = (expId: string) => {
    const exp = resumeData.experience.find(e => e.id === expId);
    if (!exp) return;
    updateExp(expId, { responsibilities: [...exp.responsibilities, ''] });
  };

  const removeResponsibility = (expId: string, index: number) => {
    const exp = resumeData.experience.find(e => e.id === expId);
    if (!exp) return;
    updateExp(expId, { responsibilities: exp.responsibilities.filter((_, i) => i !== index) });
  };

  return (
    <div className="max-w-2xl mx-auto pb-24">
      <h2 className="text-3xl font-bold font-['Outfit'] text-white mb-2">Work Experience</h2>
      <p className="text-[#64748B] mb-8">Add your professional experience, most recent first</p>

      <div className="space-y-3">
        <AnimatePresence>
          {resumeData.experience.map((exp, i) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, height: 0 }}
              className="glass-card overflow-hidden"
            >
              <div
                onClick={() => setOpenId(openId === exp.id ? null : exp.id)}
                className="w-full flex items-center justify-between p-4 text-left cursor-pointer select-none"
              >
                <div>
                  <p className="text-sm font-medium text-white">{exp.role || `Experience ${i + 1}`}</p>
                  {exp.company && <p className="text-xs text-[#64748B] mt-0.5">{exp.company}</p>}
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={e => { e.stopPropagation(); removeExp(exp.id); }} className="w-7 h-7 rounded-lg hover:bg-red-500/10 flex items-center justify-center text-[#475569] hover:text-red-400 transition-colors">
                    <Trash2 size={14} />
                  </button>
                  {openId === exp.id ? <ChevronUp size={16} className="text-[#475569]" /> : <ChevronDown size={16} className="text-[#475569]" />}
                </div>
              </div>

              <AnimatePresence>
                {openId === exp.id && (
                  <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                    <div className="px-4 pb-4 space-y-3">
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs text-[#94A3B8] mb-1">Job Title</label>
                          <input value={exp.role} onChange={e => updateExp(exp.id, { role: e.target.value })} className="w-full h-10 px-3 rounded-lg bg-[#0F172A] border border-[#334155] text-white text-sm focus:border-[#6366F1] outline-none transition-all" />
                        </div>
                        <div>
                          <label className="block text-xs text-[#94A3B8] mb-1">Company</label>
                          <input value={exp.company} onChange={e => updateExp(exp.id, { company: e.target.value })} className="w-full h-10 px-3 rounded-lg bg-[#0F172A] border border-[#334155] text-white text-sm focus:border-[#6366F1] outline-none transition-all" />
                        </div>
                        <div>
                          <label className="block text-xs text-[#94A3B8] mb-1">Location</label>
                          <input value={exp.location} onChange={e => updateExp(exp.id, { location: e.target.value })} className="w-full h-10 px-3 rounded-lg bg-[#0F172A] border border-[#334155] text-white text-sm focus:border-[#6366F1] outline-none transition-all" />
                        </div>
                        <div>
                          <label className="block text-xs text-[#94A3B8] mb-1">Employment Type</label>
                          <select value={exp.employmentType} onChange={e => updateExp(exp.id, { employmentType: e.target.value as EmploymentType })} className="w-full h-10 px-3 rounded-lg bg-[#0F172A] border border-[#334155] text-white text-sm focus:border-[#6366F1] outline-none">
                            {employmentTypes.map(t => <option key={t} value={t}>{t}</option>)}
                          </select>
                        </div>
                        <MonthYearPicker label="Start Date" value={exp.startDate} onChange={v => updateExp(exp.id, { startDate: v })} />
                        <div className="flex flex-col">
                          <MonthYearPicker label="End Date" value={exp.endDate} onChange={v => updateExp(exp.id, { endDate: v })} disabled={exp.current} />
                          <label className="flex items-center gap-2 mt-2 text-xs text-[#94A3B8] cursor-pointer">
                            <input type="checkbox" checked={exp.current} onChange={e => updateExp(exp.id, { current: e.target.checked })} className="rounded accent-[#6366F1]" />
                            Currently working here
                          </label>
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs text-[#94A3B8] mb-2">Responsibilities</label>
                        {exp.responsibilities.map((r, ri) => (
                          <div key={ri} className="flex gap-2 mb-2">
                            <input value={r} onChange={e => updateResponsibility(exp.id, ri, e.target.value)} className="flex-1 h-10 px-3 rounded-lg bg-[#0F172A] border border-[#334155] text-white text-sm focus:border-[#6366F1] outline-none" />
                            {exp.responsibilities.length > 1 && (
                              <button onClick={() => removeResponsibility(exp.id, ri)} className="w-10 h-10 rounded-lg hover:bg-red-500/10 flex items-center justify-center text-[#475569] hover:text-red-400 transition-colors shrink-0"><Trash2 size={14} /></button>
                            )}
                          </div>
                        ))}
                        <button onClick={() => addResponsibility(exp.id)} className="text-xs text-[#6366F1] hover:text-[#818CF8] flex items-center gap-1 mt-1"><Plus size={14} /> Add responsibility</button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <button onClick={addExp} className="mt-4 w-full glass-card glass-card-hover p-4 flex items-center justify-center gap-2 text-sm text-[#94A3B8] hover:text-white cursor-pointer">
        <Plus size={18} /> Add Experience
      </button>
    </div>
  );
}
