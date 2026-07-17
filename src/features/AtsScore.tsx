import React from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, TrendingUp } from 'lucide-react';
import { ProgressRing } from '@/components/ui/ProgressRing';
import { useResume } from '@/context/ResumeContext';

function scoreColor(score: number) {
  if (score >= 80) return '#10B981';
  if (score >= 60) return '#F59E0B';
  return '#EF4444';
}

export function AtsScorePanel() {
  const { atsResult } = useResume();
  const color = scoreColor(atsResult.total);

  const label = atsResult.total >= 80 ? 'Excellent' : atsResult.total >= 60 ? 'Good' : atsResult.total >= 40 ? 'Fair' : 'Needs Work';

  return (
    <div className="bg-white dark:bg-[#1E293B] border border-[#E5E7EB] dark:border-[#334155] rounded-2xl p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-[14px] font-semibold text-[#111827] dark:text-[#F1F5F9]">ATS Score</h3>
          <p className="text-[12px] text-[#9CA3AF] mt-0.5">Applicant Tracking System</p>
        </div>
        <ProgressRing
          value={atsResult.total}
          size={72}
          strokeWidth={6}
          color={color}
          trackColor="#E5E7EB"
          label={`${atsResult.total}%`}
          sublabel={label}
        />
      </div>

      {/* Section breakdown */}
      <div className="space-y-2 mb-4">
        {atsResult.sections.map(section => {
          const pct = Math.round((section.score / section.maxScore) * 100);
          const c = scoreColor(pct);
          return (
            <div key={section.name}>
              <div className="flex items-center justify-between mb-0.5">
                <span className="text-[12px] text-[#374151] dark:text-[#CBD5E1]">{section.name}</span>
                <span className="text-[11px] font-medium" style={{ color: c }}>{pct}%</span>
              </div>
              <div className="h-1 bg-[#F3F4F6] dark:bg-[#334155] rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${pct}%` }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                  className="h-full rounded-full"
                  style={{ backgroundColor: c }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Suggestions */}
      {atsResult.topSuggestions.length > 0 && (
        <div>
          <div className="flex items-center gap-1.5 mb-2">
            <Lightbulb size={13} className="text-[#F59E0B]" />
            <p className="text-[12px] font-medium text-[#374151] dark:text-[#CBD5E1]">Suggestions</p>
          </div>
          <ul className="space-y-1">
            {atsResult.topSuggestions.map((s, i) => (
              <li key={i} className="text-[11.5px] text-[#6B7280] pl-3 relative before:content-['→'] before:absolute before:left-0 before:text-[#9CA3AF] before:text-[10px] leading-[1.6]">{s}</li>
            ))}
          </ul>
        </div>
      )}

      {atsResult.total >= 80 && (
        <div className="mt-3 flex items-center gap-2 p-2.5 bg-[#F0FDF4] dark:bg-[#064E3B]/20 rounded-xl">
          <TrendingUp size={13} className="text-[#10B981]" />
          <p className="text-[11.5px] text-[#10B981] font-medium">Great resume! You're ready to apply.</p>
        </div>
      )}
    </div>
  );
}
