import React, { useState } from 'react';
import { Plus, GripVertical, Trash2 } from 'lucide-react';
import {
  DndContext, closestCenter, KeyboardSensor, PointerSensor,
  useSensor, useSensors, type DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext, sortableKeyboardCoordinates, useSortable, verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Button } from '@/components/ui/Button';
import { SkillChip } from '@/components/ui/SkillChip';
import { useResume } from '@/context/ResumeContext';
import type { Skill, SkillLevel } from '@/types/resume';
import { generateId } from '@/utils/helpers';

const LEVEL_OPTIONS: { value: SkillLevel; label: string }[] = [
  { value: 'Beginner', label: 'Beginner' },
  { value: 'Intermediate', label: 'Intermediate' },
  { value: 'Advanced', label: 'Advanced' },
  { value: 'Expert', label: 'Expert' },
];

function SkillRow({ skill, onUpdate, onDelete }: {
  skill: Skill;
  onUpdate: (field: keyof Skill, value: string) => void;
  onDelete: () => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: skill.id });
  const style = { transform: CSS.Transform.toString(transform), transition, opacity: isDragging ? 0.5 : 1 };

  return (
    <div ref={setNodeRef} style={style} className="flex items-center gap-2 p-2 border border-[#E5E7EB] dark:border-[#334155] rounded-xl bg-white dark:bg-[#1E293B]">
      <button {...attributes} {...listeners} className="cursor-grab active:cursor-grabbing text-[#D1D5DB] hover:text-[#9CA3AF] touch-none shrink-0">
        <GripVertical size={14} />
      </button>
      <div className="flex-1 min-w-0">
        <input
          value={skill.name}
          onChange={e => onUpdate('name', e.target.value)}
          placeholder="Skill name"
          className="w-full text-[14px] bg-transparent text-[#111827] dark:text-[#F1F5F9] placeholder:text-[#9CA3AF] focus:outline-none"
        />
      </div>
      <div className="w-28 shrink-0">
        <input
          value={skill.category}
          onChange={e => onUpdate('category', e.target.value)}
          placeholder="Category"
          className="w-full text-[13px] bg-transparent text-[#6B7280] placeholder:text-[#D1D5DB] focus:outline-none"
        />
      </div>
      <select
        value={skill.level}
        onChange={e => onUpdate('level', e.target.value)}
        className="shrink-0 text-[12px] bg-transparent text-[#6B7280] cursor-pointer focus:outline-none"
      >
        {LEVEL_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
      <SkillChip name={skill.level} level={skill.level} />
      <button onClick={onDelete} className="shrink-0 w-7 h-7 flex items-center justify-center rounded-lg text-[#9CA3AF] hover:text-[#EF4444] hover:bg-[#FEF2F2]">
        <Trash2 size={13} />
      </button>
    </div>
  );
}

export function SkillsSection() {
  const { resumeData, updateResumeData } = useResume();
  const [newSkill, setNewSkill] = useState('');
  const [newLevel, setNewLevel] = useState<SkillLevel>('Intermediate');
  const [newCategory, setNewCategory] = useState('');

  const sensors = useSensors(useSensor(PointerSensor), useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }));

  const add = () => {
    if (!newSkill.trim()) return;
    const item: Skill = { id: generateId(), name: newSkill.trim(), category: newCategory.trim(), level: newLevel };
    updateResumeData(prev => ({ ...prev, skills: [...prev.skills, item] }));
    setNewSkill('');
    setNewCategory('');
  };

  const update = (id: string, field: keyof Skill, value: string) => updateResumeData(prev => ({
    ...prev,
    skills: prev.skills.map(s => s.id === id ? { ...s, [field]: value } : s),
  }));
  const remove = (id: string) => updateResumeData(prev => ({ ...prev, skills: prev.skills.filter(s => s.id !== id) }));

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      updateResumeData(prev => {
        const items = [...prev.skills];
        const oi = items.findIndex(s => s.id === active.id);
        const ni = items.findIndex(s => s.id === over.id);
        const [rem] = items.splice(oi, 1);
        items.splice(ni, 0, rem);
        return { ...prev, skills: items };
      });
    }
  };

  return (
    <div className="space-y-3">
      {/* Quick add */}
      <div className="flex gap-2 flex-wrap">
        <input
          value={newSkill}
          onChange={e => setNewSkill(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); add(); } }}
          placeholder="Skill name (e.g. React)"
          className="flex-1 h-9 min-w-[120px] px-3 text-[14px] bg-white dark:bg-[#1E293B] border border-[#E5E7EB] dark:border-[#334155] rounded-lg placeholder:text-[#9CA3AF] text-[#111827] dark:text-[#F1F5F9] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/30"
        />
        <input
          value={newCategory}
          onChange={e => setNewCategory(e.target.value)}
          placeholder="Category"
          className="w-28 h-9 px-3 text-[14px] bg-white dark:bg-[#1E293B] border border-[#E5E7EB] dark:border-[#334155] rounded-lg placeholder:text-[#9CA3AF] text-[#111827] dark:text-[#F1F5F9] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/30"
        />
        <select
          value={newLevel}
          onChange={e => setNewLevel(e.target.value as SkillLevel)}
          className="h-9 px-2 text-[13px] bg-white dark:bg-[#1E293B] border border-[#E5E7EB] dark:border-[#334155] rounded-lg text-[#374151] dark:text-[#CBD5E1] cursor-pointer focus:outline-none"
        >
          {LEVEL_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        <Button variant="primary" size="sm" icon={<Plus size={13} />} onClick={add}>Add</Button>
      </div>

      {resumeData.skills.length === 0 && (
        <div className="border-2 border-dashed border-[#E5E7EB] dark:border-[#334155] rounded-xl p-6 text-center">
          <p className="text-[14px] text-[#9CA3AF]">No skills added yet</p>
        </div>
      )}

      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={resumeData.skills.map(s => s.id)} strategy={verticalListSortingStrategy}>
          <div className="space-y-1.5">
            {resumeData.skills.map(skill => (
              <SkillRow key={skill.id} skill={skill} onUpdate={(f, v) => update(skill.id, f, v)} onDelete={() => remove(skill.id)} />
            ))}
          </div>
        </SortableContext>
      </DndContext>
    </div>
  );
}
