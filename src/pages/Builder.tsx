import React, { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { FormPanel } from '@/components/form/FormPanel';
import { ResumePreview } from '@/components/preview/ResumePreview';
import { TemplateSelector } from '@/components/preview/TemplateSelector';
import { AtsScorePanel } from '@/features/AtsScore';
import { ThemeCustomizer } from '@/features/ThemeCustomizer';
import { KeywordOptimizer } from '@/features/KeywordOptimizer';
import { MultiResumeManager } from '@/features/MultiResumeManager';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { useResume } from '@/context/ResumeContext';
import { AlertTriangle, RefreshCw, Sparkles, Sliders, Layers, FolderDot, FileEdit, Brain, Eye } from 'lucide-react';
import { useToast } from '@/components/ui/Toast';
import { AiWorkspace } from '@/features/AiWorkspace';

type ActiveTab = 'edit' | 'ai' | 'keywords' | 'theme' | 'versions';

export function Builder() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('edit');
  const [templateOpen, setTemplateOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const { resetData, loadDemoData } = useResume();
  const { toast } = useToast();
  const [confirmReset, setConfirmReset] = useState(false);
  const [showMobilePreview, setShowMobilePreview] = useState(false);

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B1120] flex flex-col transition-colors duration-300">
      <Header onOpenTemplates={() => setTemplateOpen(true)} onOpenSettings={() => setSettingsOpen(true)} />

      {/* Main split layout */}
      <main className="flex flex-1 overflow-hidden" style={{ height: 'calc(100vh - 64px)' }}>
        {/* Left Side: Control Center (Tabbed) */}
        <div className={`${showMobilePreview ? 'hidden' : 'flex'} w-full md:flex md:w-[45%] flex-col overflow-hidden border-r border-[#E5E7EB] dark:border-[#1E293B] bg-white dark:bg-[#0F172A] relative z-10`}>
          {/* Tab bar */}
          <div className="flex border-b border-[#E5E7EB] dark:border-[#1E293B] bg-[#FAFAFA] dark:bg-[#0B1120] p-1 gap-1 shrink-0 overflow-x-auto">
            <button
              onClick={() => setActiveTab('edit')}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'edit'
                  ? 'bg-white dark:bg-[#1E293B] text-[#6366F1] shadow-sm'
                  : 'text-[#64748B] hover:text-[#111827] dark:hover:text-white'
              }`}
            >
              <FileEdit size={14} />
              <span>Content</span>
            </button>
            <button
              onClick={() => setActiveTab('ai')}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'ai'
                  ? 'bg-white dark:bg-[#1E293B] text-[#6366F1] shadow-sm'
                  : 'text-[#64748B] hover:text-[#111827] dark:hover:text-white'
              }`}
            >
              <Brain size={14} />
              <span>AI Copilot</span>
            </button>
            <button
              onClick={() => setActiveTab('keywords')}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'keywords'
                  ? 'bg-white dark:bg-[#1E293B] text-[#6366F1] shadow-sm'
                  : 'text-[#64748B] hover:text-[#111827] dark:hover:text-white'
              }`}
            >
              <Sparkles size={14} />
              <span>ATS Score</span>
            </button>
            <button
              onClick={() => setActiveTab('theme')}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'theme'
                  ? 'bg-white dark:bg-[#1E293B] text-[#6366F1] shadow-sm'
                  : 'text-[#64748B] hover:text-[#111827] dark:hover:text-white'
              }`}
            >
              <Sliders size={14} />
              <span>Design</span>
            </button>
            <button
              onClick={() => setActiveTab('versions')}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'versions'
                  ? 'bg-white dark:bg-[#1E293B] text-[#6366F1] shadow-sm'
                  : 'text-[#64748B] hover:text-[#111827] dark:hover:text-white'
              }`}
            >
              <FolderDot size={14} />
              <span>Versions</span>
            </button>
          </div>

          {/* Tab content */}
          <div className="flex-1 overflow-y-auto p-5">
            {activeTab === 'edit' && <FormPanel />}

            {activeTab === 'ai' && <AiWorkspace />}

            {activeTab === 'keywords' && (
              <div className="space-y-6">
                <AtsScorePanel />
                <div className="border-t border-[#E5E7EB] dark:border-[#1E293B] pt-6">
                  <KeywordOptimizer />
                </div>
              </div>
            )}

            {activeTab === 'theme' && <ThemeCustomizer />}

            {activeTab === 'versions' && <MultiResumeManager />}
          </div>

        </div>

        {/* Right Side: Live Resume Preview */}
        <div className={`${showMobilePreview ? 'flex' : 'hidden'} w-full md:flex md:w-[55%] flex-col bg-[#F1F5F9] dark:bg-[#0B1120] relative h-full min-h-0 overflow-hidden`}>
          <ResumePreview />
        </div>
      </main>

      {/* Mobile preview warning/info */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-30 border-t border-[#E5E7EB] dark:border-[#1E293B] bg-white dark:bg-[#0F172A] px-4 py-3 pb-20">
        <p className="text-[12px] text-center text-[#9CA3AF]">Desktop view recommended for real-time live preview</p>
      </div>

      {/* Mobile Toggle Button */}
      <div className="md:hidden fixed bottom-4 right-4 z-40">
        <button
          onClick={() => setShowMobilePreview(!showMobilePreview)}
          className="flex items-center gap-2 px-4 py-3 rounded-full bg-[#6366F1] hover:bg-[#4F46E5] text-white shadow-lg font-bold text-sm transition-all cursor-pointer"
        >
          {showMobilePreview ? (
            <>
              <FileEdit size={16} />
              <span>Back to Editor</span>
            </>
          ) : (
            <>
              <Eye size={16} />
              <span>View Preview</span>
            </>
          )}
        </button>
      </div>

      {/* Template gallery modal */}
      <TemplateSelector open={templateOpen} onClose={() => setTemplateOpen(false)} />

      {/* Settings modal */}
      <Modal open={settingsOpen} onClose={() => setSettingsOpen(false)} title="System Control">
        <div className="space-y-3">
          <Button
            variant="primary"
            size="md"
            icon={<Sparkles size={15} />}
            onClick={() => {
              loadDemoData();
              setSettingsOpen(false);
              toast('success', 'Professional demo profile loaded!');
            }}
            className="w-full bg-[#6366F1] border-[#6366F1] hover:bg-[#4F46E5] text-white"
          >
            Load Demo Resume
          </Button>

          <Button
            variant="danger"
            size="md"
            icon={<RefreshCw size={15} />}
            onClick={() => setConfirmReset(true)}
            className="w-full"
          >
            Reset All Data
          </Button>
        </div>
      </Modal>

      {/* Confirm reset modal */}
      <Modal open={confirmReset} onClose={() => setConfirmReset(false)} title="Reset Resume?" size="sm">
        <div className="space-y-4">
          <div className="flex items-start gap-3 p-3 bg-[#FEF2F2] rounded-xl">
            <AlertTriangle size={18} className="text-[#EF4444] mt-0.5 shrink-0" />
            <p className="text-[13px] text-[#374151]">This will permanently delete all resume data. This action cannot be undone.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="secondary" size="md" onClick={() => setConfirmReset(false)} className="flex-1">Cancel</Button>
            <Button variant="danger" size="md" onClick={() => { resetData(); setConfirmReset(false); setSettingsOpen(false); toast('info', 'Resume data cleared'); }} className="flex-1">Reset</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
export default Builder;
