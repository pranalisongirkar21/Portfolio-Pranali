import React, { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { CustomCursor } from './components/CustomCursor';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ExpertiseSection } from './components/ExpertiseSection';
import { ProjectsSection } from './components/ProjectsSection';
import { QaSection } from './components/QaSection';
import { CertificationsSection } from './components/CertificationsSection';
import { AchievementsSection } from './components/AchievementsSection';
import { ContactSection } from './components/ContactSection';

export const App: React.FC = () => {
  const [, setLoaded] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-navy text-silver">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[150] focus:rounded-full focus:bg-cream focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-navy"
        >
          Skip to main content
        </a>

        <CustomCursor />
        <Preloader onComplete={() => setLoaded(true)} />
        <Navbar />

        <main id="main-content">
          <HeroSection />
          <AboutSection />
          <ExpertiseSection />
          <ProjectsSection />
          <QaSection />
          <CertificationsSection />
          <AchievementsSection />
        </main>

        <ContactSection />
      </div>
    </MotionConfig>
  );
};

export default App;
