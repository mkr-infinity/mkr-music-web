import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FeaturesShowcase } from './components/FeaturesShowcase';
import { ScreenshotGallery, ScreenshotLightbox } from './components/ScreenshotGallery';
import { Requirements } from './components/Requirements';
import { DeveloperSection } from './components/DeveloperSection';
import { SupportSection } from './components/SupportSection';
import { WhatIsSection } from './components/WhatIsSection';
import { FaqSection } from './components/FaqSection';
import { StickyDownload } from './components/StickyDownload';
import { Footer } from './components/Footer';
import { InteractiveBackground } from './components/InteractiveBackground';
import { InstallPage } from './pages/InstallPage';
import { SpotifyImportPage } from './pages/SpotifyImportPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { normalizeRoute } from './lib/assets';
import type { AppRoute } from './lib/seo-data';

interface AppProps {
  route?: AppRoute;
}

export function App({ route }: AppProps) {
  const [activeScreenshot, setActiveScreenshot] = useState<number | null>(null);
  const currentRoute: AppRoute =
    route ?? (typeof window !== 'undefined' ? normalizeRoute(window.location.pathname) : '/');

  // Scroll Reveal Observer
  useEffect(() => {
    if (currentRoute !== '/') return;
    const items = document.querySelectorAll('.reveal-item');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [currentRoute]);

  // 60FPS Mouse Repulsive Physical Effect on all cards
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let activeCard: HTMLElement | null = null;
    let rAFId: number;

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;

      const target = (e.target as HTMLElement)?.closest?.('.neo-glass-card') as HTMLElement | null;

      if (activeCard && activeCard !== target) {
        activeCard.style.transform = '';
        activeCard = null;
      }

      if (!target) return;

      activeCard = target;

      cancelAnimationFrame(rAFId);
      rAFId = requestAnimationFrame(() => {
        if (!activeCard) return;
        const rect = activeCard.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const dx = Math.max(-1, Math.min(1, (e.clientX - centerX) / (rect.width / 2)));
        const dy = Math.max(-1, Math.min(1, (e.clientY - centerY) / (rect.height / 2)));

        const repelX = -dx * 10;
        const repelY = -dy * 10;
        const tiltX = -dy * 7;
        const tiltY = dx * 7;

        activeCard.style.transform = `perspective(1000px) translate3d(${repelX}px, ${repelY}px, 0) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(0.995)`;
      });
    };

    const handlePointerLeave = () => {
      if (activeCard) {
        activeCard.style.transform = '';
        activeCard = null;
      }
      cancelAnimationFrame(rAFId);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
      cancelAnimationFrame(rAFId);
    };
  }, []);

  return (
    <div id="top" className="relative min-h-screen flex flex-col">
      <InteractiveBackground />

      <Navbar />

      <main className="flex-1">
        {currentRoute === '/' && (
          <>
            <Hero onOpenScreenshot={setActiveScreenshot} />
            <WhatIsSection />
            <FeaturesShowcase onOpenScreenshot={setActiveScreenshot} />
            <ScreenshotGallery onOpenScreenshot={setActiveScreenshot} />
            <Requirements />
            <FaqSection />
            <DeveloperSection />
            <SupportSection />
          </>
        )}
        {currentRoute === '/install/' && <InstallPage />}
        {currentRoute === '/spotify-import/' && <SpotifyImportPage />}
        {currentRoute === '/404/' && <NotFoundPage />}
      </main>

      <Footer />

      <StickyDownload />

      {currentRoute === '/' && (
        <ScreenshotLightbox
          activeIndex={activeScreenshot}
          onClose={() => setActiveScreenshot(null)}
          onChange={setActiveScreenshot}
        />
      )}
    </div>
  );
}

export default App;
