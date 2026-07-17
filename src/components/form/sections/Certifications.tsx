import React from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Button } from '@/components/ui/Button';
import { useResume } from '@/context/ResumeContext';
import type { Certification } from '@/types/resume';
import { generateId } from '@/utils/helpers';

export function CertificationsSection() {
  const { resumeData, updateResumeData } = useResume();

  const add = () => {
    const item: Certification = { id: generateId(), name: '', organization: '', issueDate: '', credentialId: '', credentialUrl: '', description: '' };
    updateResumeData(prev => ({ ...prev, certifications: [...prev.certifications, item] }));
  };

  const update = (id: string, field: keyof Certification, value: string) => updateResumeData(prev => ({
    ...prev,
    certifications: prev.certifications.map(c => c.id === id ? { ...c, [field]: value } : c),
  }));

  const remove = (id: string) => updateResumeData(prev => ({ ...prev, certifications: prev.certifications.filter(c => c.id !== id) }));

  return (
    <div className="space-y-4">
      {resumeData.certifications.length === 0 && (
        <div className="border-2 border-dashed border-[#E5E7EB] dark:border-[#334155] rounded-xl p-6 text-center">
          <p className="text-[14px] text-[#9CA3AF]">No certifications added</p>
        </div>
      )}
      {resumeData.certifications.map(cert => (
        <div key={cert.id} className="border border-[#E5E7EB] dark:border-[#334155] rounded-xl p-4 space-y-3 bg-white dark:bg-[#1E293B]">
          <div className="flex items-center justify-between">
            <p className="text-[14px] font-medium text-[#111827] dark:text-[#F1F5F9] truncate">{cert.name || 'New Certification'}</p>
            <button onClick={() => remove(cert.id)} className="w-7 h-7 flex items-center justify-center rounded-lg text-[#9CA3AF] hover:text-[#EF4444] hover:bg-[#FEF2F2]"><Trash2 size={13} /></button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input label="Certificate Name" placeholder="AWS Solutions Architect" value={cert.name} onChange={e => update(cert.id, 'name', e.target.value)} />
            <Input label="Issuing Organization" placeholder="Amazon Web Services" value={cert.organization} onChange={e => update(cert.id, 'organization', e.target.value)} />
            <Input label="Issue Date" type="month" value={cert.issueDate} onChange={e => update(cert.id, 'issueDate', e.target.value)} />
            <Input label="Credential ID" placeholder="ABC-12345" value={cert.credentialId} onChange={e => update(cert.id, 'credentialId', e.target.value)} />
            <div className="sm:col-span-2">
              <Input label="Credential URL" placeholder="https://..." value={cert.credentialUrl} onChange={e => update(cert.id, 'credentialUrl', e.target.value)} />
            </div>
          </div>
          <Textarea label="Description" placeholder="Brief description of what this certification covers..." value={cert.description} onChange={e => update(cert.id, 'description', e.target.value)} />
        </div>
      ))}
      <Button variant="outline" size="sm" icon={<Plus size={14} />} onClick={add} className="w-full">Add Certification</Button>
    </div>
  );
}
