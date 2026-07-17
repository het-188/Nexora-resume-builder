import React from 'react';
import type { SkillLevel } from '@/types/resume';
import { X } from 'lucide-react';

const levelColors: Record<SkillLevel, { bg: string; text: string; dot: string }> = {
  Beginner: { bg: 'bg-[#F3F4F6]', text: 'text-[#6B7280]', dot: 'bg-[#D1D5DB]' },
  Intermediate: { bg: 'bg-[#EFF6FF]', text: 'text-[#3B82F6]', dot: 'bg-[#93C5FD]' },
  Advanced: { bg: 'bg-[#F0FDF4]', text: 'text-[#16A34A]', dot: 'bg-[#86EFAC]' },
  Expert: { bg: 'bg-[#FDF4FF]', text: 'text-[#9333EA]', dot: 'bg-[#D8B4FE]' },
};

interface SkillChipProps {
  name: string;
  level?: SkillLevel;
  onRemove?: () => void;
  interactive?: boolean;
}

export function SkillChip({ name, level, onRemove, interactive = false }: SkillChipProps) {
  const colors = level ? levelColors[level] : levelColors.Beginner;

  return (
    <span
      className={`
        inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[12px] font-medium
        ${colors.bg} ${colors.text}
        ${interactive ? 'cursor-pointer hover:opacity-80' : ''}
        transition-opacity
      `}
    >
      {level && <span className={`w-1.5 h-1.5 rounded-full ${colors.dot} shrink-0`} />}
      {name}
      {onRemove && (
        <button
          onClick={onRemove}
          className="ml-0.5 hover:opacity-60 transition-opacity"
          aria-label={`Remove ${name}`}
        >
          <X size={10} />
        </button>
      )}
    </span>
  );
}

interface BadgeProps {
  label: string;
  variant?: 'default' | 'success' | 'warning' | 'info';
}

const badgeVariants = {
  default: 'bg-[#F3F4F6] text-[#6B7280]',
  success: 'bg-[#F0FDF4] text-[#16A34A]',
  warning: 'bg-[#FFFBEB] text-[#D97706]',
  info: 'bg-[#EFF6FF] text-[#3B82F6]',
};

export function Badge({ label, variant = 'default' }: BadgeProps) {
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium ${badgeVariants[variant]}`}>
      {label}
    </span>
  );
}
