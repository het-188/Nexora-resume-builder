import React, { useState } from 'react';
import { useResume } from '@/context/ResumeContext';
import { Check, Sparkles, RotateCcw, ChevronDown, ChevronUp } from 'lucide-react';

// ─── Palettes ───────────────────────────────────────────────────────────────

const ACCENT_COLORS = [
  '#10B981', '#0D9488', '#3B82F6', '#6366F1',
  '#8B5CF6', '#EC4899', '#F59E0B', '#F43F5E',
  '#06B6D4', '#475569', '#111827', '#B8860B',
];

const DARK_TEXT = [
  '#0F172A', '#111827', '#1E293B', '#1C1917',
  '#14532D', '#1E3A5F', '#312E81', '#44403C',
];

const MID_TEXT = [
  '#374151', '#4B5563', '#334155', '#3F3F46',
  '#475569', '#292524', '#1F2937', '#44403C',
];

const LIGHT_TEXT = [
  '#64748B', '#6B7280', '#71717A', '#78716C',
  '#9CA3AF', '#94A3B8', '#A1A1AA', '#A8A29E',
];

const FONTS = [
  { name: 'Inter',       value: "'Inter', sans-serif" },
  { name: 'Outfit',      value: "'Outfit', sans-serif" },
  { name: 'DM Sans',     value: "'DM Sans', sans-serif" },
  { name: 'Roboto',      value: "'Roboto', sans-serif" },
  { name: 'Manrope',     value: "'Manrope', sans-serif" },
  { name: 'Georgia',     value: 'Georgia, serif' },
  { name: 'Playfair',    value: "'Playfair Display', serif" },
  { name: 'Merriweather',value: "'Merriweather', serif" },
  { name: 'JetBrains Mono', value: "'JetBrains Mono', monospace" },
];

// ─── Sub-components ──────────────────────────────────────────────────────────

function Label({ children }: { children: React.ReactNode }) {
  return <h3 className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-widest mb-2">{children}</h3>;
}

function Swatches({ palette, selected, onSelect }: { palette: string[]; selected: string; onSelect: (v: string) => void }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {palette.map(c => (
        <button key={c} onClick={() => onSelect(c)} title={c}
          className="w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all hover:scale-110 active:scale-95 cursor-pointer"
          style={{ backgroundColor: c, borderColor: selected === c ? '#fff' : 'transparent', boxShadow: selected === c ? `0 0 0 2px ${c}` : '0 1px 2px rgba(0,0,0,0.3)' }}>
          {selected === c && <Check size={10} className="text-white drop-shadow" strokeWidth={3} />}
        </button>
      ))}
    </div>
  );
}

