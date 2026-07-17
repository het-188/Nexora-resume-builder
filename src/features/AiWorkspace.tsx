import React, { useState } from 'react';
import { useResume } from '@/context/ResumeContext';
import { useToast } from '@/components/ui/Toast';
import { Sparkles, FileText, ListPlus, GraduationCap, Plus, RefreshCw } from 'lucide-react';
import { OFFLINE_AI_DATABASE, getDynamicRoleData } from '@/services/aiOfflineService';
import type { AIRoleData } from '@/services/aiOfflineService';
import { generateId } from '@/utils/helpers';

export function AiWorkspace() {
  const { resumeData, updateResumeData } = useResume();
  const { toast } = useToast();
  const [selectedRoleKey, setSelectedRoleKey] = useState<string>('frontend-developer');
  const [activeRole, setActiveRole] = useState<AIRoleData>(() => getDynamicRoleData('frontend-developer'));

  const handleRoleChange = (key: string) => {
    setSelectedRoleKey(key);
    setActiveRole(getDynamicRoleData(key));
  };

  const handleRegenerate = () => {
    setActiveRole(getDynamicRoleData(selectedRoleKey));
    toast('success', 'Regenerated fresh dynamic role descriptions!');
  };

  const handleApplySummary = (summaryText: string) => {
    updateResumeData(prev => ({
      ...prev,
      personal: { ...prev.personal, summary: summaryText }
    }));
    toast('success', 'AI Summary applied to your profile!');
  };

  const handleAddBullet = (bullet: string) => {
    updateResumeData(prev => {
      if (prev.experience.length === 0) {
        // Create a new experience card if empty
        const newExp = {
          id: generateId(),
          company: 'Add Company',
          role: activeRole.title,
          location: '',
          employmentType: 'Full-time' as const,
          startDate: '',
          endDate: '',
          current: true,
          responsibilities: [bullet],
          achievements: []
        };
        return { ...prev, experience: [newExp] };
      }
      
      const list = [...prev.experience];
      // Append bullet to the first (most recent) experience item
      list[0] = {
        ...list[0],
        responsibilities: [...list[0].responsibilities, bullet]
      };
      return { ...prev, experience: list };
    });
    toast('success', 'Bullet point added to experience!');
  };

  const handleAddSkill = (skillName: string) => {
    let alreadyExists = false;
    updateResumeData(prev => {
      if (prev.skills.some(s => s.name.toLowerCase() === skillName.toLowerCase())) {
        alreadyExists = true;
        return prev;
      }
      const newSkill = {
        id: generateId(),
        name: skillName,
        category: activeRole.category,
        level: 'Intermediate' as const
      };
      return { ...prev, skills: [...prev.skills, newSkill] };
    });

    if (alreadyExists) {
      toast('info', `${skillName} is already on your resume.`);
    } else {
      toast('success', `${skillName} added to skills!`);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Info */}
      <div className="p-4 bg-gradient-to-r from-[#6366F1]/10 via-[#8B5CF6]/5 to-transparent rounded-2xl border border-[#6366F1]/20">
        <div className="flex items-center gap-2 mb-1.5">
          <Sparkles className="text-[#6366F1]" size={16} />
          <h3 className="text-[14px] font-bold text-[#111827] dark:text-[#F1F5F9]">AI Resume Copilot</h3>
        </div>
        <p className="text-[12px] text-[#64748B] dark:text-[#94A3B8] leading-relaxed">
          Select your target role below. Click **Regenerate** to dynamically change metrics, shuffle bullets, and generate different variations.
        </p>
      </div>

      {/* Role Picker with Regenerate button */}
      <div className="space-y-2">
        <label className="block text-[11px] font-semibold text-[#94A3B8] uppercase tracking-wider">Target Career Role</label>
        <div className="flex gap-2">
          <select
            value={selectedRoleKey}
            onChange={e => handleRoleChange(e.target.value)}
            className="flex-1 h-10 px-3 text-xs bg-white dark:bg-[#1E293B] border border-[#E5E7EB] dark:border-[#334155] rounded-xl text-[#374151] dark:text-[#CBD5E1] outline-none focus:ring-2 focus:ring-[#6366F1]/30 focus:border-[#6366F1] cursor-pointer"
          >
            {Object.entries(OFFLINE_AI_DATABASE).map(([key, data]) => (
              <option key={key} value={key}>{data.title}</option>
            ))}
          </select>
          <button
            onClick={handleRegenerate}
            className="px-3 h-10 flex items-center justify-center gap-1.5 rounded-xl border border-[#6366F1]/20 bg-[#6366F1]/5 hover:bg-[#6366F1] text-[#6366F1] hover:text-white text-xs font-semibold cursor-pointer transition-all duration-150 shrink-0"
            title="Regenerate dynamic content variations"
          >
            <RefreshCw size={13} />
            <span>Regenerate</span>
          </button>
        </div>
      </div>

      {/* AI Professional Summaries */}
      <div className="space-y-3">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-[#111827] dark:text-[#F1F5F9]">
          <FileText size={14} className="text-[#6366F1]" />
          <span>Recommended Summaries</span>
        </div>
        
        <div className="space-y-2">
          {Object.entries(activeRole.summaries).map(([level, text]) => (
            <div 
              key={level} 
              className="p-3 bg-white dark:bg-[#1E293B] border border-[#E5E7EB] dark:border-[#334155] rounded-xl space-y-2 flex flex-col justify-between"
            >
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#6366F1] bg-[#6366F1]/10 px-1.5 py-0.5 rounded">
                  {level} Level
                </span>
                <button
                  onClick={() => handleApplySummary(text)}
                  className="text-[11px] font-semibold text-[#6366F1] hover:underline flex items-center gap-1 cursor-pointer"
                >
                  Apply Summary
                </button>
              </div>
              <p className="text-[11.5px] text-[#475569] dark:text-[#CBD5E1] leading-relaxed">
                {text}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* AI Bullet Points */}
      <div className="space-y-3">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-[#111827] dark:text-[#F1F5F9]">
          <ListPlus size={14} className="text-[#6366F1]" />
          <span>ATS Experience Bullet Points</span>
        </div>

        <div className="space-y-2">
          {activeRole.bulletPoints.map((bullet, i) => (
            <div 
              key={i} 
              className="p-3 bg-white dark:bg-[#1E293B] border border-[#E5E7EB] dark:border-[#334155] rounded-xl flex items-start gap-3 group"
            >
              <p className="flex-1 text-[11.5px] text-[#475569] dark:text-[#CBD5E1] leading-relaxed">
                {bullet}
              </p>
              <button
                onClick={() => handleAddBullet(bullet)}
                className="p-1 rounded bg-[#6366F1]/5 hover:bg-[#6366F1] text-[#6366F1] hover:text-white border border-[#6366F1]/20 cursor-pointer transition-colors duration-150 shrink-0"
                title="Add to Experience responsibilities"
              >
                <Plus size={13} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Recommended Skills */}
      <div className="space-y-3">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-[#111827] dark:text-[#F1F5F9]">
          <GraduationCap size={14} className="text-[#6366F1]" />
          <span>Suggested Skills</span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {activeRole.skills.map(skill => (
            <button
              key={skill}
              onClick={() => handleAddSkill(skill)}
              className="text-[11px] px-2.5 py-1 rounded-xl bg-white dark:bg-[#1E293B] border border-[#E5E7EB] dark:border-[#334155] text-[#374151] dark:text-[#CBD5E1] hover:border-[#6366F1] hover:text-[#6366F1] cursor-pointer transition-all duration-150 font-medium flex items-center gap-1"
            >
              <Plus size={10} />
              {skill}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
