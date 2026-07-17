import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, GripVertical, Trash2, Copy, ChevronDown, X, Sparkles } from 'lucide-react';
import { AiEnhancerModal } from '@/components/ui/AiEnhancerModal';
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
import { Textarea } from '@/components/ui/Textarea';
import { Button } from '@/components/ui/Button';
import { useResume } from '@/context/ResumeContext';
import { MonthYearPicker } from '@/components/ui/MonthYearPicker';
import type { Experience, EmploymentType } from '@/types/resume';
import { generateId } from '@/utils/helpers';

const EMPLOYMENT_OPTIONS = [
  { value: 'Full-time', label: 'Full-time' },
  { value: 'Part-time', label: 'Part-time' },
  { value: 'Contract', label: 'Contract' },
  { value: 'Freelance', label: 'Freelance' },
  { value: 'Internship', label: 'Internship' },
  { value: 'Remote', label: 'Remote' },
];

function BulletListEditor({ items, onChange, placeholder }: {
  items: string[];
  onChange: (items: string[]) => void;
  placeholder: string;
}) {
  const [draft, setDraft] = useState('');

  const add = () => {
    if (!draft.trim()) return;
    onChange([...items, draft.trim()]);
    setDraft('');
  };

  const updateItem = (index: number, val: string) => {
    const updated = [...items];
    updated[index] = val;
    onChange(updated);
  };

  return (
    <div className="space-y-2">
      <div className="space-y-1">
        {items.map((item, i) => (
          <div key={i} className="flex items-center gap-2 group">
            <span className="w-1.5 h-1.5 rounded-full bg-[#9CA3AF] shrink-0" />
            <input
              value={item}
              onChange={e => updateItem(i, e.target.value)}
              className="flex-1 bg-transparent text-[14px] text-[#374151] dark:text-[#CBD5E1] focus:outline-none border-b border-transparent hover:border-[#E5E7EB] dark:hover:border-[#334155] focus:border-[#10B981] transition-all px-1 py-0.5 rounded"
            />
            <button
              onClick={() => onChange(items.filter((_, idx) => idx !== i))}
              className="opacity-0 group-hover:opacity-100 text-[#EF4444] hover:text-[#DC2626] transition-all cursor-pointer"
              aria-label="Remove"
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
          onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); add(); } }}
          placeholder={placeholder}
          className="flex-1 h-9 px-3 text-[14px] bg-[#F9FAFB] dark:bg-[#273344] border border-[#E5E7EB] dark:border-[#334155] rounded-lg placeholder:text-[#9CA3AF] text-[#111827] dark:text-[#F1F5F9] focus:outline-none focus:ring-2 focus:ring-[#10B981]/30 focus:border-[#10B981]"
        />
        <Button variant="secondary" size="sm" onClick={add}>Add</Button>
      </div>
    </div>
  );
}

