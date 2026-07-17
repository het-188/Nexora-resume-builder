import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, ChevronDown, ChevronUp } from 'lucide-react';
import { useResume } from '@/context/ResumeContext';
import { generateId } from '@/utils/helpers';
import type { Education } from '@/types/resume';
import { MonthYearPicker } from '@/components/ui/MonthYearPicker';

interface StepProps { onNext: () => void; onBack: () => void; }

export function EducationStep({ onNext, onBack }: StepProps) {
  const { resumeData, updateResumeData } = useResume();
  const [openId, setOpenId] = useState<string | null>(null);

  const addEdu = () => {
    const newEdu: Education = {
      id: generateId(), institution: '', degree: '', field: '',
      grade: '', location: '', startDate: '', endDate: '',
      current: false, description: '',
    };
    updateResumeData(prev => ({ ...prev, education: [...prev.education, newEdu] }));
    setOpenId(newEdu.id);
  };

  const updateEdu = (id: string, updates: Partial<Education>) => {
    updateResumeData(prev => ({
      ...prev,
      education: prev.education.map(e => e.id === id ? { ...e, ...updates } : e),
    }));
  };

  const removeEdu = (id: string) => {
    updateResumeData(prev => ({ ...prev, education: prev.education.filter(e => e.id !== id) }));
  };

  return (
    <div className="max-w-2xl mx-auto pb-24">
      <h2 className="text-3xl font-bold font-['Outfit'] text-white mb-2">Education</h2>
      <p className="text-[#64748B] mb-8">Add your educational background</p>

      <div className="space-y-3">
        <AnimatePresence>
          {resumeData.education.map((edu, i) => (
            <motion.div key={edu.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, height: 0 }} className="glass-card overflow-hidden">
              <div onClick={() => setOpenId(openId === edu.id ? null : edu.id)} className="w-full flex items-center justify-between p-4 text-left cursor-pointer select-none">
                <div>
                  <p className="text-sm font-medium text-white">{edu.degree || `Education ${i + 1}`}</p>
                  {edu.institution && <p className="text-xs text-[#64748B] mt-0.5">{edu.institution}</p>}
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={e => { e.stopPropagation(); removeEdu(edu.id); }} className="w-7 h-7 rounded-lg hover:bg-red-500/10 flex items-center justify-center text-[#475569] hover:text-red-400 transition-colors"><Trash2 size={14} /></button>
                  {openId === edu.id ? <ChevronUp size={16} className="text-[#475569]" /> : <ChevronDown size={16} className="text-[#475569]" />}
                </div>
              </div>
              <AnimatePresence>
                {openId === edu.id && (
                  <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                    <div className="px-4 pb-4 grid grid-cols-2 gap-3">
                      <div className="col-span-2"><label className="block text-xs text-[#94A3B8] mb-1">Institution</label><input value={edu.institution} onChange={e => updateEdu(edu.id, { institution: e.target.value })} className="w-full h-10 px-3 rounded-lg bg-[#0F172A] border border-[#334155] text-white text-sm focus:border-[#6366F1] outline-none" /></div>
                      <div><label className="block text-xs text-[#94A3B8] mb-1">Degree</label><input value={edu.degree} onChange={e => updateEdu(edu.id, { degree: e.target.value })} className="w-full h-10 px-3 rounded-lg bg-[#0F172A] border border-[#334155] text-white text-sm focus:border-[#6366F1] outline-none" /></div>
                      <div><label className="block text-xs text-[#94A3B8] mb-1">Field of Study</label><input value={edu.field} onChange={e => updateEdu(edu.id, { field: e.target.value })} className="w-full h-10 px-3 rounded-lg bg-[#0F172A] border border-[#334155] text-white text-sm focus:border-[#6366F1] outline-none" /></div>
                      <div><label className="block text-xs text-[#94A3B8] mb-1">Grade / GPA</label><input value={edu.grade} onChange={e => updateEdu(edu.id, { grade: e.target.value })} className="w-full h-10 px-3 rounded-lg bg-[#0F172A] border border-[#334155] text-white text-sm focus:border-[#6366F1] outline-none" /></div>
                      <div><label className="block text-xs text-[#94A3B8] mb-1">Location</label><input value={edu.location} onChange={e => updateEdu(edu.id, { location: e.target.value })} className="w-full h-10 px-3 rounded-lg bg-[#0F172A] border border-[#334155] text-white text-sm focus:border-[#6366F1] outline-none" /></div>
                      <MonthYearPicker label="Start Date" value={edu.startDate} onChange={v => updateEdu(edu.id, { startDate: v })} />
                      <div className="flex flex-col">
                        <MonthYearPicker label="End Date" value={edu.endDate} onChange={v => updateEdu(edu.id, { endDate: v })} disabled={edu.current} />
                        <label className="flex items-center gap-2 mt-2 text-xs text-[#94A3B8] cursor-pointer"><input type="checkbox" checked={edu.current} onChange={e => updateEdu(edu.id, { current: e.target.checked })} className="rounded accent-[#6366F1]" /> Currently studying</label>
                      </div>
                      <div className="col-span-2"><label className="block text-xs text-[#94A3B8] mb-1">Description</label><textarea value={edu.description} onChange={e => updateEdu(edu.id, { description: e.target.value })} rows={2} className="w-full px-3 py-2 rounded-lg bg-[#0F172A] border border-[#334155] text-white text-sm focus:border-[#6366F1] outline-none resize-none" /></div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      <button onClick={addEdu} className="mt-4 w-full glass-card glass-card-hover p-4 flex items-center justify-center gap-2 text-sm text-[#94A3B8] hover:text-white cursor-pointer"><Plus size={18} /> Add Education</button>
    </div>
  );
}
