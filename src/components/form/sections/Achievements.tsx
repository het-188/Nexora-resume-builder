import React from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Button } from '@/components/ui/Button';
import { useResume } from '@/context/ResumeContext';
import type { Achievement } from '@/types/resume';
import { generateId } from '@/utils/helpers';

export function AchievementsSection() {
  const { resumeData, updateResumeData } = useResume();

  const add = () => {
    const item: Achievement = { id: generateId(), title: '', description: '', date: '', organization: '' };
    updateResumeData(prev => ({ ...prev, achievements: [...prev.achievements, item] }));
  };

  const update = (id: string, field: keyof Achievement, value: string) => updateResumeData(prev => ({
    ...prev,
    achievements: prev.achievements.map(a => a.id === id ? { ...a, [field]: value } : a),
  }));

  const remove = (id: string) => updateResumeData(prev => ({ ...prev, achievements: prev.achievements.filter(a => a.id !== id) }));

  return (
    <div className="space-y-4">
      {resumeData.achievements.length === 0 && (
        <div className="border-2 border-dashed border-[#E5E7EB] dark:border-[#334155] rounded-xl p-6 text-center">
          <p className="text-[14px] text-[#9CA3AF]">No achievements added</p>
        </div>
      )}
      {resumeData.achievements.map(ach => (
        <div key={ach.id} className="border border-[#E5E7EB] dark:border-[#334155] rounded-xl p-4 space-y-3 bg-white dark:bg-[#1E293B]">
          <div className="flex items-center justify-between">
            <p className="text-[14px] font-medium text-[#111827] dark:text-[#F1F5F9] truncate">{ach.title || 'New Achievement'}</p>
            <button onClick={() => remove(ach.id)} className="w-7 h-7 flex items-center justify-center rounded-lg text-[#9CA3AF] hover:text-[#EF4444] hover:bg-[#FEF2F2]"><Trash2 size={13} /></button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input label="Title" placeholder="Best Innovation Award" value={ach.title} onChange={e => update(ach.id, 'title', e.target.value)} />
            <Input label="Organization" placeholder="Google" value={ach.organization} onChange={e => update(ach.id, 'organization', e.target.value)} />
            <div className="sm:col-span-2">
              <Input label="Date" type="month" value={ach.date} onChange={e => update(ach.id, 'date', e.target.value)} />
            </div>
          </div>
          <Textarea label="Description" placeholder="Describe the achievement and its impact..." value={ach.description} onChange={e => update(ach.id, 'description', e.target.value)} />
        </div>
      ))}
      <Button variant="outline" size="sm" icon={<Plus size={14} />} onClick={add} className="w-full">Add Achievement</Button>
    </div>
  );
}
