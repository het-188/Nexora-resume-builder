import React from 'react';
import {
  User, GraduationCap, Briefcase, FolderOpen, Zap, Award,
  Globe, Trophy, Users, PlusCircle, BookOpen
} from 'lucide-react';
import { Accordion } from '@/components/ui/Accordion';
import { Badge } from '@/components/ui/SkillChip';
import { ProgressRing } from '@/components/ui/ProgressRing';
import { PersonalInfoSection } from './sections/PersonalInfo';
import { EducationSection } from './sections/Education';
import { ExperienceSection } from './sections/Experience';
import { ProjectsSection } from './sections/Projects';
import { SkillsSection } from './sections/Skills';
import { CertificationsSection } from './sections/Certifications';
import { LanguagesSection } from './sections/Languages';
import { AchievementsSection } from './sections/Achievements';
import { ReferencesSection } from './sections/References';
import { CustomSectionPanel } from './sections/CustomSection';
import { useResume } from '@/context/ResumeContext';

interface SectionMeta {
  id: string;
  title: string;
  icon: React.ReactNode;
  component: React.ReactNode;
  count?: number;
  defaultOpen?: boolean;
}

export function FormPanel() {
  const { resumeData, completionPercent } = useResume();
  const { personal, education, experience, projects, skills, certifications, languages, achievements, references, customSections } = resumeData;

  const sections: SectionMeta[] = [
    {
      id: 'personal',
      title: 'Personal Information',
      icon: <User size={16} />,
      component: <PersonalInfoSection />,
      defaultOpen: true,
    },
    {
      id: 'education',
      title: 'Education',
      icon: <GraduationCap size={16} />,
      component: <EducationSection />,
      count: education.length,
    },
    {
      id: 'experience',
      title: 'Work Experience',
      icon: <Briefcase size={16} />,
      component: <ExperienceSection />,
      count: experience.length,
    },
    {
      id: 'projects',
      title: 'Projects',
      icon: <FolderOpen size={16} />,
      component: <ProjectsSection />,
      count: projects.length,
    },
    {
      id: 'skills',
      title: 'Skills',
      icon: <Zap size={16} />,
      component: <SkillsSection />,
      count: skills.length,
    },
    {
      id: 'certifications',
      title: 'Certifications',
      icon: <Award size={16} />,
      component: <CertificationsSection />,
      count: certifications.length,
    },
    {
      id: 'languages',
      title: 'Languages',
      icon: <Globe size={16} />,
      component: <LanguagesSection />,
      count: languages.length,
    },
    {
      id: 'achievements',
      title: 'Achievements',
      icon: <Trophy size={16} />,
      component: <AchievementsSection />,
      count: achievements.length,
    },
    {
      id: 'references',
      title: 'References',
      icon: <Users size={16} />,
      component: <ReferencesSection />,
      count: references.length,
    },
    {
      id: 'custom',
      title: 'Custom Sections',
      icon: <PlusCircle size={16} />,
      component: <CustomSectionPanel />,
      count: customSections.length,
    },
  ];

  const getCompletionColor = (pct: number) => {
    if (pct >= 80) return '#10B981';
    if (pct >= 50) return '#F59E0B';
    return '#2563EB';
  };

  return (
    <div className="flex flex-col gap-0">
      {/* Completion header */}
      <div className="sticky top-[72px] z-30 bg-[#FAFAFA] dark:bg-[#0F172A] border-b border-[#E5E7EB] dark:border-[#1E293B] px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[13px] font-semibold text-[#111827] dark:text-[#F1F5F9]">Profile Completion</p>
            <p className="text-[12px] text-[#9CA3AF] mt-0.5">
              {completionPercent < 50 ? 'Keep adding information' : completionPercent < 80 ? 'Almost there!' : 'Great profile!'}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex-1 h-1.5 bg-[#E5E7EB] dark:bg-[#334155] rounded-full overflow-hidden w-32">
              <div
                className="h-full rounded-full transition-all duration-700"
                style={{ width: `${completionPercent}%`, backgroundColor: getCompletionColor(completionPercent) }}
              />
            </div>
            <ProgressRing
              value={completionPercent}
              size={48}
              strokeWidth={4}
              color={getCompletionColor(completionPercent)}
              trackColor="#E5E7EB"
              label={`${completionPercent}%`}
            />
          </div>
        </div>
      </div>

      {/* Form sections */}
      <div className="p-4 space-y-2 overflow-y-auto">
        {sections.map(section => (
          <Accordion
            key={section.id}
            id={section.id}
            title={section.title}
            icon={section.icon}
            defaultOpen={section.defaultOpen}
            badge={
              section.count !== undefined ? (
                <Badge
                  label={section.count === 0 ? 'Empty' : `${section.count}`}
                  variant={section.count === 0 ? 'default' : 'success'}
                />
              ) : personal.fullName ? (
                <Badge label="Filled" variant="success" />
              ) : undefined
            }
          >
            {section.component}
          </Accordion>
        ))}
      </div>
    </div>
  );
}
