import React, { forwardRef, type TextareaHTMLAttributes, useRef, useEffect } from 'react';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  labelRight?: React.ReactNode;
  error?: string;
  hint?: string;
  autoGrow?: boolean;
  charLimit?: number;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, labelRight, error, hint, autoGrow = true, charLimit, className = '', id, value, onChange, ...props }, ref) => {
    const internalRef = useRef<HTMLTextAreaElement>(null);
    const textareaRef = (ref as React.RefObject<HTMLTextAreaElement>) || internalRef;
    const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');
    const charCount = typeof value === 'string' ? value.length : 0;

    useEffect(() => {
      if (autoGrow && textareaRef.current) {
        textareaRef.current.style.height = 'auto';
        textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
      }
    }, [value, autoGrow, textareaRef]);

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
        <textarea
          ref={textareaRef}
          id={inputId}
          value={value}
          onChange={onChange}
          className={`
            w-full min-h-[96px] bg-white dark:bg-[#1E293B] border rounded-xl px-3 py-3
            text-[15px] text-[#111827] dark:text-[#F1F5F9]
            placeholder:text-[#9CA3AF] resize-none
            transition-colors duration-150
            focus:outline-none focus:ring-2 focus:ring-[#2563EB]/40 focus:border-[#2563EB]
            ${error ? 'border-[#EF4444]' : 'border-[#E5E7EB] dark:border-[#334155]'}
            ${className}
          `}
          {...props}
        />
        <div className="flex justify-between items-center">
          {error ? (
            <p className="text-[12px] text-[#EF4444]">{error}</p>
          ) : hint ? (
            <p className="text-[12px] text-[#6B7280]">{hint}</p>
          ) : <span />}
          {charLimit && (
            <span className={`text-[12px] ${charCount > charLimit ? 'text-[#EF4444]' : 'text-[#9CA3AF]'}`}>
              {charCount}/{charLimit}
            </span>
          )}
        </div>
      </div>
    );
  }
);
Textarea.displayName = 'Textarea';
