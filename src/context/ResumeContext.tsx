import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  useRef,
  type ReactNode,
} from 'react';
import type { ResumeData } from '@/types/resume';
import type { TemplateId, ThemeConfig } from '@/types/template';
import { DEFAULT_RESUME, DEMO_RESUME } from '@/types/resume';
import { DEFAULT_THEME, TEMPLATES } from '@/types/template';
import { computeAtsScore, type AtsResult } from '@/utils/atsAnalyzer';

const STORAGE_KEY = 'resumecraft_data';
const RESUMES_KEY = 'resumecraft_resumes';
const THEME_KEY = 'resumecraft_theme';
const SAVE_DELAY = 2000;

export type AppPage = 'landing' | 'wizard' | 'builder' | 'drag-builder';

interface SavedResume {
  id: string;
  name: string;
  data: ResumeData;
  template: TemplateId;
  updatedAt: number;
}

interface ResumeContextValue {
  resumeData: ResumeData;
  updateResumeData: (updater: (prev: ResumeData) => ResumeData) => void;
  activeTemplate: TemplateId;
  setActiveTemplate: (id: TemplateId) => void;
  selectTemplate: (id: TemplateId) => void;  // resets colors to template defaults
  darkMode: boolean;
  toggleDarkMode: () => void;
  saveStatus: 'idle' | 'saving' | 'saved';
  atsResult: AtsResult;
  completionPercent: number;
  exportJson: () => void;
  importJson: (file: File) => Promise<void>;
  resetData: () => void;
  loadDemoData: () => void;
  // Navigation
  currentPage: AppPage;
  navigateTo: (page: AppPage) => void;
  // Theme
  themeConfig: ThemeConfig;
  updateTheme: (config: Partial<ThemeConfig>) => void;
  resetTheme: () => void;
  // Multi-resume
  savedResumes: SavedResume[];
  activeResumeId: string | null;
  createResume: (name: string) => void;
  switchResume: (id: string) => void;
  deleteResume: (id: string) => void;
  renameResume: (id: string, name: string) => void;
  duplicateResume: (id: string) => void;
}

const ResumeContext = createContext<ResumeContextValue | null>(null);

function computeCompletion(data: ResumeData): number {
  let filled = 0;
  const total = 10;
  const p = data.personal;
  if (p.fullName) filled++;
  if (p.email) filled++;
  if (p.professionalTitle) filled++;
  if (p.summary) filled++;
  if (data.education.length > 0) filled++;
  if (data.experience.length > 0) filled++;
  if (data.skills.length > 0) filled++;
  if (data.projects.length > 0) filled++;
  if (data.certifications.length > 0) filled++;
  if (p.linkedin || p.github || p.portfolio) filled++;
  return Math.round((filled / total) * 100);
}

function loadFromStorage(): ResumeData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return { ...DEFAULT_RESUME, ...JSON.parse(raw) };
  } catch { /* ignore */ }
  return DEFAULT_RESUME;
}

function loadResumes(): SavedResume[] {
  try {
    const raw = localStorage.getItem(RESUMES_KEY);
    if (raw) return JSON.parse(raw);
  } catch { /* ignore */ }
  return [];
}

function loadTheme(): ThemeConfig {
  try {
    const raw = localStorage.getItem(THEME_KEY);
    if (raw) return { ...DEFAULT_THEME, ...JSON.parse(raw) };
  } catch { /* ignore */ }
  return DEFAULT_THEME;
}

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
}

