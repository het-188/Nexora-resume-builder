import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, FileText, SkipForward } from 'lucide-react';
import { useResume } from '@/context/ResumeContext';
import { WelcomeStep } from './wizard/WelcomeStep';
import { PersonalStep } from './wizard/PersonalStep';
import { ExperienceStep } from './wizard/ExperienceStep';
import { EducationStep } from './wizard/EducationStep';
import { SkillsStep } from './wizard/SkillsStep';
import { ExtrasStep } from './wizard/ExtrasStep';
import { TemplateStep } from './wizard/TemplateStep';

import { LogoIcon } from '@/components/layout/Header';

const STEPS = [
  { id: 'welcome', label: 'Purpose', component: WelcomeStep },
  { id: 'personal', label: 'Personal', component: PersonalStep },
  { id: 'experience', label: 'Experience', component: ExperienceStep },
  { id: 'education', label: 'Education', component: EducationStep },
  { id: 'skills', label: 'Skills', component: SkillsStep },
  { id: 'extras', label: 'Extras', component: ExtrasStep },
  { id: 'template', label: 'Template', component: TemplateStep },
];

const slideVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? 300 : -300, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir > 0 ? -300 : 300, opacity: 0 }),
};

export function WizardPage() {
  const { navigateTo } = useResume();
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);

  const goNext = () => {
    if (step < STEPS.length - 1) { setDirection(1); setStep(s => s + 1); }
  };
  const goBack = () => {
    if (step > 0) { setDirection(-1); setStep(s => s - 1); }
  };
  const goTo = (i: number) => {
    setDirection(i > step ? 1 : -1);
    setStep(i);
  };

  const StepComponent = STEPS[step].component;
  const isLast = step === STEPS.length - 1;
  const isFirst = step === 0;
  const progress = ((step + 1) / STEPS.length) * 100;

  return (
    <div className="min-h-screen bg-[#0B1120] relative">
      <div className="gradient-mesh"><div className="gradient-orb gradient-orb-1" /><div className="gradient-orb gradient-orb-2" /></div>

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between px-6 md:px-12 py-5">
        <button onClick={() => navigateTo('landing')} className="flex items-center gap-2 text-[#94A3B8] hover:text-white transition-colors">
          <ArrowLeft size={18} /><span className="text-sm font-medium">Home</span>
        </button>
        <div className="flex items-center gap-2 select-none">
          <div className="logo-fallback flex items-center gap-2">
            <LogoIcon className="w-5 h-5" />
            <span className="text-lg font-bold text-white font-['Outfit']">NEXORA - AI Resume Builder</span>
          </div>
          <img 
            src="/logo-dark.png" 
            alt="NEXORA - AI Resume Builder" 
            className="h-6 w-auto object-contain hidden" 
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
        <button onClick={() => navigateTo('builder')} className="text-sm text-[#64748B] hover:text-white transition-colors">
          Skip to Editor
        </button>
      </header>

      {/* Progress */}
      <div className="relative z-10 px-6 md:px-24 lg:px-48 mt-4">
        <div className="flex items-center gap-1 mb-2">
          {STEPS.map((s, i) => (
            <React.Fragment key={s.id}>
              <button
                onClick={() => goTo(i)}
                className={`flex items-center justify-center w-8 h-8 rounded-full text-xs font-semibold transition-all duration-300 ${
                  i < step ? 'bg-[#6366F1] text-white' :
                  i === step ? 'bg-[#6366F1]/20 text-[#818CF8] border border-[#6366F1]/50' :
                  'bg-[#1E293B] text-[#475569]'
                }`}
              >
                {i < step ? <Check size={14} /> : i + 1}
              </button>
              {i < STEPS.length - 1 && (
                <div className="flex-1 h-[2px] rounded-full bg-[#1E293B] overflow-hidden">
                  <div className="h-full bg-[#6366F1] transition-all duration-500" style={{ width: i < step ? '100%' : '0%' }} />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
        <div className="flex justify-between text-[11px] text-[#475569]">
          {STEPS.map((s, i) => (
            <span key={s.id} className={`${i === step ? 'text-[#818CF8]' : ''}`} style={{ width: `${100 / STEPS.length}%`, textAlign: 'center' }}>
              {s.label}
            </span>
          ))}
        </div>
      </div>

      {/* Step Content */}
      <div className="relative z-10 px-6 md:px-24 lg:px-48 py-10 overflow-hidden">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={step}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <StepComponent onNext={goNext} onBack={goBack} />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom nav */}
      <div className="fixed bottom-0 left-0 right-0 z-20 glass border-t border-[#1E293B]">
        <div className="flex items-center justify-between px-6 md:px-24 lg:px-48 py-4">
          <button
            onClick={goBack}
            disabled={isFirst}
            className="flex items-center gap-2 text-sm font-medium text-[#94A3B8] hover:text-white disabled:opacity-30 disabled:hover:text-[#94A3B8] transition-colors"
          >
            <ArrowLeft size={16} /> Back
          </button>
          <span className="text-xs text-[#475569]">Step {step + 1} of {STEPS.length}</span>
          <div className="flex items-center gap-3">
            {!isLast && (
              <button onClick={goNext} className="flex items-center gap-1 text-sm text-[#64748B] hover:text-white transition-colors">
                Skip <SkipForward size={14} />
              </button>
            )}
            <button
              onClick={isLast ? () => navigateTo('builder') : goNext}
              className="btn-primary !py-2.5 !px-6 !text-sm flex items-center gap-2"
            >
              <span>{isLast ? 'Finish & Edit' : 'Continue'}</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
