import React, { useState } from 'react';
import { useResume } from '@/context/ResumeContext';
import { Plus, Trash2, Copy, FileText, Check, Edit2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export function MultiResumeManager() {
  const {
    savedResumes,
    activeResumeId,
    createResume,
    switchResume,
    deleteResume,
    renameResume,
    duplicateResume,
  } = useResume();

  const [newResumeName, setNewResumeName] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');

  const handleCreate = () => {
    if (newResumeName.trim()) {
      createResume(newResumeName.trim());
      setNewResumeName('');
    }
  };

  const handleStartRename = (id: string, currentName: string) => {
    setEditingId(id);
    setEditName(currentName);
  };

  const handleSaveRename = (id: string) => {
    if (editName.trim()) {
      renameResume(id, editName.trim());
      setEditingId(null);
    }
  };

  return (
    <div className="space-y-4">
      {/* Create New */}
      <div className="flex gap-2">
        <input
          value={newResumeName}
          onChange={e => setNewResumeName(e.target.value)}
          placeholder="New resume name..."
          className="flex-1 h-10 px-3 rounded-xl bg-[#1E293B] border border-[#334155] text-white text-xs focus:border-[#6366F1] outline-none placeholder:text-[#475569]"
        />
        <Button
          variant="primary"
          size="sm"
          onClick={handleCreate}
          disabled={!newResumeName.trim()}
          icon={<Plus size={14} />}
        >
          Create
        </Button>
      </div>

      {/* Resumes List */}
      <div className="space-y-2">
        <h3 className="text-xs font-semibold text-[#94A3B8] uppercase tracking-wider">Your Resumes ({savedResumes.length})</h3>
        {savedResumes.length === 0 ? (
          <p className="text-xs text-[#64748B] italic">No saved resumes. Create one above to persist multiple versions.</p>
        ) : (
          <div className="space-y-2">
            {savedResumes.map(r => {
              const isActive = activeResumeId === r.id;
              const isEditing = editingId === r.id;

              return (
                <div
                  key={r.id}
                  className={`p-3 rounded-xl border transition-all flex items-center justify-between ${
                    isActive
                      ? 'border-[#6366F1] bg-[#6366F1]/5'
                      : 'border-[#334155] bg-[#1E293B]/20 hover:bg-[#1E293B]/40'
                  }`}
                >
                  <div className="flex items-center gap-2.5 flex-1 min-w-0">
                    <FileText size={16} className={isActive ? 'text-[#6366F1]' : 'text-[#64748B]'} />
                    {isEditing ? (
                      <input
                        value={editName}
                        onChange={e => setEditName(e.target.value)}
                        onBlur={() => handleSaveRename(r.id)}
                        onKeyDown={e => e.key === 'Enter' && handleSaveRename(r.id)}
                        className="flex-1 h-7 px-2 rounded bg-[#0F172A] border border-[#334155] text-white text-xs outline-none"
                        autoFocus
                      />
                    ) : (
                      <span
                        onClick={() => switchResume(r.id)}
                        className={`text-xs font-medium truncate cursor-pointer hover:underline ${
                          isActive ? 'text-white' : 'text-[#94A3B8]'
                        }`}
                      >
                        {r.name}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5 ml-2">
                    {isEditing ? (
                      <button
                        onClick={() => handleSaveRename(r.id)}
                        className="w-7 h-7 rounded-lg hover:bg-[#10B981]/15 text-[#10B981] flex items-center justify-center transition-colors"
                      >
                        <Check size={14} />
                      </button>
                    ) : (
                      <button
                        onClick={() => handleStartRename(r.id, r.name)}
                        className="w-7 h-7 rounded-lg hover:bg-white/5 text-[#64748B] hover:text-[#94A3B8] flex items-center justify-center transition-colors"
                        title="Rename"
                      >
                        <Edit2 size={13} />
                      </button>
                    )}
                    <button
                      onClick={() => duplicateResume(r.id)}
                      className="w-7 h-7 rounded-lg hover:bg-white/5 text-[#64748B] hover:text-[#94A3B8] flex items-center justify-center transition-colors"
                      title="Duplicate"
                    >
                      <Copy size={13} />
                    </button>
                    <button
                      onClick={() => deleteResume(r.id)}
                      className="w-7 h-7 rounded-lg hover:bg-red-500/10 text-[#64748B] hover:text-red-400 flex items-center justify-center transition-colors"
                      title="Delete"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
