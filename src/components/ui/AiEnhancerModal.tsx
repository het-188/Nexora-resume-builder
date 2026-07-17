import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, Check, RotateCcw, ArrowRight, Loader2 } from 'lucide-react';
import { Button } from './Button';
import { enhanceTextOffline } from '@/services/aiOfflineService';

interface AiEnhancerModalProps {
  open: boolean;
  onClose: () => void;
  originalText: string;
  onApply: (newText: string) => void;
  title?: string;
}

export function AiEnhancerModal({ open, onClose, originalText, onApply, title = "AI Content Enhancer" }: AiEnhancerModalProps) {
  const [tone, setTone] = useState<'professional' | 'technical' | 'creative' | 'concise'>('professional');
  const [inputText, setInputText] = useState(originalText);
  const [enhancedText, setEnhancedText] = useState('');
  const [loading, setLoading] = useState(false);

  // Reset input when original text changes or modal opens
  useEffect(() => {
    if (open) {
      setInputText(originalText);
      setEnhancedText('');
    }
  }, [open, originalText]);

  const handleEnhance = () => {
    if (!inputText.trim()) return;
    setLoading(true);
    
    // Simulate server/LLM computing time for realistic AI feel
    setTimeout(() => {
      const result = enhanceTextOffline(inputText, tone);
      setEnhancedText(result);
      setLoading(false);
    }, 700);
  };

  const handleApply = () => {
    if (enhancedText) {
      onApply(enhancedText);
      onClose();
    }
  };

  if (!open) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
        {/* Backdrop Click */}
        <div className="absolute inset-0" onClick={onClose} />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="relative w-full max-w-2xl bg-white dark:bg-[#0F172A] border border-[#E5E7EB] dark:border-[#1E293B] rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.24)] overflow-hidden flex flex-col max-h-[90vh]"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-[#E5E7EB] dark:border-[#1E293B] bg-[#FAFAFA] dark:bg-[#0B1120]">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-[#6366F1]/10 rounded-lg text-[#6366F1]">
                <Sparkles size={16} className="animate-pulse" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#111827] dark:text-[#F1F5F9]">{title}</h3>
                <p className="text-[10.5px] text-[#9CA3AF]">ATS-Optimized offline AI rewrite</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1 rounded-lg text-[#9CA3AF] hover:text-[#475569] dark:hover:text-white hover:bg-gray-100 dark:hover:bg-[#1E293B] transition-colors cursor-pointer"
            >
              <X size={16} />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 p-5 overflow-y-auto space-y-4">
            {/* Tone Selector */}
            <div>
              <p className="text-[11px] font-semibold text-[#94A3B8] uppercase tracking-wider mb-2">Enhancement Profile</p>
              <div className="grid grid-cols-4 gap-2">
                {(['professional', 'technical', 'creative', 'concise'] as const).map(t => (
                  <button
                    key={t}
                    onClick={() => setTone(t)}
                    className={`py-2 px-3 text-xs font-semibold rounded-xl border transition-all cursor-pointer capitalize ${
                      tone === t
                        ? 'bg-[#6366F1] border-[#6366F1] text-white shadow-md shadow-[#6366F1]/20'
                        : 'bg-white dark:bg-[#1E293B] border-[#E5E7EB] dark:border-[#334155] text-[#475569] dark:text-[#94A3B8] hover:border-[#6366F1] dark:hover:border-[#6366F1]'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Editor Workspace */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Left Column: Input text */}
              <div className="flex flex-col space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-[11px] font-semibold text-[#94A3B8] uppercase tracking-wider">Original Content</label>
                  <button 
                    onClick={() => setInputText(originalText)} 
                    className="text-[10px] text-[#6366F1] hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <RotateCcw size={10} /> Reset
                  </button>
                </div>
                <textarea
                  value={inputText}
                  onChange={e => setInputText(e.target.value)}
                  placeholder="Paste or write your experience description here..."
                  className="flex-1 min-h-[160px] p-3 rounded-xl border border-[#E5E7EB] dark:border-[#334155] bg-white dark:bg-[#1E293B] text-[#374151] dark:text-[#F1F5F9] text-xs focus:border-[#6366F1] outline-none resize-none shadow-inner leading-relaxed placeholder:text-[#9CA3AF]"
                />
              </div>

              {/* Right Column: Output text */}
              <div className="flex flex-col space-y-1.5">
                <label className="text-[11px] font-semibold text-[#94A3B8] uppercase tracking-wider">AI Enhanced Output</label>
                <div 
                  className={`flex-1 min-h-[160px] p-3 rounded-xl border border-dashed flex flex-col justify-between ${
                    enhancedText 
                      ? 'border-[#10B981] bg-[#10B981]/5 text-[#111827] dark:text-[#F1F5F9]' 
                      : 'border-[#E5E7EB] dark:border-[#334155] bg-[#FAFAFA] dark:bg-[#1E293B]/20 text-[#9CA3AF]'
                  } text-xs leading-relaxed`}
                >
                  {loading ? (
                    <div className="flex-1 flex flex-col items-center justify-center gap-2">
                      <Loader2 className="animate-spin text-[#6366F1]" size={24} />
                      <span className="text-[11px] text-[#6366F1] font-semibold animate-pulse">Running AI optimization rules...</span>
                    </div>
                  ) : enhancedText ? (
                    <div className="whitespace-pre-line">{enhancedText}</div>
                  ) : (
                    <div className="flex-1 flex items-center justify-center text-center px-4">
                      Click "Optimize Content" to review improvements.
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="p-4 border-t border-[#E5E7EB] dark:border-[#1E293B] bg-[#FAFAFA] dark:bg-[#0B1120] flex justify-end gap-2 shrink-0">
            <Button variant="secondary" size="md" onClick={onClose}>
              Cancel
            </Button>
            {enhancedText ? (
              <Button
                variant="primary"
                size="md"
                onClick={handleApply}
                icon={<Check size={14} />}
                className="bg-[#10B981] border-[#10B981] hover:bg-[#0D9488]"
              >
                Apply Changes
              </Button>
            ) : (
              <Button
                variant="primary"
                size="md"
                onClick={handleEnhance}
                disabled={!inputText.trim() || loading}
                icon={<Sparkles size={14} />}
              >
                Optimize Content
              </Button>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
