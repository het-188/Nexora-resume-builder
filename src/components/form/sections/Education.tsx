import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, GripVertical, Trash2, Copy, ChevronDown } from 'lucide-react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Button } from '@/components/ui/Button';
import { useResume } from '@/context/ResumeContext';
import { MonthYearPicker } from '@/components/ui/MonthYearPicker';
import type { Education } from '@/types/resume';
import { generateId } from '@/utils/helpers';

function EducationCard({ edu, onUpdate, onDelete, onDuplicate }: {
  edu: Education;
  onUpdate: (field: keyof Education, value: string | boolean) => void;
  onDelete: () => void;
  onDuplicate: () => void;
}) {
  const [collapsed, setCollapsed] = useState(false);
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: edu.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div ref={setNodeRef} style={style} className="border border-[#E5E7EB] dark:border-[#334155] rounded-xl bg-white dark:bg-[#1E293B] overflow-hidden">
      <div className="flex items-center gap-2 px-3 py-3">
        <button {...attributes} {...listeners} className="cursor-grab active:cursor-grabbing text-[#D1D5DB] hover:text-[#9CA3AF] touch-none" aria-label="Drag to reorder">
          <GripVertical size={16} />
        </button>
        <div className="flex-1 min-w-0">
          <p className="text-[14px] font-medium text-[#111827] dark:text-[#F1F5F9] truncate">
            {edu.institution || 'New Education'}
          </p>
          <p className="text-[12px] text-[#6B7280] truncate">{edu.degree} {edu.field}</p>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          <button onClick={onDuplicate} className="w-7 h-7 flex items-center justify-center rounded-lg text-[#9CA3AF] hover:text-[#6B7280] hover:bg-[#F3F4F6] dark:hover:bg-[#334155]" aria-label="Duplicate">
            <Copy size={13} />
          </button>
          <button onClick={onDelete} className="w-7 h-7 flex items-center justify-center rounded-lg text-[#9CA3AF] hover:text-[#EF4444] hover:bg-[#FEF2F2]" aria-label="Delete">
            <Trash2 size={13} />
          </button>
          <button onClick={() => setCollapsed(c => !c)} className="w-7 h-7 flex items-center justify-center rounded-lg text-[#9CA3AF] hover:bg-[#F3F4F6] dark:hover:bg-[#334155]" aria-label="Toggle">
            <motion.span animate={{ rotate: collapsed ? -90 : 0 }} transition={{ duration: 0.15 }}>
              <ChevronDown size={13} />
            </motion.span>
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {!collapsed && (
          <motion.div
            initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }}
            transition={{ duration: 0.18 }} style={{ overflow: 'hidden' }}
          >
            <div className="px-3 pb-3 border-t border-[#F3F4F6] dark:border-[#334155] pt-3 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Input label="Institution" placeholder="MIT" value={edu.institution} onChange={e => onUpdate('institution', e.target.value)} />
                <Input label="Degree" placeholder="Bachelor of Science" value={edu.degree} onChange={e => onUpdate('degree', e.target.value)} />
                <Input label="Field of Study" placeholder="Computer Science" value={edu.field} onChange={e => onUpdate('field', e.target.value)} />
                <Input label="Grade / GPA" placeholder="3.9 / 4.0" value={edu.grade} onChange={e => onUpdate('grade', e.target.value)} />
                <Input label="Location" placeholder="Cambridge, MA" value={edu.location} onChange={e => onUpdate('location', e.target.value)} />
                <MonthYearPicker label="Start Date" value={edu.startDate} onChange={v => onUpdate('startDate', v)} />
                <MonthYearPicker label="End Date" value={edu.endDate} onChange={v => onUpdate('endDate', v)} disabled={edu.current} />
              </div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={edu.current} onChange={e => onUpdate('current', e.target.checked)} className="w-4 h-4 rounded border-[#D1D5DB] accent-[#10B981]" />
                <span className="text-[13px] text-[#6B7280]">Currently studying here</span>
              </label>
              <Textarea label="Description" placeholder="Relevant coursework, achievements..." value={edu.description} onChange={e => onUpdate('description', e.target.value)} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function EducationSection() {
  const { resumeData, updateResumeData } = useResume();
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const addEducation = () => {
    const newEdu: Education = { id: generateId(), institution: '', degree: '', field: '', grade: '', location: '', startDate: '', endDate: '', current: false, description: '' };
    updateResumeData(prev => ({ ...prev, education: [...prev.education, newEdu] }));
  };

  const updateEducation = (id: string, field: keyof Education, value: string | boolean) => {
    updateResumeData(prev => ({ ...prev, education: prev.education.map(e => e.id === id ? { ...e, [field]: value } : e) }));
  };

  const deleteEducation = (id: string) => {
    updateResumeData(prev => ({ ...prev, education: prev.education.filter(e => e.id !== id) }));
  };

  const duplicateEducation = (edu: Education) => {
    updateResumeData(prev => ({ ...prev, education: [...prev.education, { ...edu, id: generateId() }] }));
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      updateResumeData(prev => {
        const items = [...prev.education];
        const oldIndex = items.findIndex(e => e.id === active.id);
        const newIndex = items.findIndex(e => e.id === over.id);
        const [removed] = items.splice(oldIndex, 1);
        items.splice(newIndex, 0, removed);
        return { ...prev, education: items };
      });
    }
  };

  return (
    <div className="space-y-3">
      {resumeData.education.length === 0 && (
        <div className="border-2 border-dashed border-[#E5E7EB] dark:border-[#334155] rounded-xl p-6 text-center">
          <p className="text-[14px] text-[#9CA3AF]">No education added yet</p>
          <p className="text-[12px] text-[#C4C9D4] mt-1">Add your academic background</p>
        </div>
      )}
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={resumeData.education.map(e => e.id)} strategy={verticalListSortingStrategy}>
          <div className="space-y-2">
            {resumeData.education.map(edu => (
              <EducationCard
                key={edu.id}
                edu={edu}
                onUpdate={(f, v) => updateEducation(edu.id, f, v)}
                onDelete={() => deleteEducation(edu.id)}
                onDuplicate={() => duplicateEducation(edu)}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>
      <Button variant="outline" size="sm" icon={<Plus size={14} />} onClick={addEducation} className="w-full">
        Add Education
      </Button>
    </div>
  );
}
