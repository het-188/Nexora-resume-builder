import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, Search } from 'lucide-react';
import { TEMPLATES, type TemplateId } from '@/types/template';
import { useResume } from '@/context/ResumeContext';

interface Props { open: boolean; onClose: () => void; }

const CATEGORIES = ['All', 'Premium', 'Normal'] as const;

// Mini layout thumbnail for each template
function TemplateThumbnail({ id, accent }: { id: string; accent: string }) {
  const dark = ['nexus', 'obsidian'].includes(id);
  const bg = dark ? '#0D1117' : '#fff';
  const sidebar = ['metro', 'catalyst', 'obsidian', 'forge', 'creative-bold'].includes(id);
  const rightSidebar = ['catalyst'].includes(id);
  const centered = ['executive', 'lumina'].includes(id);
  const twoCol = ['spectrum'].includes(id);
  const darkHeader = ['prestige', 'vertex', 'spectrum', 'forge', 'prism'].includes(id);

  return (
    <div style={{ width: '100%', height: '100%', backgroundColor: bg, borderRadius: '4px', overflow: 'hidden', position: 'relative', fontFamily: 'sans-serif' }}>
      {/* Dark header */}
      {darkHeader && (
        <div style={{ backgroundColor: dark ? '#161B22' : '#0F172A', height: '30%', padding: '5px 6px', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
          <div style={{ height: 3, width: '55%', backgroundColor: '#fff', borderRadius: 1, marginBottom: 2, opacity: 0.9 }} />
          <div style={{ height: 1.5, width: '35%', backgroundColor: accent, borderRadius: 1 }} />
        </div>
      )}
      {/* Layout body */}
      <div style={{ display: 'flex', height: darkHeader ? '70%' : '100%' }}>
        {/* Left sidebar */}
        {sidebar && !rightSidebar && (
          <div style={{ width: '32%', backgroundColor: dark ? '#161B22' : accent + '15', borderRight: `1px solid ${accent}30`, padding: '5px 4px', flexShrink: 0 }}>
            {!darkHeader && <>
              <div style={{ height: 3, width: '80%', backgroundColor: dark ? '#fff' : '#111', borderRadius: 1, marginBottom: 2 }} />
              <div style={{ height: 2, width: '60%', backgroundColor: accent, borderRadius: 1, marginBottom: 6 }} />
            </>}
            {[70, 55, 65, 50].map((w, i) => <div key={i} style={{ height: 1.5, width: `${w}%`, backgroundColor: dark ? '#8B949E' : '#64748B', borderRadius: 1, marginBottom: 3, opacity: 0.5 }} />)}
            <div style={{ height: 1, width: '90%', backgroundColor: accent, borderRadius: 1, margin: '4px 0 3px', opacity: 0.4 }} />
            {[80, 60, 70].map((w, i) => <div key={i} style={{ height: 1.5, width: `${w}%`, backgroundColor: dark ? '#8B949E' : '#64748B', borderRadius: 1, marginBottom: 3, opacity: 0.4 }} />)}
          </div>
        )}
        {/* Main content */}
        <div style={{ flex: 1, padding: centered ? '6px' : '5px 6px' }}>
          {!darkHeader && !sidebar && (
            <div style={{ textAlign: centered ? 'center' : 'left', marginBottom: 5 }}>
              <div style={{ height: 3.5, width: centered ? '50%' : '60%', backgroundColor: dark ? '#E6EDF3' : '#111', borderRadius: 1, marginBottom: 2, ...(centered ? { marginLeft: 'auto', marginRight: 'auto' } : {}) }} />
              <div style={{ height: 2, width: centered ? '35%' : '40%', backgroundColor: accent, borderRadius: 1, ...(centered ? { marginLeft: 'auto', marginRight: 'auto' } : {}) }} />
            </div>
          )}
          {/* Section blocks */}
          {[0, 1, 2].map(sec => (
            <div key={sec} style={{ marginBottom: 5 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 3, marginBottom: 2 }}>
                <div style={{ height: 1.5, width: 12, backgroundColor: accent, borderRadius: 1 }} />
                <div style={{ height: 1.5, width: 28, backgroundColor: dark ? '#8B949E' : '#94A3B8', borderRadius: 1, opacity: 0.6 }} />
              </div>
              {[90, 75, 82].map((w, i) => <div key={i} style={{ height: 1.5, width: `${w}%`, backgroundColor: dark ? '#30363D' : '#E2E8F0', borderRadius: 1, marginBottom: 2 }} />)}
            </div>
          ))}
        </div>
        {/* Right sidebar */}
        {rightSidebar && (
          <div style={{ width: '30%', backgroundColor: '#F8FAFC', borderLeft: '1px solid #E2E8F0', padding: '5px 4px', flexShrink: 0 }}>
            {[70, 55, 80, 60, 65].map((w, i) => <div key={i} style={{ height: 1.5, width: `${w}%`, backgroundColor: '#94A3B8', borderRadius: 1, marginBottom: 3, opacity: 0.5 }} />)}
          </div>
        )}
        {/* Two col body */}
        {twoCol && (
          <div style={{ width: '48%', padding: '5px 4px', borderLeft: '1px solid #E2E8F0' }}>
            {[85, 70, 75, 60].map((w, i) => <div key={i} style={{ height: 1.5, width: `${w}%`, backgroundColor: '#E2E8F0', borderRadius: 1, marginBottom: 3 }} />)}
          </div>
        )}
      </div>
      {/* Accent strip */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: 3, height: '100%', backgroundColor: ['metro', 'aurora'].includes(id) ? accent : 'transparent', borderRadius: '4px 0 0 4px' }} />
    </div>
  );
}

const ORIGINAL = TEMPLATES.filter(t => t.category === 'normal');
const PREMIUM = TEMPLATES.filter(t => t.category === 'premium');

export function TemplateSelector({ open, onClose }: Props) {
  const { activeTemplate, selectTemplate } = useResume();
  const [filter, setFilter] = useState<string>('All');
  const [search, setSearch] = useState('');
  const [hovered, setHovered] = useState<TemplateId | null>(null);

  const filtered = TEMPLATES.filter(t => {
    const catMatch = filter === 'All' || t.category === filter.toLowerCase();
    const searchMatch = !search || t.name.toLowerCase().includes(search.toLowerCase()) || t.description.toLowerCase().includes(search.toLowerCase());
    return catMatch && searchMatch;
  });

  const handle = (id: TemplateId) => { selectTemplate(id); onClose(); };

  const catCounts: Record<string, number> = { All: TEMPLATES.length };
  TEMPLATES.forEach(t => { catCounts[t.category] = (catCounts[t.category] || 0) + 1; });

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          />
          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="fixed top-0 right-0 h-full w-full max-w-[680px] bg-white dark:bg-[#0F172A] z-50 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#E5E7EB] dark:border-[#1E293B] shrink-0">
              <div>
                <h2 className="text-lg font-bold text-[#111827] dark:text-white">Choose Template</h2>
                <p className="text-xs text-[#6B7280] mt-0.5">{TEMPLATES.length} premium designs · Switching resets colors to template defaults</p>
              </div>
              <button onClick={onClose} className="w-8 h-8 rounded-full flex items-center justify-center bg-[#F3F4F6] dark:bg-[#1E293B] hover:bg-[#E5E7EB] dark:hover:bg-[#334155] transition-colors cursor-pointer">
                <X size={15} className="text-[#374151] dark:text-[#94A3B8]" />
              </button>
            </div>

            {/* Search + Filters */}
            <div className="px-6 pt-4 pb-3 space-y-3 shrink-0">
              <div className="relative">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]" />
                <input
                  type="text" value={search} onChange={e => setSearch(e.target.value)}
                  placeholder="Search templates…"
                  className="w-full pl-9 pr-3 py-2.5 text-sm rounded-xl border border-[#E5E7EB] dark:border-[#334155] bg-[#F9FAFB] dark:bg-[#1E293B] text-[#111827] dark:text-white placeholder:text-[#9CA3AF] outline-none focus:ring-2 focus:ring-indigo-400/50 transition"
                />
              </div>
              <div className="flex gap-2 flex-wrap">
                {CATEGORIES.map(f => (
                  <button key={f} onClick={() => setFilter(f)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${filter === f ? 'bg-[#6366F1] text-white shadow-sm' : 'bg-[#F3F4F6] dark:bg-[#1E293B] text-[#64748B] dark:text-[#94A3B8] hover:bg-[#E5E7EB] dark:hover:bg-[#334155]'}`}>
                    {f}
                    <span className={`text-[9px] px-1 py-0.5 rounded-full ${filter === f ? 'bg-white/25 text-white' : 'bg-[#E5E7EB] dark:bg-[#334155] text-[#6B7280] dark:text-[#64748B]'}`}>
                      {f === 'All' ? TEMPLATES.length : catCounts[f.toLowerCase()] || 0}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Grid */}
            <div className="flex-1 overflow-y-auto px-6 pb-6">
              {/* Collection separator logic */}
              {(() => {
                const showOrig = ORIGINAL.some(t => filtered.includes(t));
                const showPrem = PREMIUM.some(t => filtered.includes(t));
                return (
                  <div className="space-y-5">
                    {showOrig && (
                      <div>
                        {filter === 'All' && !search && (
                          <div className="flex items-center gap-3 mb-3">
                            <span className="text-[10px] font-bold tracking-widest text-[#94A3B8] uppercase">Normal Collection</span>
                            <div className="flex-1 h-px bg-[#E5E7EB] dark:bg-[#1E293B]" />
                          </div>
                        )}
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                          {filtered.filter(t => ORIGINAL.includes(t)).map(template => (
                            <TemplateCard key={template.id} template={template} active={activeTemplate === template.id} hovered={hovered === template.id} onHover={setHovered} onSelect={handle} />
                          ))}
                        </div>
                      </div>
                    )}
                    {showPrem && (
                      <div>
                        {filter === 'All' && !search && (
                          <div className="flex items-center gap-3 mb-3">
                            <span className="text-[10px] font-bold tracking-widest text-[#6366F1] uppercase">✦ Premium Collection</span>
                            <div className="flex-1 h-px bg-[#6366F1]/20" />
                          </div>
                        )}
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                          {filtered.filter(t => PREMIUM.includes(t)).map(template => (
                            <TemplateCard key={template.id} template={template} active={activeTemplate === template.id} hovered={hovered === template.id} onHover={setHovered} onSelect={handle} />
                          ))}
                        </div>
                      </div>
                    )}
                    {filtered.length === 0 && (
                      <div className="text-center py-16 text-[#9CA3AF] text-sm">No templates found</div>
                    )}
                  </div>
                );
              })()}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

interface CardProps {
  template: typeof TEMPLATES[0];
  active: boolean;
  hovered: boolean;
  onHover: (id: TemplateId | null) => void;
  onSelect: (id: TemplateId) => void;
}

function TemplateCard({ template, active, hovered, onHover, onSelect }: CardProps) {
  return (
    <motion.button
      whileHover={{ y: -3, scale: 1.01 }}
      whileTap={{ scale: 0.97 }}
      onClick={() => onSelect(template.id as TemplateId)}
      onMouseEnter={() => onHover(template.id as TemplateId)}
      onMouseLeave={() => onHover(null)}
      className={`relative rounded-xl border-2 text-left cursor-pointer transition-all duration-150 overflow-hidden group ${
        active
          ? 'border-[#6366F1] shadow-[0_0_0_3px_rgba(99,102,241,0.15)]'
          : 'border-[#E5E7EB] dark:border-[#1E293B] hover:border-[#6366F1]/50 hover:shadow-md'
      }`}
    >
      {/* Thumbnail */}
      <div className="w-full h-[90px] relative">
        <TemplateThumbnail id={template.id} accent={template.accentColor} />
        {/* Active overlay */}
        {active && (
          <div className="absolute inset-0 bg-[#6366F1]/8 flex items-center justify-center">
            <div className="w-6 h-6 rounded-full bg-[#6366F1] flex items-center justify-center shadow-lg">
              <Check size={12} className="text-white" strokeWidth={3} />
            </div>
          </div>
        )}
        {/* Hover overlay with "Apply" */}
        {!active && hovered && (
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
            <span className="text-white text-[10px] font-bold bg-[#6366F1] px-2.5 py-1 rounded-full shadow-lg">Apply</span>
          </div>
        )}
      </div>
      {/* Info */}
      <div className="p-2.5 bg-white dark:bg-[#0F172A]">
        <div className="flex items-start justify-between gap-1">
          <p className="text-[11px] font-bold text-[#111827] dark:text-[#F1F5F9] leading-tight">{template.name}</p>
          {active && <span className="text-[9px] text-[#6366F1] font-bold shrink-0">ACTIVE</span>}
        </div>
        <p className="text-[9px] text-[#6B7280] dark:text-[#64748B] mt-0.5 leading-tight line-clamp-2">{template.description}</p>
        <div className="flex items-center gap-1.5 mt-1.5">
          <span className="text-[8px] px-1.5 py-0.5 rounded-full font-semibold capitalize"
            style={{ backgroundColor: template.accentColor + '18', color: template.accentColor }}>
            {template.category}
          </span>
          <div className="w-3 h-3 rounded-full border-2 border-white shadow-sm" style={{ backgroundColor: template.accentColor }} />
        </div>
      </div>
    </motion.button>
  );
}
