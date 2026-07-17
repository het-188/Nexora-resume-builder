export type TemplateId = 'metro' | 'aurora' | 'prestige' | 'nexus' | 'horizon' | 'vertex' | 'catalyst' | 'ats-pro' | 'executive' | 'creative-bold' | 'lumina' | 'prism' | 'obsidian' | 'spectrum' | 'zen' | 'forge';

export interface TemplateConfig {
  id: TemplateId;
  name: string;
  description: string;
  accentColor: string;
  category: 'premium' | 'normal';
}

export interface ThemeConfig {
  accentColor: string;
  fontFamily: string;
  fontSize: 'compact' | 'comfortable' | 'spacious';
  spacing: 'tight' | 'normal' | 'relaxed';
  fontColor?: string;      // body paragraph text
  headingColor?: string;   // fallback for name/heading/section
  nameColor?: string;      // candidate name specifically
  sectionColor?: string;   // section heading titles (h2)
  itemColor?: string;      // job title / degree title per entry
  paperSize?: 'A4' | 'A3';
  stretchToFit?: boolean;
  contentScale?: number;
}

export const DEFAULT_THEME: ThemeConfig = {
  accentColor: '#10B981',
  fontFamily: 'Inter',
  fontSize: 'comfortable',
  spacing: 'normal',
  fontColor: '#374151',
  headingColor: '#0F172A',
  paperSize: 'A4',
  stretchToFit: false,
  contentScale: 1.0,
};

export const TEMPLATES: TemplateConfig[] = [
  {
    id: 'metro',
    name: 'Swiss Precision',
    description: 'Dark sidebar, hairline rules, progress bar skills | Swiss grid inspired',
    accentColor: '#0F172A',
    category: 'normal',
  },
  {
    id: 'aurora',
    name: 'Silicon Valley',
    description: 'Stripe-inspired editorial, date-left two-column layout, tag chips',
    accentColor: '#6366F1',
    category: 'normal',
  },
  {
    id: 'prestige',
    name: 'Luxury Gold',
    description: 'Dark navy header, gold accent gradient rule, off-white premium body',
    accentColor: '#B8860B',
    category: 'premium',
  },
  {
    id: 'nexus',
    name: 'Dark Pro',
    description: 'GitHub-dark background, neon glowing accent, tech-forward cards',
    accentColor: '#06B6D4',
    category: 'normal',
  },
  {
    id: 'horizon',
    name: 'Nordic Minimal',
    description: 'Pure white, maximum whitespace, light-weight typography, hairline rules',
    accentColor: '#0D9488',
    category: 'normal',
  },
  {
    id: 'vertex',
    name: 'Corporate Bold',
    description: 'Solid section header bars, dark banner header, accent chip skills',
    accentColor: '#E11D48',
    category: 'normal',
  },
  {
    id: 'catalyst',
    name: 'Timeline Flow',
    description: 'Vertical dot timeline, right sidebar, accent-top project cards',
    accentColor: '#8B5CF6',
    category: 'premium',
  },
  {
    id: 'ats-pro',
    name: 'ATS Clean',
    description: 'Zero decoration, machine-readable, pipe-delimited skills, max density',
    accentColor: '#059669',
    category: 'normal',
  },
  {
    id: 'executive',
    name: 'Executive Elite',
    description: 'Centered monogram, double-rule dividers, small-caps headings, authority',
    accentColor: '#1E293B',
    category: 'premium',
  },
  {
    id: 'creative-bold',
    name: 'Designer Portfolio',
    description: '35% solid accent column, white skill chips, bordered project cards',
    accentColor: '#D97706',
    category: 'normal',
  },
  // ── NEW PREMIUM COLLECTION ──────────────────────────────────────────────
  {
    id: 'lumina',
    name: 'Apple Minimal',
    description: 'Centered layout, circular photo, accent timeline, ultra-clean Apple-style',
    accentColor: '#0EA5E9',
    category: 'normal',
  },
  {
    id: 'prism',
    name: 'Startup Modern',
    description: 'Bold split header, dot section markers, card experience, energetic startup feel',
    accentColor: '#10B981',
    category: 'premium',
  },
  {
    id: 'obsidian',
    name: 'Premium Black',
    description: 'Near-black luxury bg, gradient accent skill bars, gold detail cards',
    accentColor: '#F59E0B',
    category: 'premium',
  },
  {
    id: 'spectrum',
    name: 'Dual Column',
    description: 'Dark summary header, true two-column body, experience left / details right',
    accentColor: '#6366F1',
    category: 'normal',
  },
  {
    id: 'zen',
    name: 'Scandinavian',
    description: 'Diamond geometric section markers, label-left grid, airy off-white',
    accentColor: '#0D9488',
    category: 'premium',
  },
  {
    id: 'forge',
    name: 'Engineering Pro',
    description: 'Monospace code aesthetic, block skill bars, dark header, tech-forward',
    accentColor: '#8B5CF6',
    category: 'normal',
  },
];

