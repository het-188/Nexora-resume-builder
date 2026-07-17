import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Moon, Sun, Download, FileText, Settings, Menu, X, Layers,
  Upload, RefreshCw, CheckCircle, Home, Layout, ArrowLeft
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useResume } from '@/context/ResumeContext';
import { useToast } from '@/components/ui/Toast';

export function LogoIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="logo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#10B981" />
          <stop offset="100%" stop-color="#0D9488" />
        </linearGradient>
      </defs>
      <rect x="4" y="2" width="16" height="20" rx="3" fill="url(#logo-grad)" />
      <line x1="8" y1="7" x2="16" y2="7" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" opacity="0.9" />
      <line x1="8" y1="12" x2="16" y2="12" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" opacity="0.9" />
      <line x1="8" y1="17" x2="13" y2="17" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" opacity="0.9" />
      <path d="M19 12l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9z" fill="#FBBF24" />
    </svg>
  );
}

interface HeaderProps {
  onOpenTemplates: () => void;
  onOpenSettings: () => void;
}

export function Header({ onOpenTemplates, onOpenSettings }: HeaderProps) {
  const { darkMode, toggleDarkMode, saveStatus, navigateTo } = useResume();
  const { toast } = useToast();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [exporting, setExporting] = useState(false);

  const handleExportPdf = async () => {
    setExporting(true);
    try {
      const el = document.getElementById('resume-preview-content');
      if (!el) { toast('error', 'Preview not found'); return; }
      document.body.classList.add('is-pdf-exporting');
      const html2pdf = (await import('html2pdf.js')).default;
      await html2pdf().set({
        margin: 0, filename: 'resume.pdf',
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true, letterRendering: true },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
      }).from(el).save();
      toast('success', 'PDF exported successfully');
    } catch { toast('error', 'PDF export failed'); }
    finally {
      document.body.classList.remove('is-pdf-exporting');
      setExporting(false);
    }
  };

  const SaveIndicator = () => (
    <AnimatePresence>
      {saveStatus === 'saved' && (
        <motion.div initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}
          className="flex items-center gap-1.5 text-[13px] text-[#10B981]">
          <CheckCircle size={13} /><span>Saved</span>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <header className="sticky top-0 z-40 h-[64px] bg-white/90 dark:bg-[#0F172A]/90 backdrop-blur-md border-b border-[#E5E7EB] dark:border-[#1E293B] shadow-[0_1px_0_0_rgba(0,0,0,0.04)]">
      <div className="max-w-[1440px] mx-auto h-full px-5 flex items-center gap-3">
        {/* Back & Logo */}
        <button onClick={() => navigateTo('landing')} className="flex items-center gap-1.5 text-[#6B7280] hover:text-[#111827] dark:hover:text-white transition-colors mr-1">
          <ArrowLeft size={16} />
        </button>
        <div className="flex items-center gap-2 shrink-0 select-none">
          <div className="logo-fallback flex items-center gap-2">
            <LogoIcon className="w-7 h-7" />
            <span className="text-[15px] font-bold text-[#111827] dark:text-[#F1F5F9] tracking-tight font-['Outfit']">NEXORA - AI Resume Builder</span>
          </div>
          <img 
            src={darkMode ? '/logo-dark.png' : '/logo-light.png'} 
            alt="NEXORA - AI Resume Builder" 
            className="h-7 w-auto object-contain hidden" 
            onLoad={(e) => {
              e.currentTarget.classList.remove('hidden');
              const fallback = e.currentTarget.parentElement?.querySelector('.logo-fallback');
              if (fallback) fallback.classList.add('hidden');
            }}
            onError={(e) => {
              e.currentTarget.classList.add('hidden');
              const fallback = e.currentTarget.parentElement?.querySelector('.logo-fallback');
              if (fallback) fallback.classList.remove('hidden');
            }}
          />
        </div>

        <div className="ml-3 hidden sm:block"><SaveIndicator /></div>
        <div className="flex-1" />

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
          <Button variant="ghost" size="sm" icon={<Layers size={15} />} onClick={onOpenTemplates}>Templates</Button>
          <Button variant="ghost" size="sm" icon={<Layout size={15} />} onClick={() => navigateTo('drag-builder')}>Canvas</Button>
          <Button variant="ghost" size="sm" icon={darkMode ? <Sun size={15} /> : <Moon size={15} />} onClick={toggleDarkMode} aria-label="Toggle dark mode" />
          <Button variant="ghost" size="sm" icon={<Settings size={15} />} onClick={onOpenSettings} aria-label="Settings" />
        </nav>

        <Button variant="primary" size="md" icon={<Download size={15} />} onClick={handleExportPdf} loading={exporting} className="hidden md:inline-flex">Export PDF</Button>

        {/* Mobile hamburger */}
        <button className="md:hidden w-9 h-9 flex items-center justify-center rounded-xl text-[#6B7280] hover:bg-[#F3F4F6] dark:hover:bg-[#1E293B] transition-colors" onClick={() => setMobileOpen(true)} aria-label="Open menu">
          <Menu size={20} />
        </button>
      </div>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-black/40" onClick={() => setMobileOpen(false)} />
            <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 28, stiffness: 260 }}
              className="fixed right-0 top-0 bottom-0 z-50 w-72 bg-white dark:bg-[#0F172A] border-l border-[#E5E7EB] dark:border-[#1E293B] p-6 flex flex-col gap-3">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[16px] font-semibold text-[#111827] dark:text-[#F1F5F9]">Menu</span>
                <button onClick={() => setMobileOpen(false)} className="w-8 h-8 flex items-center justify-center rounded-lg text-[#6B7280] hover:bg-[#F3F4F6] dark:hover:bg-[#1E293B]" aria-label="Close menu"><X size={18} /></button>
              </div>
              <Button variant="secondary" size="md" icon={<Home size={15} />} onClick={() => { navigateTo('landing'); setMobileOpen(false); }} className="w-full">Home</Button>
              <Button variant="secondary" size="md" icon={<Layers size={15} />} onClick={() => { onOpenTemplates(); setMobileOpen(false); }} className="w-full">Templates</Button>
              <Button variant="secondary" size="md" icon={<Layout size={15} />} onClick={() => { navigateTo('drag-builder'); setMobileOpen(false); }} className="w-full">Canvas Builder</Button>
              <Button variant="secondary" size="md" icon={darkMode ? <Sun size={15} /> : <Moon size={15} />} onClick={toggleDarkMode} className="w-full">{darkMode ? 'Light Mode' : 'Dark Mode'}</Button>
              <div className="mt-auto">
                <Button variant="primary" size="md" icon={<Download size={15} />} onClick={handleExportPdf} loading={exporting} className="w-full">Export PDF</Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
