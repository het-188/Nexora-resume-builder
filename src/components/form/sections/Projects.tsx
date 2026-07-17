import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, GripVertical, Trash2, Copy, ChevronDown, X, Star, Sparkles } from 'lucide-react';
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
import { Textarea } from '@/components/ui/Textarea';
import { Button } from '@/components/ui/Button';
import { SkillChip } from '@/components/ui/SkillChip';
import { useResume } from '@/context/ResumeContext';
import type { Project } from '@/types/resume';
import { generateId } from '@/utils/helpers';

function ProjectCard({ project, onUpdate, onDelete, onDuplicate }: {
  project: Project;
  onUpdate: (field: keyof Project, value: unknown) => void;
  onDelete: () => void;
  onDuplicate: () => void;
}) {
  const [collapsed, setCollapsed] = useState(false);
  const [techInput, setTechInput] = useState('');
  const [aiOpen, setAiOpen] = useState(false);
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: project.id });
  const style = { transform: CSS.Transform.toString(transform), transition, opacity: isDragging ? 0.5 : 1 };

  const addTech = () => {
    if (!techInput.trim()) return;
    onUpdate('technologies', [...project.technologies, techInput.trim()]);
    setTechInput('');
  };

  const removeTech = (i: number) => {
    onUpdate('technologies', project.technologies.filter((_, idx) => idx !== i));
  };

  return (
    <div ref={setNodeRef} style={style} className="border border-[#E5E7EB] dark:border-[#334155] rounded-xl bg-white dark:bg-[#1E293B] overflow-hidden">
      <div className="flex items-center gap-2 px-3 py-3">
        <button {...attributes} {...listeners} className="cursor-grab active:cursor-grabbing text-[#D1D5DB] hover:text-[#9CA3AF] touch-none"><GripVertical size={16} /></button>
        <div className="flex-1 min-w-0">
          <p className="text-[14px] font-medium text-[#111827] dark:text-[#F1F5F9] truncate flex items-center gap-1.5">
            {project.name || 'New Project'}
            {project.featured && <Star size={12} className="text-[#F59E0B] fill-[#F59E0B]" />}
          </p>
          <p className="text-[12px] text-[#6B7280] truncate">{project.technologies.slice(0, 3).join(', ')}</p>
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
                <Input label="Project Name" placeholder="My Awesome Project" value={project.name} onChange={e => onUpdate('name', e.target.value)} />
                <Input label="Duration" placeholder="Jan 2024 – Mar 2024" value={project.duration} onChange={e => onUpdate('duration', e.target.value)} />
                <Input label="GitHub Link" placeholder="github.com/user/project" value={project.githubLink} onChange={e => onUpdate('githubLink', e.target.value)} />
                <Input label="Live Link" placeholder="myproject.vercel.app" value={project.liveLink} onChange={e => onUpdate('liveLink', e.target.value)} />
              </div>
              <Textarea
                label="Description"
                placeholder="What does this project do? What problem does it solve?"
                value={project.description}
                onChange={e => onUpdate('description', e.target.value)}
                labelRight={
                  <button
                    type="button"
                    onClick={() => setAiOpen(true)}
                    className="flex items-center gap-1 text-[11px] font-semibold text-[#6366F1] hover:text-white bg-[#6366F1]/5 hover:bg-[#6366F1] px-2 py-0.5 rounded-lg border border-[#6366F1]/20 cursor-pointer transition-all duration-150"
                  >
                    <Sparkles size={11} /> AI Enhance
                  </button>
                }
              />

              <AiEnhancerModal
                open={aiOpen}
                onClose={() => setAiOpen(false)}
                originalText={project.description || ''}
                onApply={(text) => onUpdate('description', text)}
                title="AI Project Description Optimizer"
              />
              <div>
                <p className="text-[13px] font-medium text-[#374151] dark:text-[#CBD5E1] mb-2">Technologies</p>
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {project.technologies.map((tech, i) => (
                    <SkillChip key={i} name={tech} onRemove={() => removeTech(i)} />
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    value={techInput}
                    onChange={e => setTechInput(e.target.value)}
                    onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addTech(); } }}
                    placeholder="React, TypeScript, ..."
                    className="flex-1 h-9 px-3 text-[14px] bg-[#F9FAFB] dark:bg-[#273344] border border-[#E5E7EB] dark:border-[#334155] rounded-lg placeholder:text-[#9CA3AF] text-[#111827] dark:text-[#F1F5F9] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/30"
                  />
                  <Button variant="secondary" size="sm" onClick={addTech}>Add</Button>
                </div>
              </div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={project.featured} onChange={e => onUpdate('featured', e.target.checked)} className="w-4 h-4 rounded" />
                <span className="text-[13px] text-[#6B7280]">Featured project</span>
                <Star size={12} className="text-[#F59E0B]" />
              </label>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function ProjectsSection() {
  const { resumeData, updateResumeData } = useResume();
  const sensors = useSensors(useSensor(PointerSensor), useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }));

  const add = () => {
    const item: Project = { id: generateId(), name: '', description: '', technologies: [], githubLink: '', liveLink: '', duration: '', featured: false };
    updateResumeData(prev => ({ ...prev, projects: [...prev.projects, item] }));
  };
  const update = (id: string, field: keyof Project, value: unknown) => updateResumeData(prev => ({ ...prev, projects: prev.projects.map(p => p.id === id ? { ...p, [field]: value } : p) }));
  const remove = (id: string) => updateResumeData(prev => ({ ...prev, projects: prev.projects.filter(p => p.id !== id) }));
  const duplicate = (p: Project) => updateResumeData(prev => ({ ...prev, projects: [...prev.projects, { ...p, id: generateId() }] }));

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      updateResumeData(prev => {
        const items = [...prev.projects];
        const oi = items.findIndex(e => e.id === active.id);
        const ni = items.findIndex(e => e.id === over.id);
        const [rem] = items.splice(oi, 1);
        items.splice(ni, 0, rem);
        return { ...prev, projects: items };
      });
    }
  };

  return (
    <div className="space-y-3">
      {resumeData.projects.length === 0 && (
        <div className="border-2 border-dashed border-[#E5E7EB] dark:border-[#334155] rounded-xl p-6 text-center">
          <p className="text-[14px] text-[#9CA3AF]">No projects added yet</p>
          <p className="text-[12px] text-[#C4C9D4] mt-1">Showcase your best work</p>
        </div>
      )}
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={resumeData.projects.map(p => p.id)} strategy={verticalListSortingStrategy}>
          <div className="space-y-2">
            {resumeData.projects.map(project => (
              <ProjectCard key={project.id} project={project} onUpdate={(f, v) => update(project.id, f, v)} onDelete={() => remove(project.id)} onDuplicate={() => duplicate(project)} />
            ))}
          </div>
        </SortableContext>
      </DndContext>
      <Button variant="outline" size="sm" icon={<Plus size={14} />} onClick={add} className="w-full">Add Project</Button>
    </div>
  );
}
