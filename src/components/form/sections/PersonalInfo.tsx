import React, { useRef, useCallback, useState } from 'react';
import { motion } from 'framer-motion';
import { User, Camera, Sparkles } from 'lucide-react';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Button } from '@/components/ui/Button';
import { useResume } from '@/context/ResumeContext';
import { fileToBase64 } from '@/utils/helpers';
import { AiEnhancerModal } from '@/components/ui/AiEnhancerModal';
import { ImageCropModal } from '@/components/ui/ImageCropModal';

export function PersonalInfoSection() {
  const { resumeData, updateResumeData } = useResume();
  const { personal } = resumeData;
  const fileRef = useRef<HTMLInputElement>(null);
  const [aiOpen, setAiOpen] = useState(false);
  const [cropOpen, setCropOpen] = useState(false);
  const [tempImage, setTempImage] = useState('');

  const update = useCallback((field: string, value: string) => {
    updateResumeData(prev => ({
      ...prev,
      personal: { ...prev.personal, [field]: value },
    }));
  }, [updateResumeData]);

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const base64 = await fileToBase64(file);
    setTempImage(base64);
    setCropOpen(true);
    if (e.target) {
      e.target.value = '';
    }
  };

  return (
    <div className="space-y-5">
      {/* Avatar Upload */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => fileRef.current?.click()}
          className="relative w-20 h-20 rounded-2xl bg-[#F3F4F6] dark:bg-[#273344] border-2 border-dashed border-[#D1D5DB] dark:border-[#475569] flex items-center justify-center overflow-hidden hover:border-[#2563EB] transition-colors group"
          aria-label="Upload profile photo"
        >
          {personal.avatar ? (
            <img src={personal.avatar} alt="Profile" className="w-full h-full object-cover" />
          ) : (
            <User size={28} className="text-[#9CA3AF] group-hover:text-[#2563EB] transition-colors" />
          )}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <Camera size={16} className="text-white" />
          </div>
        </button>
        <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarUpload} />
        <div>
          <p className="text-[14px] font-medium text-[#111827] dark:text-[#F1F5F9]">Profile Photo</p>
          <p className="text-[12px] text-[#6B7280] mt-0.5">JPG, PNG up to 5MB</p>
          {personal.avatar && (
            <button
              onClick={() => update('avatar', '')}
              className="text-[12px] text-[#EF4444] mt-1 hover:underline"
            >
              Remove photo
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Full Name"
          placeholder="John Doe"
          value={personal.fullName}
          onChange={e => update('fullName', e.target.value)}
        />
        <Input
          label="Professional Title"
          placeholder="Senior Software Engineer"
          value={personal.professionalTitle}
          onChange={e => update('professionalTitle', e.target.value)}
        />
        <Input
          label="Email"
          type="email"
          placeholder="john@example.com"
          value={personal.email}
          onChange={e => update('email', e.target.value)}
        />
        <Input
          label="Phone"
          type="tel"
          placeholder="+1 (555) 000-0000"
          value={personal.phone}
          onChange={e => update('phone', e.target.value)}
        />
        <Input
          label="Location"
          placeholder="San Francisco, CA"
          value={personal.location}
          onChange={e => update('location', e.target.value)}
        />
        <Input
          label="LinkedIn"
          placeholder="linkedin.com/in/johndoe"
          value={personal.linkedin}
          onChange={e => update('linkedin', e.target.value)}
        />
        <Input
          label="GitHub"
          placeholder="github.com/johndoe"
          value={personal.github}
          onChange={e => update('github', e.target.value)}
        />
        <Input
          label="Portfolio"
          placeholder="johndoe.dev"
          value={personal.portfolio}
          onChange={e => update('portfolio', e.target.value)}
        />
      </div>

      <Textarea
        label="Professional Summary"
        placeholder="Brief, compelling summary of your professional background and what you bring to the table..."
        value={personal.summary}
        onChange={e => update('summary', e.target.value)}
        charLimit={600}
        className="min-h-[120px]"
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
        originalText={personal.summary || ''}
        onApply={(text) => update('summary', text)}
        title="AI Professional Summary Optimizer"
      />

      <ImageCropModal
        open={cropOpen}
        onClose={() => setCropOpen(false)}
        imageSrc={tempImage}
        onCrop={(cropped) => update('avatar', cropped)}
      />
    </div>
  );
}
