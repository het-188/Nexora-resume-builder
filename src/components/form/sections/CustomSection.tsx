import React, { useState } from 'react';
import { Plus, Trash2, X } from 'lucide-react';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useResume } from '@/context/ResumeContext';
import type { CustomSection } from '@/types/resume';
import { generateId } from '@/utils/helpers';

function CustomSectionCard({ section, onUpdate, onDelete }: {
  section: CustomSection;
  onUpdate: (updated: CustomSection) => void;
  onDelete: () => void;
}) {
  const [draft, setDraft] = useState('');

  const addItem = () => {
    if (!draft.trim()) return;
    onUpdate({ ...section, items: [...section.items, draft.trim()] });
    setDraft('');
  };

  return (
    <div className="border border-[#E5E7EB] dark:border-[#334155] rounded-xl p-4 space-y-3 bg-white dark:bg-[#1E293B]">
      <div className="flex items-center gap-3">
        <Input
          placeholder="Section title (e.g. Volunteer Work)"
          value={section.title}
          onChange={e => onUpdate({ ...section, title: e.target.value })}
          className="flex-1"
        />
        <button onClick={onDelete} className="shrink-0 w-9 h-12 flex items-center justify-center rounded-xl text-[#9CA3AF] hover:text-[#EF4444] hover:bg-[#FEF2F2] cursor-pointer">
          <Trash2 size={14} />
        </button>
      </div>
      <div className="space-y-1">
        {section.items.map((item, i) => (
          <div key={i} className="flex items-center gap-2 group">
            <span className="w-1.5 h-1.5 rounded-full bg-[#9CA3AF] shrink-0" />
            <input
              value={item}
              onChange={e => {
                const newItems = [...section.items];
                newItems[i] = e.target.value;
                onUpdate({ ...section, items: newItems });
              }}
              className="flex-1 bg-transparent text-[14px] text-[#374151] dark:text-[#CBD5E1] focus:outline-none border-b border-transparent hover:border-[#E5E7EB] dark:hover:border-[#334155] focus:border-[#10B981] transition-all px-1 py-0.5 rounded"
            />
            <button
              onClick={() => onUpdate({ ...section, items: section.items.filter((_, idx) => idx !== i) })}
              className="opacity-0 group-hover:opacity-100 text-[#EF4444] cursor-pointer"
            >
              <X size={13} />
            </button>
          </div>
        ))}
      </div>
      <div className="flex gap-2">
        <input
          value={draft}
          onChange={e => setDraft(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addItem(); } }}
          placeholder="Add a bullet point..."
          className="flex-1 h-9 px-3 text-[14px] bg-[#F9FAFB] dark:bg-[#273344] border border-[#E5E7EB] dark:border-[#334155] rounded-lg placeholder:text-[#9CA3AF] text-[#111827] dark:text-[#F1F5F9] focus:outline-none focus:ring-2 focus:ring-[#10B981]/30 focus:border-[#10B981]"
        />
        <Button variant="secondary" size="sm" onClick={addItem}>Add</Button>
      </div>
    </div>
  );
}

export function CustomSectionPanel() {
  const { resumeData, updateResumeData } = useResume();

  const add = () => {
    const item: CustomSection = { id: generateId(), title: '', items: [] };
    updateResumeData(prev => ({ ...prev, customSections: [...prev.customSections, item] }));
  };

  const update = (updated: CustomSection) => updateResumeData(prev => ({
    ...prev,
    customSections: prev.customSections.map(s => s.id === updated.id ? updated : s),
  }));

  const remove = (id: string) => updateResumeData(prev => ({ ...prev, customSections: prev.customSections.filter(s => s.id !== id) }));

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2 items-center">
        <span className="text-[12px] text-slate-500 font-medium dark:text-slate-400">Quick Add:</span>
        {['Volunteer Work', 'Publications', 'Courses', 'Awards'].map(preset => (
          <button
            key={preset}
            onClick={() => {
              const item: CustomSection = { id: generateId(), title: preset, items: [] };
              updateResumeData(prev => ({ ...prev, customSections: [...prev.customSections, item] }));
            }}
            className="text-[12px] px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-[#10B981] hover:text-white dark:hover:bg-[#10B981] transition-all border border-slate-200 dark:border-slate-700 cursor-pointer font-medium"
          >
            + {preset}
          </button>
        ))}
      </div>

      {resumeData.customSections.length === 0 && (
        <div className="border-2 border-dashed border-[#E5E7EB] dark:border-[#334155] rounded-xl p-6 text-center">
          <p className="text-[14px] text-[#9CA3AF]">No custom sections yet</p>
          <p className="text-[12px] text-[#C4C9D4] mt-1">Add Volunteer Work, Publications, etc.</p>
        </div>
      )}
      {resumeData.customSections.map(section => (
        <CustomSectionCard key={section.id} section={section} onUpdate={update} onDelete={() => remove(section.id)} />
      ))}
      <Button variant="outline" size="sm" icon={<Plus size={14} />} onClick={add} className="w-full">Add Custom Section</Button>
    </div>
  );
}
