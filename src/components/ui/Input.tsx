import React, { forwardRef, type InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  labelRight?: React.ReactNode;
  error?: string;
  hint?: string;
  icon?: React.ReactNode;
  iconRight?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, labelRight, error, hint, icon, iconRight, className = '', id, ...props }, ref) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <div className="flex items-center justify-between">
            <label
              htmlFor={inputId}
              className="text-[13px] font-medium text-[#374151] dark:text-[#CBD5E1]"
            >
              {label}
            </label>
            {labelRight}
          </div>
        )}
        <div className="relative">
          {icon && (
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF] pointer-events-none">
              {icon}
            </span>
          )}
          <input
            ref={ref}
            id={inputId}
            className={`
              w-full h-12 bg-white dark:bg-[#1E293B] border rounded-xl px-3 text-[15px]
              text-[#111827] dark:text-[#F1F5F9]
              placeholder:text-[#9CA3AF]
              transition-colors duration-150
              focus:outline-none focus:ring-2 focus:ring-[#2563EB]/40 focus:border-[#2563EB]
              disabled:opacity-50 disabled:cursor-not-allowed
              ${error ? 'border-[#EF4444] focus:ring-[#EF4444]/20' : 'border-[#E5E7EB] dark:border-[#334155]'}
              ${icon ? 'pl-10' : ''}
              ${iconRight ? 'pr-10' : ''}
              ${className}
            `}
            {...props}
          />
          {iconRight && (
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]">
              {iconRight}
            </span>
          )}
        </div>
        {error && <p className="text-[12px] text-[#EF4444]">{error}</p>}
        {hint && !error && <p className="text-[12px] text-[#6B7280]">{hint}</p>}
      </div>
    );
  }
);
Input.displayName = 'Input';
