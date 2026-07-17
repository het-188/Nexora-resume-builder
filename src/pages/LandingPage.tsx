import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Sparkles,
  Layout,
  Zap,
  FileText,
  Download,
  Shield,
  Layers,
  MousePointerClick,
  Star,
  CheckCircle,
  Phone,
  ArrowUpRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Trophy,
  Users,
  Award
} from 'lucide-react';
import { useResume } from '@/context/ResumeContext';
import { TEMPLATES } from '@/types/template';

import { LogoIcon } from '@/components/layout/Header';

function AnimatedCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1500;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

const SIMULATED_STEPS = [
  {
    stepName: "Personal Info",
    stepNum: 1,
    fields: [
      { label: "Full Name", value: "Alex Rivera" },
      { label: "Job Title", value: "Lead Architect" }
    ],
    previewData: {
      name: "Alex Rivera",
      title: "Lead Architect",
      location: "San Francisco, CA",
      email: "alex@rivera.dev",
      experience: [],
      skills: []
    },
    atsScore: 35,
    assistantTip: "💡 Enter formal details to help applicant tracking parsers index you."
  },
  {
    stepName: "Work Experience",
    stepNum: 3,
    fields: [
      { label: "Job Title", value: "Senior Engineer" },
      { label: "Company", value: "Stripe" }
    ],
    previewData: {
      name: "Alex Rivera",
      title: "Lead Architect",
      location: "San Francisco, CA",
      email: "alex@rivera.dev",
      experience: [
        { role: "Senior Engineer", company: "Stripe", period: "2022 - Present", desc: "Led integration of core billing services, scaling capacity by 40%." }
      ],
      skills: []
    },
    atsScore: 72,
    assistantTip: "💡 Tip: Start experience points with strong action verbs (Led, Scaled, Built)."
  },
  {
    stepName: "Skills & Keywords",
    stepNum: 4,
    fields: [
      { label: "Add Skills", value: "React, TypeScript, GraphQL" }
    ],
    previewData: {
      name: "Alex Rivera",
      title: "Lead Architect",
      location: "San Francisco, CA",
      email: "alex@rivera.dev",
      experience: [
        { role: "Senior Engineer", company: "Stripe", period: "2022 - Present", desc: "Led integration of core billing services, scaling capacity by 40%." }
      ],
      skills: ["React", "TypeScript", "GraphQL", "System Design", "Node.js"]
    },
    atsScore: 95,
    assistantTip: "💡 Keywords React & TypeScript matched key terms in the Job Description."
  },
  {
    stepName: "Finalize & Export",
    stepNum: 7,
    fields: [
      { label: "Page Fitting", value: "Auto-Fit A4 Page" }
    ],
    previewData: {
      name: "Alex Rivera",
      title: "Lead Architect",
      location: "San Francisco, CA",
      email: "alex@rivera.dev",
      experience: [
        { role: "Senior Engineer", company: "Stripe", period: "2022 - Present", desc: "Led integration of core billing services, scaling capacity by 40%." },
        { role: "Software Architect", company: "Vercel", period: "2020 - 2022", desc: "Optimized serverless runtime latency, reducing cold starts by 25%." }
      ],
      skills: ["React", "TypeScript", "GraphQL", "System Design", "Node.js"]
    },
    atsScore: 98,
    assistantTip: "🎉 Stellar! The resume fits perfectly on 1 page and has a 98% ATS score."
  }
];