export function ResumeProvider({ children }: { children: ReactNode }) {
  const [resumeData, setResumeData] = useState<ResumeData>(loadFromStorage);
  const [activeTemplate, setActiveTemplate] = useState<TemplateId>('metro');
  const [darkMode, setDarkMode] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle');
  const [currentPage, setCurrentPage] = useState<AppPage>('landing');
  const [themeConfig, setThemeConfig] = useState<ThemeConfig>(loadTheme);
  const [savedResumes, setSavedResumes] = useState<SavedResume[]>(loadResumes);
  const [activeResumeId, setActiveResumeId] = useState<string | null>(null);

  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Auto-save with debounce
  useEffect(() => {
    if (saveTimer.current) clearTimeout(saveTimer.current);
    setSaveStatus('saving');
    saveTimer.current = setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(resumeData));
        // Also update the active resume in savedResumes
        if (activeResumeId) {
          setSavedResumes(prev => {
            const updated = prev.map(r =>
              r.id === activeResumeId
                ? { ...r, data: resumeData, template: activeTemplate, updatedAt: Date.now() }
                : r
            );
            localStorage.setItem(RESUMES_KEY, JSON.stringify(updated));
            return updated;
          });
        }
        setSaveStatus('saved');
        setTimeout(() => setSaveStatus('idle'), 2000);
      } catch { setSaveStatus('idle'); }
    }, SAVE_DELAY);
    return () => { if (saveTimer.current) clearTimeout(saveTimer.current); };
  }, [resumeData, activeResumeId, activeTemplate]);

  // Dark mode
  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  // Save theme
  useEffect(() => {
    localStorage.setItem(THEME_KEY, JSON.stringify(themeConfig));
  }, [themeConfig]);

  const updateResumeData = useCallback((updater: (prev: ResumeData) => ResumeData) => {
    setResumeData(prev => updater(prev));
  }, []);

  const toggleDarkMode = useCallback(() => setDarkMode(d => !d), []);

  const navigateTo = useCallback((page: AppPage) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  }, []);

  const updateTheme = useCallback((config: Partial<ThemeConfig>) => {
    setThemeConfig(prev => ({ ...prev, ...config }));
  }, []);

  const resetTheme = useCallback(() => {
    setThemeConfig(DEFAULT_THEME);
  }, []);

  // Select template AND reset all user colors to that template's defaults
  const selectTemplate = useCallback((id: TemplateId) => {
    const tpl = TEMPLATES.find(t => t.id === id);
    setActiveTemplate(id);
    setThemeConfig({
      ...DEFAULT_THEME,
      accentColor: tpl?.accentColor ?? DEFAULT_THEME.accentColor,
    });
  }, []);


  const exportJson = useCallback(() => {
    const blob = new Blob([JSON.stringify(resumeData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `resume-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [resumeData]);

  const importJson = useCallback(async (file: File) => {
    const text = await file.text();
    const parsed = JSON.parse(text) as ResumeData;
    setResumeData({ ...DEFAULT_RESUME, ...parsed });
  }, []);

  const resetData = useCallback(() => {
    setResumeData(DEFAULT_RESUME);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  const loadDemoData = useCallback(() => {
    // Generate new unique IDs for list items to prevent DnD key collisions
    const data: ResumeData = {
      ...DEMO_RESUME,
      education: DEMO_RESUME.education.map(e => ({ ...e, id: generateId() })),
      experience: DEMO_RESUME.experience.map(e => ({ ...e, id: generateId() })),
      projects: DEMO_RESUME.projects.map(p => ({ ...p, id: generateId() })),
      skills: DEMO_RESUME.skills.map(s => ({ ...s, id: generateId() })),
      certifications: DEMO_RESUME.certifications.map(c => ({ ...c, id: generateId() })),
      languages: DEMO_RESUME.languages.map(l => ({ ...l, id: generateId() })),
      achievements: DEMO_RESUME.achievements.map(a => ({ ...a, id: generateId() })),
    };
    setResumeData(data);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, []);

  // Multi-resume
  const createResume = useCallback((name: string) => {
    const newResume: SavedResume = {
      id: generateId(),
      name,
      data: DEFAULT_RESUME,
      template: 'metro',
      updatedAt: Date.now(),
    };
    setSavedResumes(prev => {
      const updated = [...prev, newResume];
      localStorage.setItem(RESUMES_KEY, JSON.stringify(updated));
      return updated;
    });
    setActiveResumeId(newResume.id);
    setResumeData(DEFAULT_RESUME);
    setActiveTemplate('metro');
  }, []);

  const switchResume = useCallback((id: string) => {
    const resume = savedResumes.find(r => r.id === id);
    if (resume) {
      setActiveResumeId(id);
      setResumeData(resume.data);
      setActiveTemplate(resume.template);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(resume.data));
    }
  }, [savedResumes]);

  const deleteResume = useCallback((id: string) => {
    setSavedResumes(prev => {
      const updated = prev.filter(r => r.id !== id);
      localStorage.setItem(RESUMES_KEY, JSON.stringify(updated));
      return updated;
    });
    if (activeResumeId === id) {
      setActiveResumeId(null);
      setResumeData(DEFAULT_RESUME);
    }
  }, [activeResumeId]);

  const renameResume = useCallback((id: string, name: string) => {
    setSavedResumes(prev => {
      const updated = prev.map(r => r.id === id ? { ...r, name } : r);
      localStorage.setItem(RESUMES_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const duplicateResume = useCallback((id: string) => {
    const resume = savedResumes.find(r => r.id === id);
    if (resume) {
      const dup: SavedResume = {
        id: generateId(),
        name: `${resume.name} (Copy)`,
        data: { ...resume.data },
        template: resume.template,
        updatedAt: Date.now(),
      };
      setSavedResumes(prev => {
        const updated = [...prev, dup];
        localStorage.setItem(RESUMES_KEY, JSON.stringify(updated));
        return updated;
      });
    }
  }, [savedResumes]);

  const atsResult = computeAtsScore(resumeData);
  const completionPercent = computeCompletion(resumeData);

  return (
    <ResumeContext.Provider value={{
      resumeData,
      updateResumeData,
      activeTemplate,
      setActiveTemplate,
      selectTemplate,
      darkMode,
      toggleDarkMode,
      saveStatus,
      atsResult,
      completionPercent,
      exportJson,
      importJson,
      resetData,
      loadDemoData,
      currentPage,
      navigateTo,
      themeConfig,
      updateTheme,
      resetTheme,
      savedResumes,
      activeResumeId,
      createResume,
      switchResume,
      deleteResume,
      renameResume,
      duplicateResume,
    }}>
      {children}
    </ResumeContext.Provider>
  );
}

export function useResume(): ResumeContextValue {
  const ctx = useContext(ResumeContext);
  if (!ctx) throw new Error('useResume must be used within ResumeProvider');
  return ctx;
}
