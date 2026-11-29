import React from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Preloader } from './components/ui/Preloader';
import { Navbar } from './components/ui/Navbar';
import { SideRail } from './components/ui/SideRail';
import { CustomCursor } from './components/ui/CustomCursor';
import { CommandPalette } from './components/ui/CommandPalette';
import { Modal } from './components/ui/Modal';
import { ChatWidget } from './components/chat/ChatWidget';
import { ViewCounterBadge } from './components/ui/ViewCounter';
import { NoiseOverlay } from './components/ui/NoiseOverlay';
import { CrtOverlay } from './components/ui/CrtOverlay';

import { HeroSection } from './sections/HeroSection';
import { TechMarquee } from './components/ui/TechMarquee';
import { WhatIDoList } from './components/about/WhatIDoList';
import { AboutSection } from './sections/AboutSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { ArenaSection } from './sections/ArenaSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { ResumeChatSection } from './sections/ResumeChatSection';
import { SkillsSection } from './sections/SkillsSection';
import { PrinciplesSection } from './sections/PrinciplesSection';
import { ContactSection } from './sections/ContactSection';

import { useEasterEgg } from './hooks/useEasterEgg';
import { useKonami } from './hooks/useKonami';

export const App: React.FC = () => {
  // Initialize easter egg hooks
  useEasterEgg();
  useKonami();

  // Initialize Lenis smooth scroll
  React.useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      touchMultiplier: 2,
    });

    // Synchronize Lenis with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerCallback);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-base text-slate-900 dark:text-gray-100 selection:bg-accent-lime selection:text-black">
      {/* Preloader Boot Sequence */}
      <Preloader onComplete={() => {}} />

      {/* Global Cursor & Noise Layers */}
      <CustomCursor />
      <NoiseOverlay />
      <CrtOverlay />

      {/* Navigation & Overlays */}
      <Navbar />
      <SideRail />
      <CommandPalette />
      <Modal />
      <ChatWidget />
      <ViewCounterBadge />

      {/* Main Page Sections */}
      <main className="relative z-10">
        <HeroSection />
        <TechMarquee />
        <ExperienceSection />
        <ResumeChatSection />
        <AboutSection />
        <WhatIDoList />
        <ProjectsSection />
        <ArenaSection />
        <SkillsSection />
        <PrinciplesSection />
        <ContactSection />
      </main>
    </div>
  );
};

export default App;
