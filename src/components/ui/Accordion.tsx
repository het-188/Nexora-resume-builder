import React, { useState, type ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

interface AccordionProps {
  id: string;
  title: string;
  icon?: ReactNode;
  badge?: ReactNode;
  defaultOpen?: boolean;
  children: ReactNode;
  className?: string;
}

export function Accordion({ id, title, icon, badge, defaultOpen = false, children, className = '' }: AccordionProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className={`border border-[#E5E7EB] dark:border-[#334155] rounded-2xl overflow-hidden bg-white dark:bg-[#1E293B] ${className}`}>
      <button
        id={`accordion-${id}`}
        aria-expanded={open}
        aria-controls={`accordion-panel-${id}`}
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center gap-3 px-4 py-4 cursor-pointer hover:bg-[#F9FAFB] dark:hover:bg-[#273344] transition-colors duration-150"
      >
        {icon && (
          <span className="text-[#6B7280] dark:text-[#94A3B8] shrink-0">{icon}</span>
        )}
        <span className="flex-1 text-left text-[15px] font-semibold text-[#111827] dark:text-[#F1F5F9]">
          {title}
        </span>
        {badge && <span className="shrink-0">{badge}</span>}
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="shrink-0 text-[#9CA3AF]"
        >
          <ChevronDown size={16} />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`accordion-panel-${id}`}
            role="region"
            aria-labelledby={`accordion-${id}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
            style={{ overflow: 'hidden' }}
          >
            <div className="px-4 pb-4 border-t border-[#F3F4F6] dark:border-[#334155]">
              <div className="pt-4">{children}</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
