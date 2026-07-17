import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useResume } from '@/context/ResumeContext';
import { LandingPage } from '@/pages/LandingPage';
import { WizardPage } from '@/pages/WizardPage';
import { Builder } from '@/pages/Builder';
import { DragBuilderPage } from '@/pages/DragBuilderPage';

const pageVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.3 } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};

export function AppRouter() {
  const { currentPage } = useResume();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={currentPage}
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        className="min-h-screen"
      >
        {currentPage === 'landing' && <LandingPage />}
        {currentPage === 'wizard' && <WizardPage />}
        {currentPage === 'builder' && <Builder />}
        {currentPage === 'drag-builder' && <DragBuilderPage />}
      </motion.div>
    </AnimatePresence>
  );
}
