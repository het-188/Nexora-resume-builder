import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, X } from 'lucide-react';
import { useResume } from '@/context/ResumeContext';
import { generateId } from '@/utils/helpers';
import type { Skill, SkillLevel } from '@/types/resume';

interface StepProps { onNext: () => void; onBack: () => void; }

const suggestedSkills: Record<string, string[]> = {
  'Technical': ['JavaScript', 'TypeScript', 'Python', 'React', 'Node.js', 'SQL', 'Git', 'Docker', 'AWS', 'REST APIs'],
  'Frameworks': ['Next.js', 'Express', 'Django', 'Spring Boot', 'Flutter', 'Vue.js', 'Angular', 'TailwindCSS'],
  'Tools': ['Figma', 'Photoshop', 'VS Code', 'Jira', 'Slack', 'Notion', 'Postman', 'MongoDB'],
  'Soft Skills': ['Leadership', 'Communication', 'Problem Solving', 'Team Collaboration', 'Time Management', 'Adaptability'],
};

const skillLevels: SkillLevel[] = ['Beginner', 'Intermediate', 'Advanced', 'Expert'];

export function SkillsStep({ onNext, onBack }: StepProps) {
  const { resumeData, updateResumeData } = useResume();
  const [activeCategory, setActiveCategory] = useState('Technical');
  const [customSkill, setCustomSkill] = useState('');

  const addSkill = (name: string, category: string = activeCategory) => {
    if (resumeData.skills.some(s => s.name.toLowerCase() === name.toLowerCase())) return;
    const skill: Skill = { id: generateId(), name, category, level: 'Intermediate' };
    updateResumeData(prev => ({ ...prev, skills: [...prev.skills, skill] }));
  };

  const removeSkill = (id: string) => {
    updateResumeData(prev => ({ ...prev, skills: prev.skills.filter(s => s.id !== id) }));
  };

  const updateLevel = (id: string, level: SkillLevel) => {
    updateResumeData(prev => ({ ...prev, skills: prev.skills.map(s => s.id === id ? { ...s, level } : s) }));
  };

  const handleCustomAdd = () => {
    if (customSkill.trim()) { addSkill(customSkill.trim()); setCustomSkill(''); }
  };

  return (
    <div className="max-w-2xl mx-auto pb-24">
      <h2 className="text-3xl font-bold font-['Outfit'] text-white mb-2">Skills</h2>
      <p className="text-[#64748B] mb-8">Select from suggestions or add your own</p>

      {/* Category tabs */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {Object.keys(suggestedSkills).map(cat => (
          <button key={cat} onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
              activeCategory === cat ? 'bg-[#6366F1] text-white' : 'bg-[#1E293B] text-[#94A3B8] hover:bg-[#334155]'
            }`}>{cat}</button>
        ))}
      </div>

      {/* Suggested pills */}
      <div className="flex flex-wrap gap-2 mb-6">
        {suggestedSkills[activeCategory].map(skill => {
          const isAdded = resumeData.skills.some(s => s.name === skill);
          return (
            <motion.button key={skill} whileTap={{ scale: 0.95 }}
              onClick={() => isAdded ? undefined : addSkill(skill)}
              className={`px-3 py-1.5 rounded-lg text-sm transition-all ${
                isAdded ? 'bg-[#6366F1]/20 text-[#818CF8] border border-[#6366F1]/30 cursor-default' : 'bg-[#1E293B] text-[#94A3B8] hover:bg-[#334155] hover:text-white cursor-pointer border border-transparent'
              }`}>{isAdded ? '✓ ' : '+ '}{skill}</motion.button>
          );
        })}
      </div>

      {/* Custom add */}
      <div className="flex gap-2 mb-8">
        <input value={customSkill} onChange={e => setCustomSkill(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleCustomAdd()}
          className="flex-1 h-10 px-4 rounded-xl bg-[#1E293B] border border-[#334155] text-white text-sm focus:border-[#6366F1] outline-none" />
        <button onClick={handleCustomAdd} className="h-10 px-4 rounded-xl bg-[#6366F1] text-white text-sm font-medium hover:bg-[#4F46E5] transition-colors flex items-center gap-1"><Plus size={16} /> Add</button>
      </div>

      {/* Added skills */}
      {resumeData.skills.length > 0 && (
        <div>
          <p className="text-xs font-medium text-[#94A3B8] mb-3">Added Skills ({resumeData.skills.length})</p>
          <div className="space-y-2">
            <AnimatePresence>
              {resumeData.skills.map(skill => (
                <motion.div key={skill.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}
                  className="flex items-center justify-between p-3 rounded-xl bg-[#1E293B]/50 border border-[#334155]/50">
                  <span className="text-sm text-white font-medium">{skill.name}</span>
                  <div className="flex items-center gap-2">
                    <select value={skill.level} onChange={e => updateLevel(skill.id, e.target.value as SkillLevel)}
                      className="h-7 px-2 rounded-lg bg-[#0F172A] border border-[#334155] text-xs text-[#94A3B8] outline-none">
                      {skillLevels.map(l => <option key={l} value={l}>{l}</option>)}
                    </select>
                    <button onClick={() => removeSkill(skill.id)} className="w-7 h-7 rounded-lg hover:bg-red-500/10 flex items-center justify-center text-[#475569] hover:text-red-400 transition-colors"><X size={14} /></button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      )}
    </div>
  );
}