function CustomPicker({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-[#1E293B] border border-[#334155] mt-1.5">
      <div className="flex items-center gap-2">
        <div className="w-4 h-4 rounded border border-[#334155]" style={{ backgroundColor: value }} />
        <span className="text-[10px] text-[#64748B]">{label}</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-[9px] text-[#475569] font-mono">{value.toUpperCase()}</span>
        <div className="relative w-6 h-6 rounded overflow-hidden border border-[#334155] cursor-pointer">
          <input type="color" value={value} onChange={e => onChange(e.target.value)}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
          <div className="w-full h-full" style={{ backgroundColor: value }} />
        </div>
      </div>
    </div>
  );
}

function Accordion({ title, children, defaultOpen = false }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border border-[#1E293B] rounded-xl overflow-hidden">
      <button onClick={() => setOpen(o => !o)}
        className="w-full flex items-center justify-between px-4 py-3 bg-[#0F172A] hover:bg-[#1E293B] transition-colors cursor-pointer">
        <span className="text-[11px] font-semibold text-[#94A3B8] uppercase tracking-wider">{title}</span>
        {open ? <ChevronUp size={13} className="text-[#475569]" /> : <ChevronDown size={13} className="text-[#475569]" />}
      </button>
      {open && <div className="p-4 space-y-3 bg-[#0B1120]">{children}</div>}
    </div>
  );
}

// ─── Main ────────────────────────────────────────────────────────────────────

export function ThemeCustomizer() {
  const { themeConfig, updateTheme, resetTheme } = useResume();

  const optimizeLayout = () => {
    const el = document.getElementById('resume-preview-content');
    if (!el) return;
    
    const targetHeight = 1123;
    const lowerBound = 960;
    
    const combos = [
      { fontSize: 'compact' as const, spacing: 'tight' as const },
      { fontSize: 'compact' as const, spacing: 'normal' as const },
      { fontSize: 'compact' as const, spacing: 'relaxed' as const },
      { fontSize: 'comfortable' as const, spacing: 'tight' as const },
      { fontSize: 'comfortable' as const, spacing: 'normal' as const },
      { fontSize: 'comfortable' as const, spacing: 'relaxed' as const },
      { fontSize: 'spacious' as const, spacing: 'tight' as const },
      { fontSize: 'spacious' as const, spacing: 'normal' as const },
      { fontSize: 'spacious' as const, spacing: 'relaxed' as const },
    ];
    
    let idx = combos.findIndex(c => c.fontSize === themeConfig.fontSize && c.spacing === themeConfig.spacing);
    if (idx === -1) idx = 4;
    
    const check = (i: number, dir: 'shrink' | 'grow') => {
      const h = el.offsetHeight || el.scrollHeight;
      if (dir === 'shrink') {
        if (h <= targetHeight || i <= 0) return;
        const ni = i - 1;
        updateTheme(combos[ni]);
        setTimeout(() => check(ni, 'shrink'), 80);
      } else {
        if (h >= targetHeight - 60 || i >= combos.length - 1) return;
        const ni = i + 1;
        updateTheme(combos[ni]);
        setTimeout(() => {
          const nh = el.offsetHeight || el.scrollHeight;
          if (nh > targetHeight) updateTheme(combos[i]);
          else check(ni, 'grow');
        }, 80);
      }
    };
    
    const h = el.offsetHeight || el.scrollHeight;
    if (h > targetHeight) check(idx, 'shrink');
    else if (h < lowerBound) check(idx, 'grow');
  };

  return (
    <div className="space-y-3">
      {/* Header */}
      <div className="flex items-center justify-between mb-1">
        <p className="text-xs text-[#64748B]">Customize your resume appearance</p>
        <button onClick={resetTheme}
          className="flex items-center gap-1 text-[10px] text-[#94A3B8] hover:text-white border border-[#334155] hover:border-[#64748B] px-2 py-1 rounded-lg transition-all cursor-pointer">
          <RotateCcw size={10} /> Reset all
        </button>
      </div>

      {/* Accent Color */}
      <Accordion title="Accent Color" defaultOpen>
        <Label>Preset</Label>
        <Swatches palette={ACCENT_COLORS} selected={themeConfig.accentColor} onSelect={v => updateTheme({ accentColor: v })} />
        <CustomPicker label="Custom accent" value={themeConfig.accentColor} onChange={v => updateTheme({ accentColor: v })} />
      </Accordion>

      {/* Text Colors | per element */}
      <Accordion title="Text Colors" defaultOpen>
        {/* Candidate Name */}
        <div>
          <Label>Candidate Name</Label>
          <p className="text-[9px] text-[#475569] mb-1.5">Controls the large name at the top of the resume</p>
          <Swatches palette={DARK_TEXT} selected={themeConfig.nameColor || themeConfig.headingColor || '#0F172A'} onSelect={v => updateTheme({ nameColor: v })} />
          <CustomPicker label="Name color" value={themeConfig.nameColor || themeConfig.headingColor || '#0F172A'} onChange={v => updateTheme({ nameColor: v })} />
        </div>
        <div className="border-t border-[#1E293B] pt-3">
          <Label>Section Headings</Label>
          <p className="text-[9px] text-[#475569] mb-1.5">Controls labels like EXPERIENCE, EDUCATION, SKILLS…</p>
          <Swatches palette={DARK_TEXT} selected={themeConfig.sectionColor || themeConfig.headingColor || '#0F172A'} onSelect={v => updateTheme({ sectionColor: v })} />
          <CustomPicker label="Section heading color" value={themeConfig.sectionColor || themeConfig.headingColor || '#0F172A'} onChange={v => updateTheme({ sectionColor: v })} />
        </div>
        <div className="border-t border-[#1E293B] pt-3">
          <Label>Body Text</Label>
          <p className="text-[9px] text-[#475569] mb-1.5">Bullet points, descriptions, paragraph text</p>
          <Swatches palette={MID_TEXT} selected={themeConfig.fontColor || '#374151'} onSelect={v => updateTheme({ fontColor: v })} />
          <div className="mt-1.5">
            <Label>Muted presets</Label>
            <Swatches palette={LIGHT_TEXT} selected={themeConfig.fontColor || '#374151'} onSelect={v => updateTheme({ fontColor: v })} />
          </div>
          <CustomPicker label="Body text color" value={themeConfig.fontColor || '#374151'} onChange={v => updateTheme({ fontColor: v })} />
        </div>
      </Accordion>

      {/* Typography */}
      <Accordion title="Font Family">
        <div className="grid grid-cols-2 gap-1.5">
          {FONTS.map(f => (
            <button key={f.name} onClick={() => updateTheme({ fontFamily: f.value })}
              className={`px-3 py-2 rounded-xl text-xs font-medium text-left border transition-all cursor-pointer truncate ${themeConfig.fontFamily === f.value ? 'border-[#6366F1] bg-[#6366F1]/10 text-[#818CF8]' : 'border-[#334155] text-[#94A3B8] hover:bg-[#1E293B] hover:text-white'}`}
              style={{ fontFamily: f.value }}>
              {f.name}
            </button>
          ))}
        </div>
      </Accordion>

      {/* Font Size + Spacing */}
      <Accordion title="Size & Spacing">
        <Label>Font Size</Label>
        <div className="flex bg-[#1E293B] p-1 rounded-xl mb-4">
          {(['compact', 'comfortable', 'spacious'] as const).map(sz => (
            <button key={sz} onClick={() => updateTheme({ fontSize: sz })}
              className={`flex-1 py-2 rounded-lg text-xs font-semibold capitalize transition-all cursor-pointer ${themeConfig.fontSize === sz ? 'bg-[#6366F1] text-white shadow-sm' : 'text-[#94A3B8] hover:text-white'}`}>
              {sz}
            </button>
          ))}
        </div>
        <Label>Spacing</Label>
        <div className="flex bg-[#1E293B] p-1 rounded-xl">
          {(['tight', 'normal', 'relaxed'] as const).map(sp => (
            <button key={sp} onClick={() => updateTheme({ spacing: sp })}
              className={`flex-1 py-2 rounded-lg text-xs font-semibold capitalize transition-all cursor-pointer ${themeConfig.spacing === sp ? 'bg-[#6366F1] text-white shadow-sm' : 'text-[#94A3B8] hover:text-white'}`}>
              {sp}
            </button>
          ))}
        </div>
        
        <div className="border-t border-[#1E293B] mt-4 pt-3">
          <div className="flex items-center justify-between mb-1.5">
            <Label>Content Scale</Label>
            <span className="text-[10px] font-mono text-[#94A3B8]">{Math.round((themeConfig.contentScale || 1.0) * 100)}%</span>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="range"
              min="0.8"
              max="1.4"
              step="0.05"
              value={themeConfig.contentScale || 1.0}
              onChange={e => updateTheme({ contentScale: parseFloat(e.target.value) })}
              className="flex-1 h-1 bg-[#1E293B] rounded-lg appearance-none cursor-pointer accent-[#6366F1]"
            />
            <button 
              onClick={() => updateTheme({ contentScale: 1.0 })}
              className="text-[9px] text-[#818CF8] hover:text-[#6366F1] font-semibold transition-colors cursor-pointer px-1"
            >
              Reset
            </button>
          </div>
          <p className="text-[9px] text-[#475569] mt-1.5">Scales text size, margins, and padding inside the A4 template itself.</p>
        </div>
      </Accordion>

      {/* Stretch Accordion */}
      <Accordion title="Page Content Stretch">
        <Label>Stretch to Fit</Label>
        <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#1E293B] border border-[#334155]">
          <span className="text-[11px] text-[#94A3B8]">Distribute space between sections</span>
          <label className="relative inline-flex items-center cursor-pointer">
            <input 
              type="checkbox" 
              checked={!!themeConfig.stretchToFit} 
              onChange={e => updateTheme({ stretchToFit: e.target.checked })}
              className="sr-only peer" 
            />
            <div className="w-8 h-4 bg-[#334155] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-[#CBD5E1] after:border-gray-300 after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-[#6366F1]"></div>
          </label>
        </div>
        <p className="text-[9px] text-[#475569] mt-1.5">When checked, extra space is added between sections to stretch the resume to the bottom of the page.</p>
      </Accordion>

      {/* Auto-Fit Buttons */}
      <div className="pt-2 space-y-2">
        <button onClick={optimizeLayout}
          className="w-full flex items-center justify-center gap-2 py-2 px-4 rounded-xl bg-[#6366F1] hover:bg-[#4F46E5] text-white font-semibold text-xs transition-all shadow-md active:scale-95 cursor-pointer">
          <Sparkles size={13} className="text-indigo-200" />
          Auto-Fit to A4 Page
        </button>
        <p className="text-[9px] text-[#475569] mt-1 text-center">Automatically adjusts padding/font sizes so content fits exactly on one A4 page.</p>
      </div>
    </div>
  );
}
