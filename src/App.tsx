import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { useDeviceTier } from './hooks/useDeviceTier';
import { useScrollProgress } from './hooks/useScrollProgress';
import { scrollStore, smoothScrollTo } from './lib/scrollStore';
import { Navbar } from './components/Navbar';
import { ScrollIndicators } from './components/ScrollIndicators';
import { CreditsModal } from './components/CreditsModal';
import { HeroSection } from './sections/HeroSection';
import { ClientTrustSection } from './sections/ClientTrustSection';
import { ServicesSection } from './sections/ServicesSection';
import { WorksAutoScrollStrip } from './sections/WorksAutoScrollStrip';
import { WhyEditableSection } from './sections/WhyEditableSection';
import { ProcessSection } from './sections/ProcessSection';
import { TechCraftSection } from './sections/TechCraftSection';
import { TeamInternshipSection } from './sections/TeamInternshipSection';
import { ContactSection } from './sections/ContactSection';
import { FooterSection } from './sections/FooterSection';
import { WorksPage } from './pages/WorksPage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';

type AppPage = 'home' | 'works' | 'about' | 'services';

function readInitialPage(): AppPage {
  if (typeof window === 'undefined') return 'home';
  if (window.location.hash === '#/works') return 'works';
  if (window.location.hash === '#/about') return 'about';
  if (window.location.hash === '#/services') return 'services';
  return 'home';
}

export default function App() {
  // Light canvas by default, toggleable to Pro Dark in memory (no localStorage)
  const [isDark, setIsDark] = useState(false);
  const [creditsOpen, setCreditsOpen] = useState(false);
  const [prefilledService, setPrefilledService] = useState('');
  const [currentPage, setCurrentPage] = useState<AppPage>(readInitialPage);
  const [worksFocus, setWorksFocus] = useState<{
    kind: 'project' | 'uiux';
    id: string;
  } | null>(null);

  const device = useDeviceTier();
  const scroll = useScrollProgress(device.reducedMotion);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    scrollStore.isDark = isDark;

    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute('content', isDark ? '#000000' : '#FFFFFF');
    }
  }, [isDark]);

  // Keep browser Back/Forward synced with the dedicated Works and About page routes
  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(readInitialPage());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const scrollToTopImmediate = useCallback(() => {
    if (scrollStore.lenis) {
      scrollStore.lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const navigateToPage = useCallback(
    (page: AppPage, sectionHref?: string) => {
      if (page === 'works' || page === 'about' || page === 'services') {
        const targetHash =
          page === 'works'
            ? '#/works'
            : page === 'about'
            ? '#/about'
            : '#/services';
        if (window.location.hash !== targetHash) {
          window.history.pushState(null, '', targetHash);
        }
        setCurrentPage(page);
        window.requestAnimationFrame(() => scrollToTopImmediate());
        return;
      }

      // Navigating back to Home
      const switchingFromSubpage = currentPage !== 'home';
      if (
        window.location.hash === '#/works' ||
        window.location.hash === '#/about' ||
        window.location.hash === '#/services'
      ) {
        window.history.pushState(null, '', window.location.pathname + window.location.search);
      }
      setCurrentPage('home');

      if (!sectionHref || sectionHref === '#hero' || sectionHref === '#') {
        if (switchingFromSubpage) {
          window.requestAnimationFrame(() => scrollToTopImmediate());
        } else {
          smoothScrollTo(0);
        }
        return;
      }

      if (switchingFromSubpage) {
        window.setTimeout(() => {
          smoothScrollTo(sectionHref);
        }, 120);
      } else {
        smoothScrollTo(sectionHref);
      }
    },
    [currentPage, scrollToTopImmediate]
  );

  const openWorksPage = useCallback(
    (target?: { kind: 'project' | 'uiux'; id: string }) => {
      setWorksFocus(target ?? null);
      navigateToPage('works');
    },
    [navigateToPage]
  );

  const jumpToEnquiry = useCallback(
    (serviceLabel: string) => {
      setPrefilledService(serviceLabel);
      navigateToPage('home', '#contact');
    },
    [navigateToPage]
  );

  const clearWorksFocus = useCallback(() => {
    setWorksFocus(null);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[var(--bg)] text-[var(--text)] selection:bg-[#0071E3] selection:text-white">
        <a href="#main-content" className="skip-to-content">
          Skip to content
        </a>

        <Navbar
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
          activeSection={scroll.activeSection}
          currentPage={currentPage}
          onNavigatePage={navigateToPage}
          onStartProject={() => jumpToEnquiry('Website Development')}
        />

        <ScrollIndicators progress={scroll.progress} />

        <main id="main-content" className="relative">
          <AnimatePresence mode="wait">
            {currentPage === 'works' ? (
              <motion.div
                key="page-works"
                initial={device.reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              >
                <WorksPage
                  reducedMotion={device.reducedMotion}
                  isMobile={device.isMobile}
                  initialFocus={worksFocus}
                  onClearInitialFocus={clearWorksFocus}
                  onBackHome={() => navigateToPage('home')}
                  onStartProject={jumpToEnquiry}
                />
              </motion.div>
            ) : currentPage === 'about' ? (
              <motion.div
                key="page-about"
                initial={device.reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              >
                <AboutPage
                  reducedMotion={device.reducedMotion}
                  isMobile={device.isMobile}
                  onBackHome={() => navigateToPage('home')}
                  onOpenWorks={() => openWorksPage()}
                  onStartProject={jumpToEnquiry}
                />
              </motion.div>
            ) : currentPage === 'services' ? (
              <motion.div
                key="page-services"
                initial={device.reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              >
                <ServicesPage
                  reducedMotion={device.reducedMotion}
                  isMobile={device.isMobile}
                  onBackHome={() => navigateToPage('home')}
                  onOpenWorks={() => openWorksPage()}
                  onSelectService={jumpToEnquiry}
                />
              </motion.div>
            ) : (
              <motion.div
                key="page-home"
                initial={device.reducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              >
                <HeroSection
                  reducedMotion={device.reducedMotion}
                  onStartProject={() => jumpToEnquiry('Website Development')}
                  onViewWork={() => openWorksPage()}
                />
                <ClientTrustSection
                  reducedMotion={device.reducedMotion}
                  onEnquire={() => jumpToEnquiry('Website Development')}
                />
                <ServicesSection
                  onSelectService={jumpToEnquiry}
                  onOpenServicesPage={() => navigateToPage('services')}
                />
                <WorksAutoScrollStrip
                  reducedMotion={device.reducedMotion}
                  onOpenWorks={openWorksPage}
                />
                <WhyEditableSection />
                <ProcessSection
                  reducedMotion={device.reducedMotion}
                  isMobile={device.isMobile}
                />
                <TechCraftSection />
                <TeamInternshipSection
                  onApplyInternship={() =>
                    jumpToEnquiry('UI/UX Design Internship Programme')
                  }
                />
                <ContactSection prefilledService={prefilledService} />
              </motion.div>
            )}
          </AnimatePresence>

          <FooterSection
            onOpenCredits={() => setCreditsOpen(true)}
            onNavigatePage={navigateToPage}
          />
        </main>

        <CreditsModal open={creditsOpen} onClose={() => setCreditsOpen(false)} />
      </div>
    </MotionConfig>
  );
}
