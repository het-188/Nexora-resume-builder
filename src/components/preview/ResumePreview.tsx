import React, { memo, useMemo, useEffect, useState, useRef } from 'react';
import { ZoomIn, ZoomOut } from 'lucide-react';
import { useResume } from '@/context/ResumeContext';
import { MetroTemplate } from '@/templates/MetroTemplate';
import { AuroraTemplate } from '@/templates/AuroraTemplate';
import { PrestigeTemplate } from '@/templates/PrestigeTemplate';
import { NexusTemplate } from '@/templates/NexusTemplate';
import { HorizonTemplate } from '@/templates/HorizonTemplate';
import { VertexTemplate } from '@/templates/VertexTemplate';
import { CatalystTemplate } from '@/templates/CatalystTemplate';
import { AtsProTemplate } from '@/templates/AtsProTemplate';
import { ExecutiveTemplate } from '@/templates/ExecutiveTemplate';
import { CreativeBoldTemplate } from '@/templates/CreativeBoldTemplate';
import { LuminaTemplate } from '@/templates/LuminaTemplate';
import { PrismTemplate } from '@/templates/PrismTemplate';
import { ObsidianTemplate } from '@/templates/ObsidianTemplate';
import { SpectrumTemplate } from '@/templates/SpectrumTemplate';
import { ZenTemplate } from '@/templates/ZenTemplate';
import { ForgeTemplate } from '@/templates/ForgeTemplate';

const ne = (s?: string | null) => Boolean(s?.trim());

// Templates with dark-colored headers where h1 must stay white
const DARK_HEADER_TEMPLATES = ['prestige', 'vertex', 'prism', 'spectrum', 'forge'];
// Templates with fully dark backgrounds
const DARK_BG_TEMPLATES = ['nexus', 'obsidian'];

