import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { WhatIsSection } from './components/WhatIsSection';
import { FeaturesShowcase } from './components/FeaturesShowcase';
import { ScreenshotGallery, ScreenshotLightbox } from './components/ScreenshotGallery';
import { Requirements } from './components/Requirements';
import { FaqSection } from './components/FaqSection';
import { DeveloperSection } from './components/DeveloperSection';
import { SupportSection } from './components/SupportSection';
import { StickyDownload } from './components/StickyDownload';
import { Footer } from './components/Footer';
import { InstallPage } from './pages/InstallPage';
import { FeaturesPage } from './pages/FeaturesPage';
import { OfflinePlayerPage } from './pages/OfflinePlayerPage';
import { ChangelogPage } from './pages/ChangelogPage';
import { AboutPage } from './pages/AboutPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { resolveRouteFromPath } from './lib/assets';
import type { AppRoute } from './lib/seo-data';

interface AppProps {
  route?: AppRoute;
  versionSlug?: string;
}

export function App({ route, versionSlug }: AppProps) {
  const [activeScreenshot, setActiveScreenshot] = useState<number | null>(null);
  const resolved =
    typeof window !== 'undefined' ? resolveRouteFromPath(window.location.pathname) : { route: '/' as AppRoute };
  const currentRoute: AppRoute = route ?? resolved.route;
  const activeVersionSlug = versionSlug ?? resolved.versionSlug;

  return (
    <div id="top" className="relative min-h-[100dvh] flex flex-col">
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
        {currentRoute === '/features/' && <FeaturesPage />}
        {currentRoute === '/offline-music-player/' && <OfflinePlayerPage />}
        {currentRoute === '/changelog/' && <ChangelogPage initialVersionSlug={activeVersionSlug} />}
        {currentRoute === '/about/' && <AboutPage />}
        {currentRoute === '/privacy/' && <PrivacyPage />}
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
