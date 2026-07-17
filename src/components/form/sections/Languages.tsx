import React from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Button } from '@/components/ui/Button';
import { useResume } from '@/context/ResumeContext';
import type { Language, LanguageProficiency } from '@/types/resume';
import { generateId } from '@/utils/helpers';

const PROFICIENCY_OPTIONS: { value: LanguageProficiency; label: string }[] = [
  { value: 'Beginner', label: 'Beginner' },
  { value: 'Intermediate', label: 'Intermediate' },
  { value: 'Professional', label: 'Professional' },
  { value: 'Native', label: 'Native / Bilingual' },
];

export function LanguagesSection() {
  const { resumeData, updateResumeData } = useResume();

  const add = () => {
    const item: Language = { id: generateId(), language: '', proficiency: 'Intermediate' };
    updateResumeData(prev => ({ ...prev, languages: [...prev.languages, item] }));
  };

  const update = (id: string, field: keyof Language, value: string) => updateResumeData(prev => ({
    ...prev,
    languages: prev.languages.map(l => l.id === id ? { ...l, [field]: value } : l),
  }));

  const remove = (id: string) => updateResumeData(prev => ({ ...prev, languages: prev.languages.filter(l => l.id !== id) }));

  return (
    <div className="space-y-3">
      {resumeData.languages.length === 0 && (
        <div className="border-2 border-dashed border-[#E5E7EB] dark:border-[#334155] rounded-xl p-6 text-center">
          <p className="text-[14px] text-[#9CA3AF]">No languages added</p>
        </div>
      )}
      {resumeData.languages.map(lang => (
        <div key={lang.id} className="flex items-end gap-3 p-3 border border-[#E5E7EB] dark:border-[#334155] rounded-xl bg-white dark:bg-[#1E293B]">
          <div className="flex-1">
            <Input label="Language" placeholder="English" value={lang.language} onChange={e => update(lang.id, 'language', e.target.value)} />
          </div>
          <div className="flex-1">
            <Select
              label="Proficiency"
              options={PROFICIENCY_OPTIONS}
              value={lang.proficiency}
              onChange={e => update(lang.id, 'proficiency', e.target.value as LanguageProficiency)}
            />
          </div>
          <button onClick={() => remove(lang.id)} className="mb-0.5 w-9 h-12 flex items-center justify-center rounded-xl text-[#9CA3AF] hover:text-[#EF4444] hover:bg-[#FEF2F2]">
            <Trash2 size={14} />
          </button>
        </div>
      ))}
      <Button variant="outline" size="sm" icon={<Plus size={14} />} onClick={add} className="w-full">Add Language</Button>
    </div>
  );
}
