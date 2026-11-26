import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { ScrollProgressBar } from './components/ui/ScrollProgressBar';
import { NavigationProgress } from './components/ui/NavigationProgress';
import { ScrollToTop } from './components/ui/ScrollToTop';
import { SocialFloatBox } from './components/ui/SocialFloatBox';
import { ShareFloatingBar } from './components/ui/ShareFloatingBar';
import { AiChatModal } from './components/chat/AiChatModal';
import { useDocumentMeta } from './lib/useDocumentMeta';
import { siteConfig } from './content/siteConfig';
import { HomePage } from './components/pages/HomePage';
import { AudiencesPage } from './components/pages/AudiencesPage';
import { AudienceDetailPage } from './components/pages/AudienceDetailPage';
import { JourneysPage } from './components/pages/JourneysPage';
import { JourneyDetailPage } from './components/pages/JourneyDetailPage';
import { DecisionEnginePage } from './components/pages/DecisionEnginePage';
import { AboutPage } from './components/pages/AboutPage';
import { InternationalServicesPage } from './components/pages/InternationalServicesPage';
import { ExperiencesPage } from './components/pages/ExperiencesPage';
import { InsightsPage } from './components/pages/InsightsPage';
import { ContactPage } from './components/pages/ContactPage';
import { FaqPage } from './components/pages/FaqPage';
import { LegalPage } from './components/pages/LegalPage';
import { AdminAssessmentsPage } from './components/pages/AdminAssessmentsPage';
import { DynamicFormPage } from './components/pages/DynamicFormPage';
import { OpportunitiesPage } from './components/pages/OpportunitiesPage';
import { SpecializedProgramsPage } from './components/pages/SpecializedProgramsPage';
import { InternationalNetworkPage } from './components/pages/InternationalNetworkPage';
import { TargetMarketsPage } from './components/pages/TargetMarketsPage';
import { CollaborationProcessPage } from './components/pages/CollaborationProcessPage';
import { siteCmsStore, CMS_THEME_EVENT, CMS_UPDATED_EVENT } from './lib/siteCmsStore';

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return (window.location.pathname || '/') + (window.location.hash || '');
    }
    return '/';
  });

  const [isNavigating, setIsNavigating] = useState<boolean>(false);
  const [cmsTick, setCmsTick] = useState<number>(0);

  const basePath = currentPath.split('#')[0] || '/';
  const hashTarget = currentPath.includes('#') ? currentPath.split('#')[1] : '';

  const scrollToHashElement = (hashId: string) => {
    if (!hashId || typeof document === 'undefined') return;
    let attempts = 0;
    const tryScroll = () => {
      const el = document.getElementById(hashId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else if (attempts < 15) {
        attempts += 1;
        setTimeout(tryScroll, 50);
      }
    };
    setTimeout(tryScroll, 60);
  };

  // Initialize and keep CSS theme variables & route collections synced
  useEffect(() => {
    siteCmsStore.applyThemeCssVariables();
    const handleThemeUpdate = () => {
      siteCmsStore.applyThemeCssVariables();
    };
    const handleCmsUpdate = () => {
      setCmsTick((t) => t + 1);
    };
    window.addEventListener(CMS_THEME_EVENT, handleThemeUpdate);
    window.addEventListener(CMS_UPDATED_EVENT, handleCmsUpdate);
    return () => {
      window.removeEventListener(CMS_THEME_EVENT, handleThemeUpdate);
      window.removeEventListener(CMS_UPDATED_EVENT, handleCmsUpdate);
    };
  }, []);

  // Scroll to hash anchor on initial load or when hash changes
  useEffect(() => {
    if (hashTarget) {
      scrollToHashElement(hashTarget);
    }
  }, [currentPath, hashTarget]);

  // Sync with browser back/forward buttons
  useEffect(() => {
    const handlePopState = () => {
      const nextFull = (window.location.pathname || '/') + (window.location.hash || '');
      const nextHash = window.location.hash ? window.location.hash.slice(1) : '';
      setIsNavigating(true);
      setCurrentPath(nextFull);
      if (!nextHash) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      setTimeout(() => {
        setIsNavigating(false);
        if (nextHash) {
          scrollToHashElement(nextHash);
        }
      }, 240);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = (path: string) => {
    const [targetBase, targetHash] = path.split('#');
    const normalizedTargetBase = targetBase || '/';

    // Same-page hash navigation: scroll directly without route transition flicker
    if (normalizedTargetBase === basePath && targetHash) {
      window.history.pushState({}, '', path);
      setCurrentPath(path);
      scrollToHashElement(targetHash);
      return;
    }

    if (path !== currentPath) {
      setIsNavigating(true);
      window.history.pushState({}, '', path);
      if (!targetHash) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }

      // Smooth brief navigation transition: displays subtle loading skeleton and glowing progress bar
      setTimeout(() => {
        setCurrentPath(path);
        setTimeout(() => {
          setIsNavigating(false);
          if (targetHash) {
            scrollToHashElement(targetHash);
          }
        }, 220);
      }, 150);
    }
  };

  // Route Router Logic
  const renderCurrentPage = () => {
    void cmsTick;
    // 1. Home
    if (basePath === '/' || basePath === '') {
      return <HomePage onNavigate={navigateTo} />;
    }

    // 2. Audiences
    if (basePath === '/audiences') {
      return <AudiencesPage onNavigate={navigateTo} />;
    }
    if (basePath.startsWith('/audiences/')) {
      const slug = basePath.replace('/audiences/', '');
      const audience = siteCmsStore.getActiveAudiences().find((a) => a.slug === slug);
      if (audience) {
        return <AudienceDetailPage audience={audience} onNavigate={navigateTo} />;
      }
      return <AudiencesPage onNavigate={navigateTo} />;
    }

    // 2b. International Opportunities (v4.0)
    if (basePath === '/opportunities') {
      return <OpportunitiesPage onNavigate={navigateTo} />;
    }
    if (basePath.startsWith('/opportunities/')) {
      const slug = basePath.replace('/opportunities/', '');
      return <OpportunitiesPage onNavigate={navigateTo} slug={slug} />;
    }

    // 2c. Specialized Programs (v4.0)
    if (basePath === '/programs') {
      return <SpecializedProgramsPage onNavigate={navigateTo} />;
    }
    if (basePath.startsWith('/programs/')) {
      const slug = basePath.replace('/programs/', '');
      return <SpecializedProgramsPage onNavigate={navigateTo} slug={slug} />;
    }

    // 2d. Network, Target Markets, Collaboration Process (v4.0)
    if (basePath === '/network') {
      return <InternationalNetworkPage onNavigate={navigateTo} />;
    }
    if (basePath === '/target-markets') {
      return <TargetMarketsPage onNavigate={navigateTo} />;
    }
    if (basePath === '/collaboration-process') {
      return <CollaborationProcessPage onNavigate={navigateTo} />;
    }

    // 3. Journeys (Preserved)
    if (basePath === '/journeys') {
      return <JourneysPage onNavigate={navigateTo} />;
    }
    if (basePath.startsWith('/journeys/')) {
      const slug = basePath.replace('/journeys/', '');
      const journey = siteCmsStore.getActiveJourneys().find((j) => j.slug === slug);
      if (journey) {
        return <JourneyDetailPage journey={journey} onNavigate={navigateTo} />;
      }
      return <JourneysPage onNavigate={navigateTo} />;
    }

    // 4. Decision Engine / Assessment
    if (basePath === '/decision-engine' || basePath === '/assessment') {
      return <DecisionEnginePage onNavigate={navigateTo} />;
    }

    // 5. About & International Services
    if (basePath === '/about') {
      return <AboutPage onNavigate={navigateTo} />;
    }
    if (basePath === '/international-services') {
      return <InternationalServicesPage onNavigate={navigateTo} />;
    }

    // 6. Experiences
    if (basePath === '/experiences') {
      return <ExperiencesPage onNavigate={navigateTo} />;
    }

    // 7. Insights
    if (basePath === '/insights') {
      return <InsightsPage onNavigate={navigateTo} />;
    }
    if (basePath.startsWith('/insights/')) {
      const slug = basePath.replace('/insights/', '');
      return <InsightsPage onNavigate={navigateTo} selectedArticleSlug={slug} />;
    }

    // 8. Contact
    if (basePath === '/contact') {
      return <ContactPage onNavigate={navigateTo} />;
    }

    // 9. FAQ
    if (basePath === '/faq') {
      return <FaqPage onNavigate={navigateTo} />;
    }

    // 10. Legal
    if (basePath === '/privacy') {
      return <LegalPage type="privacy" onNavigate={navigateTo} />;
    }
    if (basePath === '/terms') {
      return <LegalPage type="terms" onNavigate={navigateTo} />;
    }

    // 11. Admin Panel for Assessments
    if (basePath === '/admin' || basePath === '/admin/assessments') {
      return <AdminAssessmentsPage onNavigate={navigateTo} />;
    }

    // 12. Dynamic CMS Forms
    if (basePath.startsWith('/forms/')) {
      const slug = basePath.replace('/forms/', '');
      return <DynamicFormPage slug={slug} onNavigate={navigateTo} />;
    }

    // Default Fallback: Home
    return <HomePage onNavigate={navigateTo} />;
  };

  // Base page metadata fallback
  useDocumentMeta({
    title: siteConfig.name,
    description: siteConfig.description,
    canonicalPath: basePath
  });

  // Routes that feature a full-bleed dark photographic hero under the floating Header
  const hasOverlayHero =
    basePath === '/' ||
    basePath === '' ||
    basePath === '/about' ||
    basePath === '/international-services' ||
    basePath === '/audiences' ||
    basePath.startsWith('/audiences/') ||
    basePath === '/opportunities' ||
    basePath.startsWith('/opportunities/') ||
    basePath === '/programs' ||
    basePath.startsWith('/programs/') ||
    basePath === '/network' ||
    basePath === '/target-markets' ||
    basePath === '/collaboration-process' ||
    basePath === '/journeys' ||
    basePath.startsWith('/journeys/') ||
    basePath === '/experiences' ||
    basePath === '/insights' ||
    basePath === '/contact' ||
    basePath === '/faq' ||
    basePath === '/privacy' ||
    basePath === '/terms' ||
    basePath === '/decision-engine' ||
    basePath === '/assessment' ||
    basePath.startsWith('/forms/');

  const isAdminRoute = basePath.startsWith('/admin');

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F6F1] text-[#253244] font-sans selection:bg-[#3658B6]/20 selection:text-[#0C2340]">
      {/* Top Navigation Progress Indicator & Loading Skeleton between path changes */}
      <NavigationProgress isNavigating={isNavigating} />

      {/* Scroll Progress Bar at the top of the viewport */}
      <ScrollProgressBar />

      {/* Floating Scroll-Aware Header */}
      <Header
        currentPath={currentPath}
        onNavigate={navigateTo}
        hasOverlayHero={hasOverlayHero}
      />
      
      <main
        className={`flex-grow relative overflow-x-clip ${
          hasOverlayHero
            ? ''
            : isAdminRoute
            ? 'pt-16 sm:pt-20'
            : 'pt-[6.5rem] sm:pt-[7.5rem]'
        }`}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={basePath}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="w-full"
          >
            {renderCurrentPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <Footer onNavigate={navigateTo} />

      {/* Unified Side Floating Dock on Left (SocialFloatBox on top, ShareFloatingBar below it) */}
      <div className="fixed top-1/2 -translate-y-1/2 left-3 sm:left-4 z-40 flex flex-col items-center gap-2.5 print:hidden">
        <SocialFloatBox />
        <ShareFloatingBar currentPath={currentPath} />
      </div>

      {/* AI Chatbot at bottom-6 right-6 with zero overlap */}
      <AiChatModal />

      {/* Go to Top Button at bottom-6 left-6 */}
      <ScrollToTop />
    </div>
  );
}
