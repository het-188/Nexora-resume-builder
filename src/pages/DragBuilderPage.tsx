import React, { useState } from 'react';
import { DndContext, closestCenter, type DragEndEvent } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy, useSortable, arrayMove } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { motion } from 'framer-motion';
import { ArrowLeft, GripVertical, FileText, User, Briefcase, GraduationCap, Zap, FolderOpen, Award, Globe, Trophy, Users, Layers, Eye, EyeOff, Home, FileEdit } from 'lucide-react';
import { useResume } from '@/context/ResumeContext';
import { ResumePreview } from '@/components/preview/ResumePreview';

interface BlockConfig {
  id: string;
  label: string;
  icon: React.ReactNode;
  visible: boolean;
}

const defaultBlocks: BlockConfig[] = [
  { id: 'summary', label: 'Summary', icon: <FileText size={16} />, visible: true },
  { id: 'experience', label: 'Experience', icon: <Briefcase size={16} />, visible: true },
  { id: 'education', label: 'Education', icon: <GraduationCap size={16} />, visible: true },
  { id: 'skills', label: 'Skills', icon: <Zap size={16} />, visible: true },
  { id: 'projects', label: 'Projects', icon: <FolderOpen size={16} />, visible: true },
  { id: 'certifications', label: 'Certifications', icon: <Award size={16} />, visible: true },
  { id: 'languages', label: 'Languages', icon: <Globe size={16} />, visible: true },
  { id: 'achievements', label: 'Achievements', icon: <Trophy size={16} />, visible: true },
  { id: 'references', label: 'References', icon: <Users size={16} />, visible: true },
  { id: 'customSections', label: 'Custom Sections', icon: <Layers size={16} />, visible: true },
];

function SortableBlock({ block, onToggle }: { block: BlockConfig; onToggle: () => void }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: block.id });
  const style = { transform: CSS.Transform.toString(transform), transition, zIndex: isDragging ? 50 : undefined, opacity: isDragging ? 0.7 : 1 };

  return (
    <div ref={setNodeRef} style={style} className={`flex items-center gap-3 p-3 rounded-xl transition-all ${isDragging ? 'glass shadow-lg' : 'glass-card'} ${!block.visible ? 'opacity-40' : ''}`}>
      <button {...attributes} {...listeners} className="cursor-grab active:cursor-grabbing text-[#475569] hover:text-white"><GripVertical size={16} /></button>
      <div className="w-8 h-8 rounded-lg bg-[#1E293B] flex items-center justify-center text-[#94A3B8]">{block.icon}</div>
      <span className="text-sm font-medium text-white flex-1">{block.label}</span>
      <button onClick={onToggle} className="text-[#475569] hover:text-white transition-colors">
        {block.visible ? <Eye size={16} /> : <EyeOff size={16} />}
      </button>
    </div>
  );
}

export function DragBuilderPage() {
  const { navigateTo, updateResumeData, resumeData } = useResume();
  const [showMobilePreview, setShowMobilePreview] = useState(false);
  const [blocks, setBlocks] = useState<BlockConfig[]>(() => {
    const order = resumeData.sectionOrder || [];
    if (order.length === 0) return defaultBlocks;

    const sorted = [...defaultBlocks].sort((a, b) => {
      const idxA = order.indexOf(a.id);
      const idxB = order.indexOf(b.id);
      if (idxA === -1 && idxB === -1) return 0;
      if (idxA === -1) return 1;
      if (idxB === -1) return -1;
      return idxA - idxB;
    }).map(b => ({
      ...b,
      visible: order.includes(b.id)
    }));
    return sorted;
  });

  const syncOrder = (newBlocks: BlockConfig[]) => {
    updateResumeData(data => ({
      ...data,
      sectionOrder: newBlocks.filter(b => b.visible).map(b => b.id),
    }));
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      setBlocks(prev => {
        const oldIndex = prev.findIndex(b => b.id === active.id);
        const newIndex = prev.findIndex(b => b.id === over.id);
        const newOrder = arrayMove(prev, oldIndex, newIndex);
        syncOrder(newOrder);
        return newOrder;
      });
    }
  };

  const toggleBlock = (id: string) => {
    setBlocks(prev => {
      const updated = prev.map(b => b.id === id ? { ...b, visible: !b.visible } : b);
      syncOrder(updated);
      return updated;
    });
  };

  return (
    <div className="min-h-screen bg-[#0B1120] flex flex-col">
      {/* Header */}
      <header className="glass border-b border-[#1E293B] px-6 py-3 flex items-center justify-between z-20">
        <div className="flex items-center gap-4">
          <button onClick={() => navigateTo('landing')} className="flex items-center gap-2 text-[#94A3B8] hover:text-white transition-colors">
            <Home size={16} /><span className="text-sm">Home</span>
          </button>
          <div className="w-px h-5 bg-[#334155]" />
          <div className="flex items-center gap-2">
            <FileText size={16} className="text-[#6366F1]" />
            <span className="text-sm font-bold text-white font-['Outfit']">Canvas Builder</span>
          </div>
        </div>
        <button onClick={() => navigateTo('builder')} className="text-sm text-[#94A3B8] hover:text-white transition-colors flex items-center gap-1">
          <ArrowLeft size={14} /> Classic Editor
        </button>
      </header>

      {/* Main layout */}
      <div className="flex flex-1 flex-col md:flex-row overflow-hidden">
        {/* Left: Block palette */}
        <div className={`${showMobilePreview ? 'hidden' : 'block'} w-full md:w-[280px] shrink-0 border-b md:border-b-0 md:border-r border-[#1E293B] p-4 overflow-y-auto`}>
          <p className="text-xs font-semibold text-[#94A3B8] uppercase tracking-wider mb-3">Section Order</p>
          <p className="text-[11px] text-[#475569] mb-4">Drag to reorder. Toggle visibility with the eye icon.</p>

          <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
            <SortableContext items={blocks.map(b => b.id)} strategy={verticalListSortingStrategy}>
              <div className="space-y-2">
                {blocks.map(block => (
                  <SortableBlock key={block.id} block={block} onToggle={() => toggleBlock(block.id)} />
                ))}
              </div>
            </SortableContext>
          </DndContext>
        </div>

        {/* Right: Preview */}
        <div className={`${showMobilePreview ? 'flex' : 'hidden'} md:flex flex-1 bg-[#0F172A] h-full flex-col min-h-0 overflow-hidden`}>
          <ResumePreview />
        </div>
      </div>

      {/* Mobile preview warning/info */}
      <div className="md:hidden border-t border-[#1E293B] bg-[#0B1120] px-4 py-3 pb-20 shrink-0">
        <p className="text-[12px] text-center text-[#9CA3AF]">Desktop view recommended for real-time live preview</p>
      </div>

      {/* Mobile Toggle Button */}
      <div className="md:hidden fixed bottom-4 right-4 z-40">
        <button
          onClick={() => setShowMobilePreview(!showMobilePreview)}
          className="flex items-center gap-2 px-4 py-3 rounded-full bg-[#6366F1] hover:bg-[#4F46E5] text-white shadow-lg font-bold text-sm transition-all cursor-pointer"
        >
          {showMobilePreview ? (
            <>
              <FileEdit size={16} />
              <span>Back to Canvas</span>
            </>
          ) : (
            <>
              <Eye size={16} />
              <span>View Preview</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
