import React from 'react';

interface MonthYearPickerProps {
  label: string;
  value: string; // "YYYY-MM"
  onChange: (value: string) => void;
  disabled?: boolean;
}

const MONTHS = [
  { value: '01', label: 'Jan' },
  { value: '02', label: 'Feb' },
  { value: '03', label: 'Mar' },
  { value: '04', label: 'Apr' },
  { value: '05', label: 'May' },
  { value: '06', label: 'Jun' },
  { value: '07', label: 'Jul' },
  { value: '08', label: 'Aug' },
  { value: '09', label: 'Sep' },
  { value: '10', label: 'Oct' },
  { value: '11', label: 'Nov' },
  { value: '12', label: 'Dec' },
];

export function MonthYearPicker({ label, value, onChange, disabled }: MonthYearPickerProps) {
  // Parse "YYYY-MM"
  const parts = (value || '').split('-');
  const yearStr = parts[0] || '';
  const monthStr = parts[1] || '';
  
  const currentYear = new Date().getFullYear();
  const YEARS = Array.from({ length: 60 }, (_, i) => {
    const y = String(currentYear - i);
    return { value: y, label: y };
  });

  const handleMonthChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newMonth = e.target.value;
    if (!newMonth) {
      onChange('');
      return;
    }
    const newYear = yearStr || String(currentYear);
    onChange(`${newYear}-${newMonth}`);
  };

  const handleYearChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newYear = e.target.value;
    if (!newYear) {
      onChange('');
      return;
    }
    const newMonth = monthStr || '01';
    onChange(`${newYear}-${newMonth}`);
  };

  return (
    <div className="flex flex-col gap-1">
      <span className="text-[13px] font-medium text-slate-700 dark:text-slate-300">{label}</span>
      <div className="grid grid-cols-2 gap-2">
        <select
          value={monthStr}
          onChange={handleMonthChange}
          disabled={disabled}
          className="h-10 px-3 text-[14px] bg-[#F9FAFB] dark:bg-[#273344] border border-[#E5E7EB] dark:border-[#334155] rounded-xl text-[#111827] dark:text-[#F1F5F9] focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary disabled:opacity-50 cursor-pointer"
        >
          <option value="">Month</option>
          {MONTHS.map(m => (
            <option key={m.value} value={m.value}>{m.label}</option>
          ))}
        </select>
        <select
          value={yearStr}
          onChange={handleYearChange}
          disabled={disabled}
          className="h-10 px-3 text-[14px] bg-[#F9FAFB] dark:bg-[#273344] border border-[#E5E7EB] dark:border-[#334155] rounded-xl text-[#111827] dark:text-[#F1F5F9] focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary disabled:opacity-50 cursor-pointer"
        >
          <option value="">Year</option>
          {YEARS.map(y => (
            <option key={y.value} value={y.value}>{y.label}</option>
          ))}
        </select>
      </div>
    </div>
  );
}
