import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { TEMPLATES, type TemplateId } from '@/types/template';
import { useResume } from '@/context/ResumeContext';

interface StepProps { onNext: () => void; onBack: () => void; }

export function TemplateStep({ onNext, onBack }: StepProps) {
  const { activeTemplate, setActiveTemplate, navigateTo } = useResume();

  return (
    <div className="max-w-3xl mx-auto pb-24">
      <h2 className="text-3xl font-bold font-['Outfit'] text-white mb-2 text-center">Choose Your Template</h2>
      <p className="text-[#64748B] mb-10 text-center">Select a template that fits your style. You can change it later.</p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {TEMPLATES.map((t, i) => {
          const isActive = activeTemplate === t.id;
          return (
            <motion.button
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => setActiveTemplate(t.id)}
              className={`relative glass-card p-4 text-left cursor-pointer transition-all duration-300 ${
                isActive ? 'border-emerald-500 bg-emerald-500/10 shadow-[0_0_30px_rgba(16,185,129,0.15)]' : 'hover:bg-white/[0.08]'
              }`}
            >
              {isActive && (
                <span className="absolute top-3 right-3 w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center">
                  <Check size={12} className="text-white" />
                </span>
              )}
              <div
                className="h-[100px] rounded-xl mb-3 relative overflow-hidden"
                style={{ backgroundColor: t.accentColor + '12', border: `1px solid ${t.accentColor}25` }}
              >
                <div className="absolute inset-3 space-y-1.5">
                  <div className="h-2 w-14 rounded" style={{ backgroundColor: t.accentColor }} />
                  <div className="h-1 w-full bg-black/10 rounded" />
                  <div className="h-1 w-4/5 bg-black/8 rounded" />
                  <div className="h-1 w-3/5 bg-black/5 rounded" />
                  <div className="mt-2 h-1.5 w-10 rounded" style={{ backgroundColor: t.accentColor + '60' }} />
                  <div className="h-1 w-full bg-black/8 rounded" />
                </div>
              </div>
              <p className="text-sm font-semibold text-white">{t.name}</p>
              <p className="text-[11px] text-[#64748B] mt-0.5 leading-snug">{t.description}</p>
              <span className="inline-block mt-2 text-[10px] px-2 py-0.5 rounded-md capitalize"
                style={{ backgroundColor: t.accentColor + '15', color: t.accentColor, border: `1px solid ${t.accentColor}25` }}>
                {t.category}
              </span>
            </motion.button>
          );
        })}
      </div>

      <div className="mt-10 text-center">
        <button onClick={() => navigateTo('builder')} className="btn-primary !px-10 !py-3 flex items-center gap-2 mx-auto">
          <span>Finish & Open Editor</span>
        </button>
      </div>
    </div>
  );
}