export function LandingPage() {
  const { navigateTo } = useResume();
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [templateFilter, setTemplateFilter] = useState<'All' | 'Premium' | 'Normal'>('All');
  const templateScrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll states
  const [isHovered, setIsHovered] = useState(false);
  const isHoveringRef = useRef(false);

  // 3D Tilt states
  const [tiltStyle, setTiltStyle] = useState<React.CSSProperties>({
    transform: 'rotateX(8deg) rotateY(0deg)',
    transition: 'transform 0.5s ease'
  });
  const [isTiltHovered, setIsTiltHovered] = useState(false);
  const tiltRef = useRef<HTMLDivElement>(null);

  // Guided Builder Demo states
  const [activeDemoStep, setActiveDemoStep] = useState(0);
  const [typedFields, setTypedFields] = useState<string[]>(["", ""]);

  // 1. Typing animation effect
  useEffect(() => {
    const step = SIMULATED_STEPS[activeDemoStep];
    let fieldIdx = 0;
    let charIdx = 0;
    setTypedFields(step.fields.map(() => ""));

    const typingInterval = setInterval(() => {
      if (fieldIdx >= step.fields.length) {
        clearInterval(typingInterval);
        return;
      }

      const currentTarget = step.fields[fieldIdx].value;
      if (charIdx < currentTarget.length) {
        setTypedFields(prev => {
          const next = [...prev];
          next[fieldIdx] = currentTarget.slice(0, charIdx + 1);
          return next;
        });
        charIdx++;
      } else {
        fieldIdx++;
        charIdx = 0;
      }
    }, 60);

    return () => clearInterval(typingInterval);
  }, [activeDemoStep]);

  // 2. Demo cycle effect
  useEffect(() => {
    const cycle = setInterval(() => {
      setActiveDemoStep(prev => (prev + 1) % SIMULATED_STEPS.length);
    }, 5500);

    return () => clearInterval(cycle);
  }, []);

  // 3. Carousel autoscroll, drag, and wheel effect
  useEffect(() => {
    const container = templateScrollRef.current;
    if (!container) return;

    let animationFrameId: number;
    let scrollPos = container.scrollLeft;
    const scrollSpeed = 0.55; // pixels per frame

    let isDragging = false;
    let startX = 0;
    let scrollStartLeft = 0;
    let lastInteractionTime = 0;
    let resumeTimeout: number | null = null;

    // Reset interaction timestamp to pause autoscroll
    const registerInteraction = () => {
      lastInteractionTime = Date.now();
      if (resumeTimeout) {
        window.clearTimeout(resumeTimeout);
      }
      resumeTimeout = window.setTimeout(() => {
        // Sync scrollPos with container scrollLeft when resuming
        scrollPos = container.scrollLeft;
        lastInteractionTime = 0;
      }, 2500); // Resume auto-scroll after 2.5s of inactivity
    };

    // Initialize/reset position after the DOM updates
    const initTimeout = setTimeout(() => {
      if (container.scrollWidth > 0) {
        container.scrollLeft = container.scrollWidth / 3;
        scrollPos = container.scrollLeft;
      }
    }, 50);

    // Auto-scroll loop
    const scroll = () => {
      const isUserInteracting = isHoveringRef.current || isDragging || lastInteractionTime > 0;
      
      if (!isUserInteracting) {
        scrollPos += scrollSpeed;
        
        const third = container.scrollWidth / 3;
        if (third > 0) {
          if (scrollPos >= third * 2) {
            scrollPos -= third;
          } else if (scrollPos <= 0) {
            scrollPos += third;
          }
        }
        container.scrollLeft = scrollPos;
      }
      animationFrameId = requestAnimationFrame(scroll);
    };

    animationFrameId = requestAnimationFrame(scroll);

    // Mouse Drag Listeners
    const handleMouseDown = (e: MouseEvent) => {
      isDragging = true;
      startX = e.pageX - container.offsetLeft;
      scrollStartLeft = container.scrollLeft;
      registerInteraction();
      container.style.cursor = 'grabbing';
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      e.preventDefault();
      const x = e.pageX - container.offsetLeft;
      const walk = (x - startX) * 1.5; // Sensitivity
      
      let targetScroll = scrollStartLeft - walk;
      const third = container.scrollWidth / 3;
      if (third > 0) {
        if (targetScroll >= third * 2) {
          targetScroll -= third;
          startX += third / 1.5; // adjust anchor so it doesn't jump
        } else if (targetScroll <= 0) {
          targetScroll += third;
          startX -= third / 1.5; // adjust anchor
        }
      }
      container.scrollLeft = targetScroll;
      scrollPos = targetScroll;
      registerInteraction();
    };

    const handleMouseUpOrLeave = () => {
      if (isDragging) {
        isDragging = false;
        container.style.cursor = 'grab';
        registerInteraction();
      }
    };

    // Touch Drag Listeners
    const handleTouchStart = (e: TouchEvent) => {
      isDragging = true;
      startX = e.touches[0].pageX - container.offsetLeft;
      scrollStartLeft = container.scrollLeft;
      registerInteraction();
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!isDragging) return;
      const x = e.touches[0].pageX - container.offsetLeft;
      const walk = (x - startX) * 1.5;
      
      let targetScroll = scrollStartLeft - walk;
      const third = container.scrollWidth / 3;
      if (third > 0) {
        if (targetScroll >= third * 2) {
          targetScroll -= third;
          startX += third / 1.5;
        } else if (targetScroll <= 0) {
          targetScroll += third;
          startX -= third / 1.5;
        }
      }
      container.scrollLeft = targetScroll;
      scrollPos = targetScroll;
      registerInteraction();
    };

    // Wheel Scroll Listener
    const handleWheel = (e: WheelEvent) => {
      // Translate vertical wheel scroll into horizontal scroll
      if (Math.abs(e.deltaY) > 0) {
        e.preventDefault();
        registerInteraction();
        
        let targetScroll = container.scrollLeft + e.deltaY;
        const third = container.scrollWidth / 3;
        if (third > 0) {
          if (targetScroll >= third * 2) {
            targetScroll -= third;
          } else if (targetScroll <= 0) {
            targetScroll += third;
          }
        }
        container.scrollLeft = targetScroll;
        scrollPos = targetScroll;
      }
    };

    // Add listeners
    container.addEventListener('mousedown', handleMouseDown);
    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseup', handleMouseUpOrLeave);
    container.addEventListener('mouseleave', handleMouseUpOrLeave);
    
    container.addEventListener('touchstart', handleTouchStart, { passive: true });
    container.addEventListener('touchmove', handleTouchMove, { passive: false });
    container.addEventListener('touchend', handleMouseUpOrLeave);

    container.addEventListener('wheel', handleWheel, { passive: false });

    // Set initial cursor
    container.style.cursor = 'grab';

    return () => {
      clearTimeout(initTimeout);
      if (resumeTimeout) {
        clearTimeout(resumeTimeout);
      }
      cancelAnimationFrame(animationFrameId);

      container.removeEventListener('mousedown', handleMouseDown);
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseup', handleMouseUpOrLeave);
      container.removeEventListener('mouseleave', handleMouseUpOrLeave);
      
      container.removeEventListener('touchstart', handleTouchStart);
      container.removeEventListener('touchmove', handleTouchMove);
      container.removeEventListener('touchend', handleMouseUpOrLeave);

      container.removeEventListener('wheel', handleWheel);
    };
  }, [templateFilter]);

  // 3D Tilt handlers
  const handleTiltMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = tiltRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    const rotateX = -(y / rect.height) * 12; // Max 12 deg tilt
    const rotateY = (x / rect.width) * 12;  // Max 12 deg tilt
    setTiltStyle({
      transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
      transition: 'transform 0.1s ease-out'
    });
  };

  const handleTiltMouseLeave = () => {
    setTiltStyle({
      transform: 'rotateX(8deg) rotateY(0deg)',
      transition: 'transform 0.5s ease'
    });
    setIsTiltHovered(false);
  };

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const scrollTemplates = (direction: 'left' | 'right') => {
    if (templateScrollRef.current) {
      const { scrollLeft, clientWidth } = templateScrollRef.current;
      const scrollAmount = clientWidth * 0.75;
      templateScrollRef.current.scrollTo({
        left: direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#08090a] text-slate-100 overflow-x-hidden font-sans">
      
      {/* Glow Vignette Frame */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-[30%] right-0 w-[400px] h-[400px] bg-teal-500/5 rounded-full blur-[150px] pointer-events-none" />

      {/* HEADER NAVIGATION */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-[#08090a]/80 border-b border-white/5 px-6 md:px-12 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3 select-none">
            <div className="logo-fallback flex items-center gap-3">
              <LogoIcon className="w-10 h-10" />
              <span className="text-xl font-bold text-white font-['Outfit'] tracking-wide">
                NEXORA<span className="text-[#10B981]"> - AI RESUME BUILDER</span>
              </span>
            </div>
            <img 
              src="/logo-dark.png" 
              alt="NEXORA - AI Resume Builder" 
              className="h-10 w-auto object-contain hidden" 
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
          
          <div className="flex items-center gap-4">

            <button 
              onClick={() => navigateTo('builder')} 
              className="py-2 px-5 text-xs font-bold rounded-full bg-gradient-to-r from-[#10B981] to-[#0D9488] text-white hover:shadow-lg hover:shadow-emerald-500/20 hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              Open Builder
            </button>
          </div>
        </div>
      </header>

      {/* HERO SECTION (Dark Theme) */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pt-16 md:pt-28 pb-24 text-center flex flex-col items-center">


        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="text-5xl md:text-7xl lg:text-8xl font-black font-['Outfit'] tracking-tight leading-[1.05] max-w-5xl"
        >
          <span className="block text-slate-400 font-light uppercase text-2xl md:text-3xl tracking-[0.2em] mb-4">CRAFT YOUR</span>
          <span className="block text-white">Career Masterpiece</span>
          <span className="block bg-gradient-to-r from-[#34D399] via-[#10B981] to-[#0D9488] bg-clip-text text-transparent mt-2">
            Without The Effort.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mt-8 text-base md:text-lg text-slate-400 max-w-2xl leading-relaxed"
        >
          Build ATS-optimized, high-performance professional resumes. Choose between a guided 7-step wizard or a visual drag-and-drop builder canvas. Fully responsive templates tailored to global recruitment standards.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center gap-4 mt-12 w-full justify-center"
        >
          <button 
            onClick={() => navigateTo('wizard')} 
            className="w-full sm:w-auto flex items-center justify-center gap-2 py-3.5 px-8 rounded-full bg-gradient-to-r from-[#10B981] to-[#0D9488] text-white font-bold text-sm hover:shadow-xl hover:shadow-emerald-500/25 hover:-translate-y-0.5 transition-all cursor-pointer"
          >
            <span>Start Guided Builder</span>
            <ArrowRight size={16} />
          </button>
          
          <button 
            onClick={() => navigateTo('drag-builder')} 
            className="w-full sm:w-auto flex items-center justify-center gap-2 py-3.5 px-8 rounded-full bg-white/5 border border-white/10 text-white font-bold text-sm hover:bg-white/10 hover:-translate-y-0.5 transition-all cursor-pointer"
          >
            <Layout size={16} className="text-[#10B981]" />
            <span>Drag & Drop Canvas</span>
          </button>
        </motion.div>

        {/* Hero 3D Overlapping Device Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="relative mt-20 w-full max-w-4xl px-4 animate-float-slow"
        >
          <div 
            ref={tiltRef}
            onMouseMove={handleTiltMouseMove}
            onMouseEnter={() => setIsTiltHovered(true)}
            onMouseLeave={handleTiltMouseLeave}
            className="relative mx-auto cursor-pointer" 
            style={{ perspective: '2000px', transformStyle: 'preserve-3d' }}
          >
            <div 
              className="bg-slate-900 border border-white/10 p-2 md:p-3 rounded-2xl md:rounded-3xl shadow-[0_24px_80px_rgba(0,0,0,0.8)] mx-auto max-w-[700px] overflow-visible transition-all duration-300"
              style={{ 
                ...tiltStyle, 
                transformStyle: 'preserve-3d',
                boxShadow: isTiltHovered 
                  ? '0 35px 100px rgba(16, 185, 129, 0.15), 0 24px 80px rgba(0,0,0,0.9)' 
                  : '0 24px 80px rgba(0,0,0,0.8)'
              }}
            >
              {/* Inner Mockup (Simulated App interface) */}
              <div className="bg-[#0B1120] rounded-xl md:rounded-2xl overflow-hidden border border-white/5 aspect-[4/3] flex flex-col relative" style={{ transformStyle: 'preserve-3d' }}>
                
                {/* Stepper Header */}
                <div className="bg-[#0F172A] border-b border-white/5 px-4 py-3 flex items-center justify-between">
                  <div className="flex gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
                  </div>
                  
                  {/* Step indicators */}
                  <div className="hidden sm:flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5, 6, 7].map((num) => {
                      const isActive = num === SIMULATED_STEPS[activeDemoStep].stepNum;
                      const isCompleted = num < SIMULATED_STEPS[activeDemoStep].stepNum;
                      return (
                        <div key={num} className="flex items-center">
                          <div 
                            className={`w-4 h-4 rounded-full flex items-center justify-center text-[8px] font-bold transition-all duration-300 ${
                              isActive 
                                ? 'bg-emerald-500 text-white ring-2 ring-emerald-500/25' 
                                : isCompleted 
                                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' 
                                  : 'bg-white/5 text-slate-500 border border-white/5'
                            }`}
                          >
                            {num}
                          </div>
                          {num < 7 && (
                            <div className={`w-2 h-[1px] ${isCompleted ? 'bg-emerald-500/40' : 'bg-white/5'}`} />
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <div className="bg-[#1E293B] h-5 rounded-md px-2.5 text-[8px] text-slate-400 flex items-center justify-center font-mono select-none">
                    resumecraft.pro/wizard
                  </div>
                </div>

                {/* Main Body */}
                <div className="flex-1 grid grid-cols-5 gap-3 p-3 overflow-hidden text-left" style={{ transformStyle: 'preserve-3d' }}>
                  
                  {/* Left Form Panel */}
                  <div 
                    className="col-span-2 bg-[#0F172A] border border-white/5 rounded-xl p-3 flex flex-col justify-between"
                    style={{ 
                      transform: isTiltHovered ? 'translateZ(18px)' : 'translateZ(0px)',
                      transition: 'transform 0.4s cubic-bezier(0.25, 1, 0.5, 1)' 
                    }}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-[0.15em]">
                          Wizard Form
                        </span>
                      </div>
                      
                      <div className="space-y-3">
                        {SIMULATED_STEPS[activeDemoStep].fields.map((field, idx) => (
                          <div key={idx} className="space-y-1.5">
                            <label className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">{field.label}</label>
                            <div className="w-full bg-[#1E293B] border border-white/5 h-8 rounded-lg px-2.5 flex items-center text-[10px] text-white font-medium select-none relative overflow-hidden">
                              <span>{typedFields[idx] || ""}</span>
                              <span className="w-1 h-3 bg-emerald-500 animate-pulse ml-0.5 inline-block shrink-0" />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2 border-t border-white/5">
                      <div className="flex justify-between items-center">
                        <div className="h-6 px-2.5 rounded bg-white/5 border border-white/5 text-[8px] font-bold text-slate-400 flex items-center justify-center">
                          Back
                        </div>
                        <div className="h-6 px-3 rounded bg-emerald-600 text-[8px] font-bold text-white flex items-center justify-center gap-1">
                          <span>Next</span>
                          <ArrowRight size={8} />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Preview Panel */}
                  <div 
                    className="col-span-3 bg-white rounded-xl shadow-lg p-3.5 flex flex-col text-slate-800 h-full overflow-hidden text-[9px]"
                    style={{ 
                      transform: isTiltHovered ? 'translateZ(35px)' : 'translateZ(0px)',
                      transition: 'transform 0.4s cubic-bezier(0.25, 1, 0.5, 1)' 
                    }}
                  >
                    {/* A4 Header */}
                    <div className="border-b border-slate-100 pb-2">
                      <div className="font-extrabold text-xs text-slate-900 tracking-tight leading-none">
                        {activeDemoStep === 0 ? typedFields[0] || "Alex Rivera" : "Alex Rivera"}
                      </div>
                      <div className="text-[8px] text-emerald-600 font-bold tracking-wide mt-1 uppercase">
                        {activeDemoStep === 0 ? typedFields[1] || "Lead Architect" : "Lead Architect"}
                      </div>
                      <div className="text-[7px] text-slate-400 flex gap-1.5 mt-1">
                        <span>alex@rivera.dev</span>
                        <span>•</span>
                        <span>San Francisco, CA</span>
                      </div>
                    </div>

                    {/* Experience Section */}
                    <div className="mt-2.5 flex-1 space-y-2 overflow-hidden">
                      {SIMULATED_STEPS[activeDemoStep].previewData.experience.length > 0 && (
                        <div>
                          <h5 className="font-bold text-slate-900 text-[8px] uppercase tracking-wider border-b border-slate-100 pb-0.5 mb-1 bg-white">
                            Work Experience
                          </h5>
                          {SIMULATED_STEPS[activeDemoStep].previewData.experience.map((exp, i) => (
                            <div key={i} className="mb-1.5">
                              <div className="flex justify-between font-bold text-slate-800 text-[8px] leading-tight">
                                <span>
                                  {activeDemoStep === 1 && i === 0 ? typedFields[0] || exp.role : exp.role} @ {activeDemoStep === 1 && i === 0 ? typedFields[1] || exp.company : exp.company}
                                </span>
                                <span className="text-slate-400 font-normal text-[7px]">{exp.period}</span>
                              </div>
                              <p className="text-slate-500 mt-0.5 text-[7px] leading-relaxed line-clamp-2">{exp.desc}</p>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Skills Section */}
                      {SIMULATED_STEPS[activeDemoStep].previewData.skills.length > 0 && (
                        <div className="mt-2">
                          <h5 className="font-bold text-slate-900 text-[8px] uppercase tracking-wider border-b border-slate-100 pb-0.5 mb-1 bg-white">
                            Professional Skills
                          </h5>
                          <div className="flex flex-wrap gap-1">
                            {SIMULATED_STEPS[activeDemoStep].previewData.skills.map((skill, i) => (
                              <span key={i} className="bg-slate-100 text-slate-700 px-1.5 py-0.5 rounded text-[7px] font-medium leading-none">
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                </div>
              </div>
            </div>

            {/* Floating Widget 1: ATS SCORE BADGE */}
            <div 
              className="absolute -bottom-6 -left-4 md:-left-8 bg-slate-900/95 backdrop-blur-md border border-white/10 p-3 rounded-xl flex items-center gap-3 shadow-[0_12px_40px_rgba(16,185,129,0.15)] z-20 transition-all duration-300"
              style={{ 
                transform: isTiltHovered ? 'translateZ(55px) translateY(-5px)' : 'translateZ(0px) translateY(0px)',
                transition: 'transform 0.4s cubic-bezier(0.25, 1, 0.5, 1)'
              }}
            >
              <div className="relative w-8 h-8 flex items-center justify-center">
                <svg className="w-8 h-8 transform -rotate-90">
                  <circle
                    cx="16"
                    cy="16"
                    r="13"
                    className="stroke-slate-800"
                    strokeWidth="2.5"
                    fill="transparent"
                  />
                  <circle
                    cx="16"
                    cy="16"
                    r="13"
                    className="stroke-emerald-500 transition-all duration-1000"
                    strokeWidth="2.5"
                    fill="transparent"
                    strokeDasharray={81.6}
                    strokeDashoffset={81.6 - (81.6 * SIMULATED_STEPS[activeDemoStep].atsScore) / 100}
                  />
                </svg>
                <span className="absolute text-[8px] font-black text-white">{SIMULATED_STEPS[activeDemoStep].atsScore}%</span>
              </div>
              <div className="text-left">
                <span className="block text-[7px] text-slate-400 font-bold uppercase tracking-wider">ATS Score</span>
                <span className="block text-[9px] font-bold text-emerald-400">
                  {SIMULATED_STEPS[activeDemoStep].atsScore >= 95 ? "Highly Optimized" : "In Progress"}
                </span>
              </div>
            </div>

            {/* Floating Widget 2: HELPER TOOLTIP */}
            <div 
              className="absolute -top-6 -right-4 md:-right-8 bg-[#0F172A]/95 backdrop-blur-md border border-[#10B981]/30 p-2.5 rounded-xl max-w-[180px] shadow-[0_12px_40px_rgba(0,0,0,0.5)] z-20 flex gap-2 items-start transition-all duration-300 text-left"
              style={{ 
                transform: isTiltHovered ? 'translateZ(45px) translateY(5px)' : 'translateZ(0px) translateY(0px)',
                transition: 'transform 0.4s cubic-bezier(0.25, 1, 0.5, 1)'
              }}
            >
              <div className="shrink-0 text-emerald-400 mt-0.5">
                <Sparkles size={10} className="animate-pulse" />
              </div>
              <p className="text-[8px] text-slate-200 leading-normal font-medium">
                {SIMULATED_STEPS[activeDemoStep].assistantTip}
              </p>
            </div>

            {/* Side Glow behind mockup */}
            <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-4/5 h-24 bg-emerald-500/20 blur-[60px] rounded-full pointer-events-none" />
          </div>
        </motion.div>
      </section>

      {/* SECTION 2: WHY CHOOSE US (Light Theme) */}
      <section className="relative bg-slate-50 text-slate-900 py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-16">
            <h2 className="text-sm font-bold text-emerald-600 uppercase tracking-[0.25em] mb-3">Core Advantages</h2>
            <h3 className="text-3xl md:text-5xl font-black font-['Outfit'] tracking-tight">
              Why Candidates Choose <span className="font-light italic">NEXORA</span>
            </h3>
            <p className="text-slate-600 mt-4 text-sm md:text-base">
              A resume builder engineered to bypass recruitment filtration systems and grab hiring managers' attention.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: <Shield className="text-emerald-600" size={24} />,
                title: 'ATS Compliance Matching',
                desc: 'Every template is strictly formatted for high parser compatibility, ensuring your resume passes applicant tracking systems without layout breakage.'
              },
              {
                icon: <Layers className="text-[#0D9488]" size={24} />,
                title: 'Emerald/Slate Theme System',
                desc: 'Transition from outdated neon layouts to refined corporate-ready palettes. Edit font sizes, typography, and density custom to your industry.'
              },
              {
                icon: <Layout className="text-teal-600" size={24} />,
                title: 'Modular Layout Control',
                desc: 'Drag, drop, and rearrange section boxes freely on our visual canvas. Control section order and dynamic layouts instantly.'
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="bg-white p-8 rounded-2xl border border-slate-100 hover:shadow-xl hover:shadow-slate-200/50 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <h4 className="text-lg font-bold font-['Outfit'] mb-3 text-slate-800 flex items-center justify-between">
                  <span>{item.title}</span>
                  <ArrowUpRight size={14} className="text-slate-300 group-hover:text-emerald-500 transition-colors" />
                </h4>
                <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#08090a] py-24 px-6 md:px-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto space-y-12">
          
          {/* Top Header Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-6">
              <h2 className="text-xs font-bold text-emerald-500 uppercase tracking-[0.25em]">Premium Templates</h2>
              <h3 className="text-3xl md:text-5xl font-black font-['Outfit'] leading-tight">
                Designed For <span className="font-light italic text-[#10B981] bg-gradient-to-r from-[#10B981] to-[#0D9488] bg-clip-text text-transparent">Impact</span>
              </h3>
              <p className="text-slate-400 text-sm md:text-base leading-relaxed">
                Explore our layouts engineered to fit multiple seniority levels and diverse professional industries. Swap themes instantly, adjust density metrics, and control layout spacing on the fly.
              </p>
              
              {/* Category Filter Tabs & Browse Button */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <div className="flex flex-wrap gap-2">
                  {(['All', 'Premium', 'Normal'] as const).map(tab => (
                    <button
                      key={tab}
                      onClick={() => setTemplateFilter(tab)}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all border cursor-pointer ${
                        templateFilter === tab
                          ? 'bg-emerald-600 border-emerald-500 text-white shadow-lg shadow-emerald-500/20'
                          : 'bg-white/5 border-white/5 text-slate-400 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
                <button 
                  onClick={() => navigateTo('builder')}
                  className="inline-flex items-center gap-2 text-xs font-bold py-2 px-4 rounded-lg border border-white/10 hover:border-emerald-500/50 hover:bg-emerald-500/5 transition-all text-white cursor-pointer"
                >
                  <span>Browse All Layouts</span>
                  <ArrowUpRight size={14} className="text-[#10B981]" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white/5 border border-white/5 rounded-2xl p-6">
              <ul className="space-y-3.5">
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-emerald-500/10 flex items-center justify-center text-[#10B981] text-xs shrink-0 mt-0.5">✓</span>
                  <div>
                    <span className="block font-bold text-white text-sm">ATS-Compliant Structure</span>
                    <span className="block text-xs text-slate-400">Engineered with structured parsing in mind to bypass automated filters.</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-emerald-500/10 flex items-center justify-center text-[#10B981] text-xs shrink-0 mt-0.5">✓</span>
                  <div>
                    <span className="block font-bold text-white text-sm">Real-time Layout Control</span>
                    <span className="block text-xs text-slate-400">Instantly modify spacing, padding, font size, and color themes.</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-emerald-500/10 flex items-center justify-center text-[#10B981] text-xs shrink-0 mt-0.5">✓</span>
                  <div>
                    <span className="block font-bold text-white text-sm">A4 Auto-Fitting Canvas</span>
                    <span className="block text-xs text-slate-400">Dynamic line heights prevent text from overflowing to unwanted blank pages.</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Carousel Track Container */}
          <div 
            className="relative group"
            onMouseEnter={() => {
              setIsHovered(true);
              isHoveringRef.current = true;
            }}
            onMouseLeave={() => {
              setIsHovered(false);
              isHoveringRef.current = false;
            }}
          >
            <style dangerouslySetInnerHTML={{__html: `
              .no-scrollbar::-webkit-scrollbar {
                display: none;
              }
              .no-scrollbar {
                -ms-overflow-style: none;
                scrollbar-width: none;
              }
            `}} />

            {/* Left Scroll Button */}
            <button 
              onClick={() => scrollTemplates('left')}
              className={`absolute -left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-slate-900/80 backdrop-blur-md border border-white/10 text-white flex items-center justify-center hover:bg-emerald-600 hover:border-emerald-500 hover:scale-110 transition-all cursor-pointer shadow-xl shadow-black/40 ${isHovered ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
              aria-label="Previous templates"
            >
              <ChevronLeft size={22} />
            </button>

            {/* Right Scroll Button */}
            <button 
              onClick={() => scrollTemplates('right')}
              className={`absolute -right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-slate-900/80 backdrop-blur-md border border-white/10 text-white flex items-center justify-center hover:bg-emerald-600 hover:border-emerald-500 hover:scale-110 transition-all cursor-pointer shadow-xl shadow-black/40 ${isHovered ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
              aria-label="Next templates"
            >
              <ChevronRight size={22} />
            </button>

            {/* Scrollable Track */}
            <div 
              ref={templateScrollRef}
              className="flex gap-6 overflow-x-auto pb-8 pt-2 no-scrollbar"
            >
              {[
                ...TEMPLATES.filter(t => templateFilter === 'All' || t.category === templateFilter.toLowerCase()),
                ...TEMPLATES.filter(t => templateFilter === 'All' || t.category === templateFilter.toLowerCase()),
                ...TEMPLATES.filter(t => templateFilter === 'All' || t.category === templateFilter.toLowerCase())
              ].map((t, idx) => (
                <motion.div
                  key={`${t.id}-${idx}`}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => navigateTo('builder')}
                  className="snap-start shrink-0 w-[280px] sm:w-[320px] md:w-[300px] lg:w-[280px] group bg-white/5 border border-white/5 p-4 rounded-2xl hover:bg-white/10 hover:border-[#10B981]/30 transition-all cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    <div 
                      className="h-40 rounded-xl mb-4 relative overflow-hidden transition-all group-hover:scale-[1.02] bg-[#0c0e12] border border-white/5 flex flex-col p-3"
                    >
                      {/* Category Badge */}
                      <span className="absolute bottom-3 right-3 text-[9px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded text-white shadow-sm z-10" style={{ backgroundColor: t.accentColor }}>
                        {t.category}
                      </span>

                      {/* Wireframe Mockup */}
                      <div className="flex-1 bg-white rounded-lg p-2.5 overflow-hidden text-left relative shadow-inner">
                        {t.id === 'metro' && (
                          <div className="h-full flex flex-col">
                            <div className="h-4 bg-[#0F172A] rounded-sm mb-2 flex items-center px-1.5 justify-between">
                              <div className="h-1.5 w-12 bg-white rounded-sm" />
                              <div className="h-1 w-8 bg-white/40 rounded-sm" />
                            </div>
                            <div className="flex-grow grid grid-cols-2 gap-2">
                              <div className="space-y-1">
                                <div className="h-1.5 w-10 bg-slate-300 rounded-sm" />
                                <div className="h-1 w-full bg-slate-100 rounded-sm" />
                                <div className="h-1 w-5/6 bg-slate-100 rounded-sm" />
                              </div>
                              <div className="space-y-1">
                                <div className="h-1.5 w-10 bg-slate-300 rounded-sm" />
                                <div className="h-1 w-full bg-slate-100 rounded-sm" />
                                <div className="h-1 w-5/6 bg-slate-100 rounded-sm" />
                              </div>
                            </div>
                          </div>
                        )}

                        {t.id === 'aurora' && (
                          <div className="h-full flex gap-2">
                            <div className="w-1/3 bg-slate-100 rounded p-1 space-y-1 border-r border-slate-200">
                              <div className="w-4 h-4 rounded-full bg-slate-300 mx-auto" />
                              <div className="h-1 w-8 bg-slate-400 rounded-sm mx-auto" />
                              <div className="h-0.5 w-10 bg-slate-200 rounded-sm mx-auto" />
                            </div>
                            <div className="flex-grow space-y-2 pt-1">
                              <div className="h-2 w-16 bg-[#6366F1] rounded-sm" />
                              <div className="space-y-1">
                                <div className="h-1 w-full bg-slate-100 rounded-sm" />
                                <div className="h-1 w-5/6 bg-slate-100 rounded-sm" />
                              </div>
                            </div>
                          </div>
                        )}

                        {t.id === 'prestige' && (
                          <div className="h-full flex flex-col">
                            <div className="h-0.5 w-full bg-[#B8860B] mb-2" />
                            <div className="text-center space-y-1 mb-2">
                              <div className="h-2.5 w-20 bg-slate-900 rounded-sm mx-auto" />
                              <div className="h-1 w-14 bg-slate-400 rounded-sm mx-auto" />
                            </div>
                            <div className="flex-grow space-y-2">
                              <div className="h-1.5 w-16 bg-[#B8860B] rounded-sm" />
                              <div className="space-y-1">
                                <div className="h-1 w-full bg-slate-100 rounded-sm" />
                                <div className="h-1 w-11/12 bg-slate-100 rounded-sm" />
                              </div>
                            </div>
                          </div>
                        )}

                        {t.id === 'nexus' && (
                          <div className="h-full flex gap-2 bg-[#0F172A] -m-3 p-3">
                            <div className="w-1/3 bg-[#1E293B] rounded p-1 space-y-1.5 border-r border-cyan-500/20">
                              <div className="h-1.5 w-8 bg-cyan-400 rounded-sm" />
                              <div className="space-y-1">
                                <div className="h-0.5 w-full bg-slate-500 rounded-sm" />
                                <div className="h-0.5 w-4/5 bg-slate-500 rounded-sm" />
                              </div>
                            </div>
                            <div className="flex-grow space-y-2">
                              <div className="h-2 w-12 bg-white rounded-sm" />
                              <div className="space-y-1">
                                <div className="h-0.5 w-full bg-slate-600 rounded-sm" />
                                <div className="h-0.5 w-5/6 bg-slate-600 rounded-sm" />
                              </div>
                            </div>
                          </div>
                        )}

                        {t.id === 'horizon' && (
                          <div className="h-full flex gap-3">
                            <div className="w-1/4 flex flex-col justify-between py-1 border-r border-slate-100">
                              <div className="h-1.5 w-6 bg-[#0D9488] rounded-sm" />
                              <div className="h-1.5 w-6 bg-slate-300 rounded-sm" />
                              <div className="h-1.5 w-6 bg-slate-300 rounded-sm" />
                            </div>
                            <div className="flex-grow space-y-2 pt-1">
                              <div className="h-2 w-20 bg-slate-900 rounded-sm" />
                              <div className="space-y-1">
                                <div className="h-1 w-full bg-slate-100 rounded-sm" />
                                <div className="h-1 w-5/6 bg-slate-100 rounded-sm" />
                              </div>
                            </div>
                          </div>
                        )}

                        {t.id === 'vertex' && (
                          <div className="h-full flex gap-2">
                            <div className="w-[3px] bg-[#E11D48] rounded-full h-full" />
                            <div className="flex-grow space-y-2 pt-1">
                              <div className="h-2.5 w-24 bg-slate-900 rounded-sm" />
                              <div className="space-y-1">
                                <div className="h-1.5 w-12 bg-[#E11D48]/20 rounded-sm" />
                                <div className="h-1 w-full bg-slate-100 rounded-sm" />
                              </div>
                            </div>
                          </div>
                        )}

                        {t.id === 'catalyst' && (
                          <div className="h-full flex gap-2 pl-1">
                            <div className="relative w-2 flex flex-col items-center">
                              <div className="w-1.5 h-1.5 rounded-full bg-[#8B5CF6] mt-1.5" />
                              <div className="w-[1px] bg-slate-200 flex-1" />
                              <div className="w-1.5 h-1.5 rounded-full bg-[#8B5CF6] mb-1" />
                            </div>
                            <div className="flex-grow space-y-2 pt-0.5">
                              <div className="space-y-1">
                                <div className="h-2 w-14 bg-slate-950 rounded-sm" />
                                <div className="h-1 w-full bg-slate-100 rounded-sm" />
                              </div>
                              <div className="space-y-1">
                                <div className="h-2 w-16 bg-slate-950 rounded-sm" />
                                <div className="h-1 w-5/6 bg-slate-100 rounded-sm" />
                              </div>
                            </div>
                          </div>
                        )}

                        {t.id === 'ats-pro' && (
                          <div className="h-full flex flex-col space-y-2 pt-1">
                            <div className="border-b border-slate-200 pb-1">
                              <div className="h-2 w-24 bg-slate-950 rounded-sm" />
                              <div className="h-1 w-16 bg-slate-500 rounded-sm mt-1" />
                            </div>
                            <div className="space-y-1">
                              <div className="h-1.5 w-12 bg-slate-700 rounded-sm" />
                              <div className="h-1 w-full bg-slate-100 rounded-sm" />
                              <div className="h-1 w-full bg-slate-100 rounded-sm" />
                            </div>
                          </div>
                        )}

                        {t.id === 'executive' && (
                          <div className="h-full flex flex-col items-center pt-2">
                            <div className="h-2 w-28 bg-[#1E293B] rounded-sm mb-1" />
                            <div className="h-1 w-20 bg-slate-400 rounded-sm mb-2" />
                            <div className="w-full border-t border-slate-200 pt-1.5 flex gap-2">
                              <div className="w-1/2 space-y-1">
                                <div className="h-1 w-8 bg-slate-400 rounded-sm" />
                                <div className="h-1 w-full bg-slate-100 rounded-sm" />
                              </div>
                              <div className="w-1/2 space-y-1">
                                <div className="h-1 w-8 bg-slate-400 rounded-sm" />
                                <div className="h-1 w-full bg-slate-100 rounded-sm" />
                              </div>
                            </div>
                          </div>
                        )}

                        {t.id === 'creative-bold' && (
                          <div className="h-full flex">
                            <div className="w-[3px] bg-[#D97706] rounded-full h-full mr-2" />
                            <div className="flex-grow flex flex-col">
                              <div className="flex justify-between items-start mb-2">
                                <div>
                                  <div className="h-2.5 w-16 bg-[#0F172A] rounded-sm" />
                                  <div className="h-1 w-10 bg-slate-400 rounded-sm mt-0.5" />
                                </div>
                              </div>
                              <div className="flex-grow grid grid-cols-4 gap-2 border-t border-slate-100 pt-1.5">
                                <div className="col-span-1">
                                  <div className="h-1 w-full bg-[#D97706]/40 rounded-sm" />
                                </div>
                                <div className="col-span-3 space-y-1">
                                  <div className="h-1.5 w-12 bg-slate-800 rounded-sm" />
                                  <div className="h-1 w-full bg-slate-100 rounded-sm" />
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                    <h4 className="text-sm font-bold text-white group-hover:text-[#10B981] transition-colors">{t.name}</h4>
                    <p className="text-xs text-slate-400 mt-1 leading-snug">{t.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 4: THE 3-STEP TIMELINE PROCESS (Light Theme) */}
      <section className="bg-white text-slate-900 py-24 px-6 md:px-12 border-t border-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-16">
            <h2 className="text-sm font-bold text-emerald-600 uppercase tracking-[0.25em] mb-3">The Process</h2>
            <h3 className="text-3xl md:text-5xl font-black font-['Outfit'] tracking-tight">
              Create In <span className="font-light italic">Minutes</span>
            </h3>
            <p className="text-slate-600 mt-4 text-sm md:text-base">
              A simplified, wizard-driven timeline that ensures you leave no required field unfilled.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Step 1 */}
            <div className="relative p-6 rounded-2xl hover:bg-slate-50 transition-colors">
              <span className="absolute -top-4 left-6 text-7xl font-black text-slate-100 font-['Outfit'] select-none">01</span>
              <div className="relative z-10 space-y-3 pt-6">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-600">
                  <Zap size={18} />
                </div>
                <h4 className="text-lg font-bold font-['Outfit']">Guided Onboarding</h4>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Fill out your professional profile step-by-step with clear field prompts and robust inputs.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="relative p-6 rounded-2xl hover:bg-slate-50 transition-colors">
              <span className="absolute -top-4 left-6 text-7xl font-black text-slate-100 font-['Outfit'] select-none">02</span>
              <div className="relative z-10 space-y-3 pt-6">
                <div className="w-10 h-10 rounded-xl bg-teal-500/10 flex items-center justify-center text-teal-600">
                  <Layout size={18} />
                </div>
                <h4 className="text-lg font-bold font-['Outfit']">Drag & Customize</h4>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Arrange visual blocks freely. Swap spacing, typography, and density metrics instantly to make everything look cohesive.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="relative p-6 rounded-2xl hover:bg-slate-50 transition-colors">
              <span className="absolute -top-4 left-6 text-7xl font-black text-slate-100 font-['Outfit'] select-none">03</span>
              <div className="relative z-10 space-y-3 pt-6">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-600">
                  <Download size={18} />
                </div>
                <h4 className="text-lg font-bold font-['Outfit']">Fit to Page & Export</h4>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Hit the "Auto-Fit A4" button to eliminate trailing blank lines, check your ATS score, and export your PDF instantly.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: REAL-TIME COUNTER / TRUST BUILDER (Dark Theme) */}
      <section className="bg-[#08090a] py-20 px-6 md:px-12 border-t border-white/5">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-3 gap-8 justify-items-center">
          {[

            { value: 16, suffix: '', label: 'Dynamic Templates', icon: <Award size={16} className="text-teal-500" /> },
            { value: 98, suffix: '%', label: 'ATS Match Success', icon: <Trophy size={16} className="text-emerald-500" /> },
            { value: 3, suffix: 'min', label: 'Average Build Time', icon: <Zap size={16} className="text-teal-500" /> },
          ].map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="text-center bg-white/5 border border-white/5 rounded-2xl p-6 flex flex-col items-center justify-center"
            >
              <div className="mb-2 w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center">{s.icon}</div>
              <p className="text-2xl md:text-3xl font-black font-['Outfit'] text-white">
                <AnimatedCounter target={s.value} suffix={s.suffix} />
              </p>
              <p className="text-xs text-slate-400 mt-1.5 font-medium uppercase tracking-wider">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FAQ SECTION (Light Theme Split Layout) */}
      <section className="bg-slate-50 text-slate-900 py-24 px-6 md:px-12 border-t border-slate-200">
        <div className="max-w-7xl mx-auto lg:grid lg:grid-cols-5 lg:gap-12">
          
          <div className="lg:col-span-2 space-y-4 mb-12 lg:mb-0">
            <h2 className="text-xs font-bold text-emerald-600 uppercase tracking-[0.25em]">FAQ Panel</h2>
            <h3 className="text-3xl md:text-4xl font-black font-['Outfit']">
              Frequently Asked <span className="font-light italic">Questions</span>
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Find instant answers to questions regarding layout formatting, ATS compatibility, and A4 print options.
            </p>
          </div>

          <div className="lg:col-span-3 space-y-4">
            {[
              {
                q: 'How does the ATS score optimization work?',
                a: 'Our builder uses a parser evaluation simulator. It scores your content density, keyword frequency, and section layout formatting compared to target recruiter templates, giving you actionable recommendations to fix before exporting.'
              },
              {
                q: 'What is the benefit of the Auto-Fit to A4 tool?',
                a: 'Standard browsers often break single pages onto extra blank sheets. Our Auto-Fit algorithm detects these overflows and dynamically trims vertical padding and sizing metrics so your resume fits perfectly on single or exact pages.'
              },
              {
                q: 'Is my data persistent and secure?',
                a: 'Yes, your data is securely stored directly in your local browser cache, meaning only you have access to edit, duplicate, or delete it.'
              }
            ].map((faq, index) => (
              <div 
                key={index}
                className="bg-white rounded-xl border border-slate-100 overflow-hidden transition-all shadow-sm"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full flex items-center justify-between p-5 text-left font-bold text-slate-800 text-sm cursor-pointer hover:bg-slate-50/50"
                >
                  <span>{faq.q}</span>
                  <motion.div
                    animate={{ rotate: activeFaq === index ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronDown size={16} className="text-slate-400" />
                  </motion.div>
                </button>
                <AnimatePresence initial={false}>
                  {activeFaq === index && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: 'auto' }}
                      exit={{ height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="p-5 pt-0 border-t border-slate-50 text-xs md:text-sm text-slate-600 leading-relaxed bg-slate-50/20">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* FINAL CTA SECTION */}
      <section className="bg-[#08090a] py-24 px-6 md:px-12 text-center relative border-t border-white/5">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="relative z-10 max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-black font-['Outfit'] leading-tight mb-6">
            Ready to Build Your <span className="bg-gradient-to-r from-[#34D399] to-[#10B981] bg-clip-text text-transparent">Professional Resume?</span>
          </h2>
          <p className="text-slate-400 text-sm md:text-base max-w-lg mx-auto mb-10">
            Gain immediate access to premium layout templates and full Drag-and-Drop control. No login required.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 max-w-md mx-auto">
            <button 
              onClick={() => navigateTo('wizard')}
              className="py-3 px-8 rounded-full bg-gradient-to-r from-[#10B981] to-[#0D9488] text-white font-bold text-sm hover:shadow-xl hover:shadow-emerald-500/20 transition-all cursor-pointer"
            >
              Start Guided Wizard
            </button>
            <button 
              onClick={() => navigateTo('builder')}
              className="py-3 px-8 rounded-full bg-white/5 border border-white/10 text-slate-200 font-bold text-sm hover:bg-white/10 transition-all cursor-pointer"
            >
              Classic Editor
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#050607] border-t border-white/5 py-12 text-center text-slate-500 text-xs">
        <div className="max-w-7xl mx-auto px-6 space-y-4">
          <p className="tracking-wide">NEXORA - AI RESUME<span className="text-emerald-500 font-bold">BUILDER</span> | Built with precision for top candidates.</p>
          <p>© 2026 NEXORA - AI Resume Builder Platform. All rights reserved.</p>
          <p className="text-[10px] text-slate-600 mt-2 font-medium tracking-wide">
            Designed & Developed by <span className="text-emerald-500/80 hover:text-emerald-400 transition-colors font-bold">Het Bakori</span>
          </p>
        </div>
      </footer>

    </div>
  );
}