function ExperienceCard({ exp, onUpdate, onDelete, onDuplicate }: {
  exp: Experience;
  onUpdate: (field: keyof Experience, value: unknown) => void;
  onDelete: () => void;
  onDuplicate: () => void;
}) {
  const [collapsed, setCollapsed] = useState(false);
  const [aiField, setAiField] = useState<'responsibilities' | 'achievements' | null>(null);
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: exp.id });

  const style = { transform: CSS.Transform.toString(transform), transition, opacity: isDragging ? 0.5 : 1 };

  return (
    <div ref={setNodeRef} style={style} className="border border-[#E5E7EB] dark:border-[#334155] rounded-xl bg-white dark:bg-[#1E293B] overflow-hidden">
      <div className="flex items-center gap-2 px-3 py-3">
        <button {...attributes} {...listeners} className="cursor-grab active:cursor-grabbing text-[#D1D5DB] hover:text-[#9CA3AF] touch-none">
          <GripVertical size={16} />
        </button>
        <div className="flex-1 min-w-0">
          <p className="text-[14px] font-medium text-[#111827] dark:text-[#F1F5F9] truncate">{exp.company || 'New Experience'}</p>
          <p className="text-[12px] text-[#6B7280] truncate">{exp.role}</p>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          <button onClick={onDuplicate} className="w-7 h-7 flex items-center justify-center rounded-lg text-[#9CA3AF] hover:text-[#6B7280] hover:bg-[#F3F4F6] dark:hover:bg-[#334155]"><Copy size={13} /></button>
          <button onClick={onDelete} className="w-7 h-7 flex items-center justify-center rounded-lg text-[#9CA3AF] hover:text-[#EF4444] hover:bg-[#FEF2F2]"><Trash2 size={13} /></button>
          <button onClick={() => setCollapsed(c => !c)} className="w-7 h-7 flex items-center justify-center rounded-lg text-[#9CA3AF] hover:bg-[#F3F4F6] dark:hover:bg-[#334155]">
            <motion.span animate={{ rotate: collapsed ? -90 : 0 }} transition={{ duration: 0.15 }}><ChevronDown size={13} /></motion.span>
          </button>
        </div>
      </div>
      <AnimatePresence initial={false}>
        {!collapsed && (
          <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} transition={{ duration: 0.18 }} style={{ overflow: 'hidden' }}>
            <div className="px-3 pb-3 border-t border-[#F3F4F6] dark:border-[#334155] pt-3 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Input label="Company" placeholder="Google" value={exp.company} onChange={e => onUpdate('company', e.target.value)} />
                <Input label="Role / Title" placeholder="Software Engineer" value={exp.role} onChange={e => onUpdate('role', e.target.value)} />
                <Input label="Location" placeholder="Mountain View, CA" value={exp.location} onChange={e => onUpdate('location', e.target.value)} />
                <Select label="Employment Type" options={EMPLOYMENT_OPTIONS} value={exp.employmentType} onChange={e => onUpdate('employmentType', e.target.value as EmploymentType)} />
                <MonthYearPicker label="Start Date" value={exp.startDate} onChange={v => onUpdate('startDate', v)} />
                <MonthYearPicker label="End Date" value={exp.endDate} onChange={v => onUpdate('endDate', v)} disabled={exp.current} />
              </div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={exp.current} onChange={e => onUpdate('current', e.target.checked)} className="w-4 h-4 rounded accent-[#10B981]" />
                <span className="text-[13px] text-[#6B7280]">Currently working here</span>
              </label>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-[13px] font-medium text-[#374151] dark:text-[#CBD5E1]">Responsibilities</p>
                  <button
                    type="button"
                    onClick={() => setAiField('responsibilities')}
                    className="flex items-center gap-1 text-[11px] font-semibold text-[#6366F1] hover:text-white bg-[#6366F1]/5 hover:bg-[#6366F1] px-2 py-0.5 rounded-lg border border-[#6366F1]/20 cursor-pointer transition-all duration-150"
                  >
                    <Sparkles size={11} /> AI Enhance
                  </button>
                </div>
                <BulletListEditor items={exp.responsibilities} onChange={v => onUpdate('responsibilities', v)} placeholder="Describe a key responsibility..." />
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-[13px] font-medium text-[#374151] dark:text-[#CBD5E1]">Achievements</p>
                  <button
                    type="button"
                    onClick={() => setAiField('achievements')}
                    className="flex items-center gap-1 text-[11px] font-semibold text-[#6366F1] hover:text-white bg-[#6366F1]/5 hover:bg-[#6366F1] px-2 py-0.5 rounded-lg border border-[#6366F1]/20 cursor-pointer transition-all duration-150"
                  >
                    <Sparkles size={11} /> AI Enhance
                  </button>
                </div>
                <BulletListEditor items={exp.achievements} onChange={v => onUpdate('achievements', v)} placeholder="Describe a key achievement..." />
              </div>
            </div>

            <AiEnhancerModal
              open={aiField !== null}
              onClose={() => setAiField(null)}
              originalText={aiField ? (exp[aiField] as string[]).join('\n') : ''}
              onApply={(text) => {
                if (aiField) {
                  const list = text.split('\n').map(s => s.trim()).filter(Boolean);
                  onUpdate(aiField, list);
                }
              }}
              title={`AI Experience ${aiField === 'responsibilities' ? 'Responsibilities' : 'Achievements'} Optimizer`}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function ExperienceSection() {
  const { resumeData, updateResumeData } = useResume();
  const sensors = useSensors(useSensor(PointerSensor), useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }));

  const add = () => {
    const item: Experience = { id: generateId(), company: '', role: '', location: '', employmentType: 'Full-time', startDate: '', endDate: '', current: false, responsibilities: [], achievements: [] };
    updateResumeData(prev => ({ ...prev, experience: [...prev.experience, item] }));
  };

  const update = (id: string, field: keyof Experience, value: unknown) => {
    updateResumeData(prev => ({ ...prev, experience: prev.experience.map(e => e.id === id ? { ...e, [field]: value } : e) }));
  };

  const remove = (id: string) => updateResumeData(prev => ({ ...prev, experience: prev.experience.filter(e => e.id !== id) }));
  const duplicate = (exp: Experience) => updateResumeData(prev => ({ ...prev, experience: [...prev.experience, { ...exp, id: generateId() }] }));

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      updateResumeData(prev => {
        const items = [...prev.experience];
        const oi = items.findIndex(e => e.id === active.id);
        const ni = items.findIndex(e => e.id === over.id);
        const [rem] = items.splice(oi, 1);
        items.splice(ni, 0, rem);
        return { ...prev, experience: items };
      });
    }
  };

  return (
    <div className="space-y-3">
      {resumeData.experience.length === 0 && (
        <div className="border-2 border-dashed border-[#E5E7EB] dark:border-[#334155] rounded-xl p-6 text-center">
          <p className="text-[14px] text-[#9CA3AF]">No experience added yet</p>
          <p className="text-[12px] text-[#C4C9D4] mt-1">Add your work history</p>
        </div>
      )}
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={resumeData.experience.map(e => e.id)} strategy={verticalListSortingStrategy}>
          <div className="space-y-2">
            {resumeData.experience.map(exp => (
              <ExperienceCard key={exp.id} exp={exp} onUpdate={(f, v) => update(exp.id, f, v)} onDelete={() => remove(exp.id)} onDuplicate={() => duplicate(exp)} />
            ))}
          </div>
        </SortableContext>
      </DndContext>
      <Button variant="outline" size="sm" icon={<Plus size={14} />} onClick={add} className="w-full">Add Experience</Button>
    </div>
  );
}
