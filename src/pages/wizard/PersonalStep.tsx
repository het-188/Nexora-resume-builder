import React from 'react';
import { motion } from 'framer-motion';
import { useResume } from '@/context/ResumeContext';
import { Camera, X } from 'lucide-react';
import { fileToBase64 } from '@/utils/helpers';

interface StepProps { onNext: () => void; onBack: () => void; }

const fields = [
  { key: 'fullName', label: 'Full Name', type: 'text', half: false },
  { key: 'professionalTitle', label: 'Professional Title', type: 'text', half: false },
  { key: 'email', label: 'Email', type: 'email', half: true },
  { key: 'phone', label: 'Phone', type: 'tel', half: true },
  { key: 'location', label: 'Location', type: 'text', half: true },
  { key: 'linkedin', label: 'LinkedIn URL', type: 'url', half: true },
  { key: 'github', label: 'GitHub URL', type: 'url', half: true },
  { key: 'portfolio', label: 'Portfolio URL', type: 'url', half: true },
] as const;

export function PersonalStep({ onNext, onBack }: StepProps) {
  const { resumeData, updateResumeData } = useResume();
  const personal = resumeData.personal;

  const updateField = (key: string, value: string) => {
    updateResumeData(prev => ({ ...prev, personal: { ...prev.personal, [key]: value } }));
  };

  const handleAvatar = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const b64 = await fileToBase64(file);
    updateField('avatar', b64);
  };

  return (
    <div className="max-w-2xl mx-auto pb-24">
      <h2 className="text-3xl font-bold font-['Outfit'] text-white mb-2">Personal Information</h2>
      <p className="text-[#64748B] mb-8">Let's start with the basics</p>

      {/* Avatar */}
      <div className="flex items-center gap-4 mb-8">
        <div className="relative group">
          {personal.avatar ? (
            <div className="relative">
              <img src={personal.avatar} alt="" className="w-20 h-20 rounded-2xl object-cover border-2 border-[#1E293B]" />
              <button onClick={() => updateField('avatar', '')} className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-red-500 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <X size={12} />
              </button>
            </div>
          ) : (
            <label className="w-20 h-20 rounded-2xl bg-[#1E293B] border-2 border-dashed border-[#334155] flex flex-col items-center justify-center cursor-pointer hover:border-[#6366F1] hover:bg-[#6366F1]/5 transition-all">
              <Camera size={20} className="text-[#475569]" />
              <span className="text-[10px] text-[#475569] mt-1">Photo</span>
              <input type="file" accept="image/*" onChange={handleAvatar} className="hidden" />
            </label>
          )}
        </div>
        <div className="text-sm text-[#64748B]">Upload a professional photo (optional)</div>
      </div>

      {/* Fields */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {fields.map((f, i) => (
          <motion.div
            key={f.key}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
            className={f.half ? '' : 'sm:col-span-2'}
          >
            <label className="block text-xs font-medium text-[#94A3B8] mb-1.5">{f.label}</label>
            <input
              type={f.type}
              value={(personal as any)[f.key] || ''}
              onChange={e => updateField(f.key, e.target.value)}
              className="w-full h-11 px-4 rounded-xl bg-[#1E293B] border border-[#334155] text-white text-sm focus:border-[#6366F1] focus:ring-1 focus:ring-[#6366F1]/30 outline-none transition-all"
            />
          </motion.div>
        ))}
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="sm:col-span-2">
          <label className="block text-xs font-medium text-[#94A3B8] mb-1.5">Professional Summary</label>
          <textarea
            value={personal.summary}
            onChange={e => updateField('summary', e.target.value)}
            rows={4}
            maxLength={600}
            className="w-full px-4 py-3 rounded-xl bg-[#1E293B] border border-[#334155] text-white text-sm focus:border-[#6366F1] focus:ring-1 focus:ring-[#6366F1]/30 outline-none transition-all resize-none"
          />
          <p className="text-right text-[11px] text-[#475569] mt-1">{personal.summary.length}/600</p>
        </motion.div>
      </div>
    </div>
  );
}