export const ResumePreview = memo(function ResumePreview() {
  const { resumeData, activeTemplate, themeConfig } = useResume();
  const [numPages, setNumPages] = useState(1);
  const [scale, setScale] = useState(1.0);
  const previewRef = useRef<HTMLDivElement>(null);
  const [panelLeft, setPanelLeft] = useState<number | null>(null);

  useEffect(() => {
    const updatePosition = () => {
      if (previewRef.current) {
        const rect = previewRef.current.getBoundingClientRect();
        setPanelLeft(rect.left + rect.width / 2);
      }
    };

    updatePosition();
    window.addEventListener('resize', updatePosition);
    window.addEventListener('scroll', updatePosition);
    
    let observer: ResizeObserver | null = null;
    if (previewRef.current && typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(updatePosition);
      observer.observe(previewRef.current);
    }

    return () => {
      window.removeEventListener('resize', updatePosition);
      window.removeEventListener('scroll', updatePosition);
      if (observer) observer.disconnect();
    };
  }, []);

  // Filter out completely empty placeholder items | fixes ALL templates at once
  const cleanData = useMemo(() => {
    let order = resumeData.sectionOrder || [];
    if (order.length === 0) {
      order = ['summary', 'experience', 'education', 'projects', 'skills', 'certifications', 'languages', 'achievements', 'references', 'customSections'];
    }
    if (resumeData.personal.summary && !order.includes('summary')) {
      order = ['summary', ...order];
    }
    return {
      ...resumeData,
      sectionOrder: order,
      experience:     resumeData.experience.filter(e => ne(e.role) || ne(e.company)),
      education:      resumeData.education.filter(e => ne(e.institution) || ne(e.degree)),
      skills:         resumeData.skills.filter(s => ne(s.name)),
      languages:      resumeData.languages.filter(l => ne(l.language)),
      projects:       resumeData.projects.filter(p => ne(p.name)),
      certifications: resumeData.certifications.filter(c => ne(c.name)),
      achievements:   resumeData.achievements.filter(a => ne(a.title)),
      references:     resumeData.references.filter(r => ne(r.name)),
      customSections: resumeData.customSections
        .filter(cs => ne(cs.title))
        .map(cs => ({ ...cs, items: cs.items.filter(i => ne(i)) })),
    };
  }, [resumeData]);

  useEffect(() => {
    const clearStyles = () => {
      const previewEl = document.getElementById('resume-preview-content');
      if (!previewEl) return;
      const elements = Array.from(previewEl.querySelectorAll('[data-stretched="true"]')) as HTMLElement[];
      elements.forEach(el => {
        if (el.hasAttribute('data-orig-margin')) {
          el.style.marginBottom = el.getAttribute('data-orig-margin') || '';
          el.removeAttribute('data-orig-margin');
        }
        el.removeAttribute('data-stretched');
      });
    };

    const previewEl = document.getElementById('resume-preview-content');
    if (!previewEl) return;

    const timer = setTimeout(() => {
      const root = previewEl.firstElementChild as HTMLElement;
      if (!root) return;

      // 1. Temporarily clear minHeight to measure natural content height
      const oldMinHeight = root.style.minHeight;
      root.style.minHeight = '0px';

      const h2s = Array.from(root.getElementsByTagName('h2'));
      const parentContainers = new Set<HTMLElement>();
      h2s.forEach(h2 => {
        const section = h2.parentElement;
        if (section && section.parentElement) {
          parentContainers.add(section.parentElement);
        }
      });

      // Clear layout stretching styles before measuring height
      parentContainers.forEach(container => {
        const children = Array.from(container.children) as HTMLElement[];
        children.forEach(child => {
          if (child.hasAttribute('data-orig-margin')) {
            child.style.marginBottom = child.getAttribute('data-orig-margin') || '';
          }
        });
      });

      const naturalHeight = root.scrollHeight;
      root.style.minHeight = oldMinHeight;

      // 2. Compute dynamic A4 pages needed (1122px height per page)
      const calculatedPages = Math.max(1, Math.ceil(naturalHeight / 1122));
      setNumPages(calculatedPages);

      const targetTotalHeight = calculatedPages * 1122;
      root.style.minHeight = `${targetTotalHeight}px`;

      // 3. Spacing distribution
      if (!themeConfig.stretchToFit) return;

      parentContainers.forEach(container => {
        const parent = container.parentElement;
        if (!parent) return;

        const parentStyle = window.getComputedStyle(parent);
        const paddingTop = parseFloat(parentStyle.paddingTop) || 0;
        const paddingBottom = parseFloat(parentStyle.paddingBottom) || 0;
        
        const parentFlexDirection = parentStyle.flexDirection || 'row';
        const parentDisplay = parentStyle.display || 'block';
        const isSideBySide = parentDisplay.includes('flex') && parentFlexDirection.includes('row');

        let availableHeight = parent.clientHeight - paddingTop - paddingBottom;
        
        const siblings = Array.from(parent.children) as HTMLElement[];
        siblings.forEach(sib => {
          if (sib !== container && !isSideBySide) {
            availableHeight -= sib.offsetHeight;
            const style = window.getComputedStyle(sib);
            availableHeight -= (parseFloat(style.marginTop) || 0) + (parseFloat(style.marginBottom) || 0);
          }
        });

        const children = Array.from(container.children) as HTMLElement[];
        if (children.length === 0) return;

        const sectionChildren = children.filter(child => child.querySelector('h2') !== null);
        if (sectionChildren.length === 0) return;

        // Calculate natural height of all elements inside container (sections + headers)
        let totalChildrenHeight = 0;
        children.forEach(child => {
          const style = window.getComputedStyle(child);
          const marginTop = parseFloat(style.marginTop) || 0;
          const marginBottom = parseFloat(style.marginBottom) || 0;
          totalChildrenHeight += child.offsetHeight + marginTop + marginBottom;
        });

        const extraSpace = availableHeight - totalChildrenHeight;

        if (extraSpace > 0) {
          const count = sectionChildren.length;
          const additionalMargin = count > 1 ? extraSpace / (count - 1) : extraSpace;

          sectionChildren.forEach((child, index) => {
            if (index === count - 1 && count > 1) {
              return; // Avoid pushing margin-bottom on the very last section to prevent page break
            }
            if (!child.hasAttribute('data-orig-margin')) {
              child.setAttribute('data-orig-margin', child.style.marginBottom || '0px');
            }
            const currentMargin = parseFloat(child.getAttribute('data-orig-margin') || '0');
            child.style.marginBottom = `${currentMargin + additionalMargin}px`;
            child.setAttribute('data-stretched', 'true');
          });
        }
      });
    }, 120);

    return () => {
      clearTimeout(timer);
      clearStyles();
    };
  }, [cleanData, activeTemplate, themeConfig.stretchToFit]);


  const renderTemplate = () => {
    switch (activeTemplate) {
      case 'metro':         return <MetroTemplate data={cleanData} />;
      case 'aurora':        return <AuroraTemplate data={cleanData} />;
      case 'prestige':      return <PrestigeTemplate data={cleanData} />;
      case 'nexus':         return <NexusTemplate data={cleanData} />;
      case 'horizon':       return <HorizonTemplate data={cleanData} />;
      case 'vertex':        return <VertexTemplate data={cleanData} />;
      case 'catalyst':      return <CatalystTemplate data={cleanData} />;
      case 'ats-pro':       return <AtsProTemplate data={cleanData} />;
      case 'executive':     return <ExecutiveTemplate data={cleanData} />;
      case 'creative-bold': return <CreativeBoldTemplate data={cleanData} />;
      case 'lumina':        return <LuminaTemplate data={cleanData} />;
      case 'prism':         return <PrismTemplate data={cleanData} />;
      case 'obsidian':      return <ObsidianTemplate data={cleanData} />;
      case 'spectrum':      return <SpectrumTemplate data={cleanData} />;
      case 'zen':           return <ZenTemplate data={cleanData} />;
      case 'forge':         return <ForgeTemplate data={cleanData} />;
      default:              return <MetroTemplate data={cleanData} />;
    }
  };

  const isDarkBg     = DARK_BG_TEMPLATES.includes(activeTemplate);
  const isDarkHeader = DARK_HEADER_TEMPLATES.includes(activeTemplate);

  // Resolved color values
  const nameColor    = themeConfig.nameColor    || themeConfig.headingColor || '#0F172A';
  const sectionColor = themeConfig.sectionColor || themeConfig.headingColor || '#0F172A';
  const bodyColor    = themeConfig.fontColor    || '#374151';

  // Helper to convert hex to rgb for browser-specific stylesheet exclusions
  const hexToRgb = (hexColor: string) => {
    const shorthandRegex = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;
    const fullHex = hexColor.replace(shorthandRegex, (_, r, g, b) => r + r + g + g + b + b);
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(fullHex);
    return result ? `rgb(${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)})` : '';
  };

  const accent = themeConfig.accentColor;
  const rgb = hexToRgb(accent);
  const rgbNoSpace = rgb.replace(/\s+/g, '');  // Exclude accent-colored, white, or light gray elements from body color overrides
  const excludeSelector = `[style*="color"]:not([style*="${accent}"]):not([style*="${accent.toLowerCase()}"]):not([style*="${rgb}"]):not([style*="${rgbNoSpace}"]):not([style*="#fff"]):not([style*="#FFF"]):not([style*="#ffffff"]):not([style*="#FFFFFF"]):not([style*="rgb(255"]):not([style*="white"]):not([style*="rgba(255"]):not([style*="transparent"])`;

  const contentScale = themeConfig.contentScale || 1.0;

  return (
    <div ref={previewRef} className="w-full h-full flex flex-col items-center justify-start overflow-hidden relative bg-[#0F172A]/5 select-none">
      <style>{`
        /* ── Force template root to fill full A4 height and apply content scale ── */
        #resume-preview-content > div:first-child {
          zoom: ${contentScale} !important;
          width: ${794 / contentScale}px !important;
          max-width: ${794 / contentScale}px !important;
          min-height: ${(numPages * 1122) / contentScale}px !important;
          box-sizing: border-box !important;
        }

        /* ── Font family & fallback text color ── */
        #resume-preview-content {
          font-family: ${themeConfig.fontFamily} !important;
          color: ${bodyColor} !important;
        }

        ${!isDarkBg ? `
        /* ── Candidate name (h1) ── */
        ${!isDarkHeader ? `
        #resume-preview-content h1 {
          color: ${nameColor} !important;
        }` : ''}

        /* ── Section headings (h2) ── */
        #resume-preview-content h2 {
          color: ${sectionColor} !important;
        }

        /* ── Body text (p, li, span, h3, h4, a) ── */
        #resume-preview-content p${excludeSelector},
        #resume-preview-content li${excludeSelector},
        #resume-preview-content span${excludeSelector},
        #resume-preview-content h3${excludeSelector},
        #resume-preview-content h4${excludeSelector},
        #resume-preview-content a${excludeSelector} {
          color: ${bodyColor} !important;
        }
        ` : ''}

        /* ── PDF export overrides ── */
        .is-pdf-exporting #resume-preview-content {
          border: none !important;
          box-shadow: none !important;
          transform: none !important;
        }

        .is-pdf-exporting #resume-preview-content > div:first-child {
          min-height: ${(numPages * 1122) / contentScale}px !important;
          height: ${(numPages * 1122) / contentScale}px !important;
        }

        .is-pdf-exporting #resume-preview-content .absolute {
          display: none !important;
        }
      `}</style>

      {/* Scrollable preview viewport */}
      <div className="w-full flex-1 overflow-auto flex items-start justify-center p-6 min-h-0">
        <div 
          style={{ 
            width: `${794 * scale}px`, 
            height: `${numPages * 1122 * scale}px`,
            position: 'relative',
            flexShrink: 0
          }}
        >
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: 0,
              transform: `translateX(-50%) scale(${scale})`,
              transformOrigin: 'top center',
              width: '794px',
              height: `${numPages * 1122}px`,
              transition: 'transform 0.15s ease-out'
            }}
          >
            <div
              id="resume-preview-content"
              className="w-full h-full bg-white shadow-[0_8px_48px_rgba(0,0,0,0.12)] border border-[#E2E8F0] relative"
            >
              {renderTemplate()}
              
              {/* Page Break Markers */}
              {Array.from({ length: numPages - 1 }).map((_, i) => (
                <div
                  key={i}
                  className="absolute left-0 right-0 border-b-2 border-dashed border-red-400/60 pointer-events-none z-30 flex items-center justify-center"
                  style={{ top: `${(i + 1) * 1122}px` }}
                >
                  <span className="bg-red-50 text-red-600 text-[9px] font-bold px-2 py-0.5 rounded-full border border-red-200 shadow-sm -translate-y-1/2 select-none uppercase tracking-wider">
                    Page Break ({i + 1} ➔ {i + 2})
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Floating Zoom Control Panel */}
      <div 
        style={{
          position: 'fixed',
          bottom: '24px',
          left: panelLeft !== null ? `${panelLeft}px` : '50%',
          transform: 'translateX(-50%)',
          zIndex: 40
        }}
        className="bg-slate-900/90 backdrop-blur-md border border-slate-800 rounded-full px-4 py-2 flex items-center gap-3 shadow-xl select-none"
      >
        <button 
          onClick={() => setScale(s => Math.max(0.5, s - 0.1))}
          className="text-slate-400 hover:text-white p-1.5 rounded-full hover:bg-slate-800 transition-colors cursor-pointer"
          title="Zoom Out"
        >
          <ZoomOut size={15} />
        </button>
        
        <span className="text-[11px] font-mono font-bold text-slate-300 w-10 text-center shrink-0 select-none">
          {Math.round(scale * 100)}%
        </span>
        
        <button 
          onClick={() => setScale(s => Math.min(2.0, s + 0.1))}
          className="text-slate-400 hover:text-white p-1.5 rounded-full hover:bg-slate-800 transition-colors cursor-pointer"
          title="Zoom In"
        >
          <ZoomIn size={15} />
        </button>
        
        <div className="w-px h-3 bg-slate-800 shrink-0" />
        
        <button 
          onClick={() => setScale(1.0)}
          className="text-[10px] font-semibold text-[#818CF8] hover:text-[#6366F1] px-1 cursor-pointer shrink-0"
        >
          Reset
        </button>
      </div>
    </div>
  );
});

