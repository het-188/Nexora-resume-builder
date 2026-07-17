import React from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useResume } from '@/context/ResumeContext';
import type { Reference } from '@/types/resume';
import { generateId } from '@/utils/helpers';

export function ReferencesSection() {
  const { resumeData, updateResumeData } = useResume();

  const add = () => {
    const item: Reference = { id: generateId(), name: '', company: '', position: '', phone: '', email: '' };
    updateResumeData(prev => ({ ...prev, references: [...prev.references, item] }));
  };

  const update = (id: string, field: keyof Reference, value: string) => updateResumeData(prev => ({
    ...prev,
    references: prev.references.map(r => r.id === id ? { ...r, [field]: value } : r),
  }));

  const remove = (id: string) => updateResumeData(prev => ({ ...prev, references: prev.references.filter(r => r.id !== id) }));

  return (
    <div className="space-y-4">
      {resumeData.references.length === 0 && (
        <div className="border-2 border-dashed border-[#E5E7EB] dark:border-[#334155] rounded-xl p-6 text-center">
          <p className="text-[14px] text-[#9CA3AF]">No references added</p>
        </div>
      )}
      {resumeData.references.map(ref => (
        <div key={ref.id} className="border border-[#E5E7EB] dark:border-[#334155] rounded-xl p-4 space-y-3 bg-white dark:bg-[#1E293B]">
          <div className="flex items-center justify-between">
            <p className="text-[14px] font-medium text-[#111827] dark:text-[#F1F5F9] truncate">{ref.name || 'New Reference'}</p>
            <button onClick={() => remove(ref.id)} className="w-7 h-7 flex items-center justify-center rounded-lg text-[#9CA3AF] hover:text-[#EF4444] hover:bg-[#FEF2F2]"><Trash2 size={13} /></button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input label="Full Name" placeholder="Jane Smith" value={ref.name} onChange={e => update(ref.id, 'name', e.target.value)} />
            <Input label="Company" placeholder="Google" value={ref.company} onChange={e => update(ref.id, 'company', e.target.value)} />
            <Input label="Position" placeholder="Engineering Manager" value={ref.position} onChange={e => update(ref.id, 'position', e.target.value)} />
            <Input label="Phone" placeholder="+1 (555) 000-0000" value={ref.phone} onChange={e => update(ref.id, 'phone', e.target.value)} />
            <div className="sm:col-span-2">
              <Input label="Email" type="email" placeholder="jane@google.com" value={ref.email} onChange={e => update(ref.id, 'email', e.target.value)} />
            </div>
          </div>
        </div>
      ))}
      <Button variant="outline" size="sm" icon={<Plus size={14} />} onClick={add} className="w-full">Add Reference</Button>
    </div>
  );
}
