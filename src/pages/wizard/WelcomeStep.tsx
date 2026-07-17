import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Globe, FileText } from 'lucide-react';

interface StepProps { onNext: () => void; onBack: () => void; }

const purposes = [
  { id: 'job', icon: <Briefcase size={28} />, title: 'Job Application', desc: 'Optimized for ATS and recruiters' },
  { id: 'freelance', icon: <Globe size={28} />, title: 'Freelance / Portfolio', desc: 'Showcase projects and skills' },
  { id: 'academic', icon: <GraduationCap size={28} />, title: 'Academic / Research', desc: 'Publications and education focused' },
  { id: 'general', icon: <FileText size={28} />, title: 'General Purpose', desc: 'Balanced layout for any situation' },
];

export function WelcomeStep({ onNext }: StepProps) {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div className="max-w-2xl mx-auto text-center pb-24">
      <h2 className="text-3xl md:text-4xl font-bold font-['Outfit'] text-white mb-3">What are you building for?</h2>
      <p className="text-[#64748B] mb-10">This helps us tailor the sections and suggestions for your resume</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {purposes.map((p, i) => (
          <motion.button
            key={p.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            onClick={() => { setSelected(p.id); setTimeout(onNext, 300); }}
            className={`glass-card p-6 text-left cursor-pointer transition-all duration-300 ${
              selected === p.id
                ? 'border-[#6366F1] bg-[#6366F1]/10 shadow-[0_0_30px_rgba(99,102,241,0.15)]'
                : 'hover:bg-white/[0.08] hover:border-white/[0.15]'
            }`}
          >
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-3 ${
              selected === p.id ? 'bg-[#6366F1] text-white' : 'bg-[#1E293B] text-[#94A3B8]'
            } transition-colors`}>
              {p.icon}
            </div>
            <h3 className="text-[15px] font-semibold text-white mb-1">{p.title}</h3>
            <p className="text-sm text-[#64748B]">{p.desc}</p>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
