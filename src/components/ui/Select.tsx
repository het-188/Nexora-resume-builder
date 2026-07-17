import React, { forwardRef, type SelectHTMLAttributes } from 'react';
import { ChevronDown } from 'lucide-react';

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  hint?: string;
  options: { value: string; label: string }[];
  placeholder?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, hint, options, placeholder, className = '', id, ...props }, ref) => {
    const selectId = id || label?.toLowerCase().replace(/\s+/g, '-');
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label
            htmlFor={selectId}
            className="text-[13px] font-medium text-[#374151] dark:text-[#CBD5E1]"
          >
            {label}
          </label>
        )}
        <div className="relative">
          <select
            ref={ref}
            id={selectId}
            className={`
              w-full h-12 bg-white dark:bg-[#1E293B] border rounded-xl pl-3 pr-10
              text-[15px] text-[#111827] dark:text-[#F1F5F9]
              appearance-none cursor-pointer
              transition-colors duration-150
              focus:outline-none focus:ring-2 focus:ring-[#2563EB]/40 focus:border-[#2563EB]
              disabled:opacity-50 disabled:cursor-not-allowed
              ${error ? 'border-[#EF4444]' : 'border-[#E5E7EB] dark:border-[#334155]'}
              ${className}
            `}
            {...props}
          >
            {placeholder && <option value="">{placeholder}</option>}
            {options.map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
          <ChevronDown
            size={16}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9CA3AF] pointer-events-none"
          />
        </div>
        {error && <p className="text-[12px] text-[#EF4444]">{error}</p>}
        {hint && !error && <p className="text-[12px] text-[#6B7280]">{hint}</p>}
      </div>
    );
  }
);
Select.displayName = 'Select';
