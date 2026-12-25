import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { useDeviceTier } from './hooks/useDeviceTier';
import { useScrollProgress } from './hooks/useScrollProgress';
import { scrollStore, smoothScrollTo } from './lib/scrollStore';
import { applyRouteSeo, buildServiceJsonLd, ROUTE_SEO } from './lib/seo';
import {
  getServiceBySlug,
  LEGACY_ROUTE_REDIRECTS,
  type ServiceSlug,
} from './data/content';
import { Navbar } from './components/Navbar';
import { ScrollIndicators } from './components/ScrollIndicators';
import { CreditsModal } from './components/CreditsModal';
import { HeroSection } from './sections/HeroSection';
import { ClientTrustSection } from './sections/ClientTrustSection';
import { MotionReelSection } from './sections/MotionReelSection';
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
import { ServiceDetailPage } from './pages/ServiceDetailPage';

type AppPage = 'home' | 'works' | 'about' | 'services' | 'service-detail';

interface ParsedRoute {
  page: AppPage;
  serviceSlug?: ServiceSlug;
}

function normalizePathname(raw: string): string {
  const cleaned = raw.replace(/\/+$/, '');
  return cleaned === '' ? '/' : cleaned;
}

function parseRouteFromLocation(): ParsedRoute {
  if (typeof window === 'undefined') return { page: 'home' };

  // Gracefully redirect legacy hash-based SPA routes to clean canonical URLs
  const hash = window.location.hash;
  if (hash === '#/works') {
    window.history.replaceState(null, '', '/works');
    return { page: 'works' };
  }
  if (hash === '#/about') {
    window.history.replaceState(null, '', '/about');
    return { page: 'about' };
  }
  if (hash === '#/services') {
    window.history.replaceState(null, '', '/services');
    return { page: 'services' };
  }

  let pathname = normalizePathname(window.location.pathname);

  // Redirect obsolete or discontinued package URLs to their canonical destinations
  const redirectTarget = LEGACY_ROUTE_REDIRECTS[pathname];
  if (redirectTarget) {
    window.history.replaceState(null, '', redirectTarget);
    const [targetPath] = redirectTarget.split('#');
    pathname = normalizePathname(targetPath || '/');
  }

  if (pathname === '/works') return { page: 'works' };
  if (pathname === '/about') return { page: 'about' };
  if (pathname === '/services') return { page: 'services' };

  if (pathname.startsWith('/services/')) {
    const slug = pathname.slice('/services/'.length);
    const matched = getServiceBySlug(slug);
    if (matched) {
      return { page: 'service-detail', serviceSlug: matched.slug };
    }
    window.history.replaceState(null, '', '/services');
    return { page: 'services' };
  }

  return { page: 'home' };
}

export default function App() {
  // Light canvas by default, toggleable to Pro Dark in memory (no localStorage)
  const [isDark, setIsDark] = useState(false);
  const [creditsOpen, setCreditsOpen] = useState(false);
  const [prefilledService, setPrefilledService] = useState('');
  const [route, setRoute] = useState<ParsedRoute>(parseRouteFromLocation);
  const [worksFocus, setWorksFocus] = useState<{
    kind: 'project' | 'uiux';
    id: string;
  } | null>(null);

  const currentPage = route.page;
  const activeService = route.serviceSlug ? getServiceBySlug(route.serviceSlug) : undefined;
  const navCurrentPage: 'home' | 'works' | 'about' | 'services' =
    currentPage === 'service-detail' ? 'services' : currentPage;

  const device = useDeviceTier();
  const scroll = useScrollProgress(device.reducedMotion);
  const [isOverHero, setIsOverHero] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return parseRouteFromLocation().page === 'home' && window.scrollY < Math.max(window.innerHeight - 64, 240);
  });

  // Track whether the viewport is currently over the homepage full-screen video hero.
  useEffect(() => {
    if (currentPage !== 'home') {
      setIsOverHero(false);
      return;
    }

    let rafId = 0;
    const updateOverlayState = () => {
      rafId = 0;
      const heroEl = document.getElementById('hero');
      const heroBottom = heroEl
        ? heroEl.getBoundingClientRect().bottom
        : window.innerHeight - window.scrollY;
      const next = heroBottom > 60;
      setIsOverHero((prev) => (prev === next ? prev : next));
    };

    const scheduleCheck = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateOverlayState);
    };

    updateOverlayState();
    window.addEventListener('scroll', scheduleCheck, { passive: true });
    window.addEventListener('resize', scheduleCheck, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleCheck);
      window.removeEventListener('resize', scheduleCheck);
    };
  }, [currentPage]);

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

  // Sync per-route title, meta description, canonical URL, Open Graph, Twitter Card & JSON-LD
  useEffect(() => {
    if (currentPage === 'service-detail' && activeService) {
      applyRouteSeo({
        title: activeService.seoTitle,
        description: activeService.seoDescription,
        canonicalPath: activeService.path,
        ogType: 'website',
        jsonLd: buildServiceJsonLd(activeService),
      });
      return;
    }

    if (currentPage === 'services') {
      applyRouteSeo(ROUTE_SEO.services);
      return;
    }
    if (currentPage === 'works') {
      applyRouteSeo(ROUTE_SEO.works);
      return;
    }
    if (currentPage === 'about') {
      applyRouteSeo(ROUTE_SEO.about);
      return;
    }
    applyRouteSeo(ROUTE_SEO.home);
  }, [currentPage, activeService]);

  // Keep browser Back/Forward synced with clean canonical URLs
  useEffect(() => {
    const syncRoute = () => {
      setRoute(parseRouteFromLocation());
    };
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  const scrollToTopImmediate = useCallback(() => {
    if (scrollStore.lenis) {
      scrollStore.lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const navigateToServiceDetail = useCallback(
    (slug: ServiceSlug) => {
      const targetPath = `/services/${slug}`;
      if (window.location.pathname !== targetPath) {
        window.history.pushState(null, '', targetPath);
      }
      setRoute({ page: 'service-detail', serviceSlug: slug });
      window.requestAnimationFrame(() => scrollToTopImmediate());
    },
    [scrollToTopImmediate]
  );

  const navigateToPage = useCallback(
    (page: 'home' | 'works' | 'about' | 'services', sectionHref?: string) => {
      if (page === 'works' || page === 'about' || page === 'services') {
        const targetPath = `/${page}`;
        if (window.location.pathname !== targetPath || window.location.hash) {
          window.history.pushState(null, '', targetPath);
        }
        setRoute({ page });
        window.requestAnimationFrame(() => scrollToTopImmediate());
        return;
      }

      // Navigating back to Home
      const switchingFromSubpage = currentPage !== 'home';
      const anchor =
        sectionHref && sectionHref.includes('#')
          ? sectionHref.slice(sectionHref.indexOf('#'))
          : '';
      const nextUrl = anchor && anchor !== '#hero' && anchor !== '#' ? `/${anchor}` : '/';

      if (
        normalizePathname(window.location.pathname) !== '/' ||
        window.location.hash !== (anchor && anchor !== '#hero' && anchor !== '#' ? anchor : '')
      ) {
        window.history.pushState(null, '', nextUrl);
      }
      setRoute({ page: 'home' });

      if (!anchor || anchor === '#hero' || anchor === '#') {
        if (switchingFromSubpage) {
          window.requestAnimationFrame(() => scrollToTopImmediate());
        } else {
          smoothScrollTo(0);
        }
        return;
      }

      if (switchingFromSubpage) {
        window.setTimeout(() => {
          smoothScrollTo(anchor);
        }, 120);
      } else {
        smoothScrollTo(anchor);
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
          currentPage={navCurrentPage}
          onNavigatePage={navigateToPage}
          onStartProject={() => jumpToEnquiry('Website Development')}
          isOverHero={currentPage === 'home' && isOverHero}
        />

        <ScrollIndicators
          progress={scroll.progress}
          hideOverHero={currentPage === 'home' && isOverHero}
        />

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
                  onOpenService={navigateToServiceDetail}
                  onStartProject={jumpToEnquiry}
                />
              </motion.div>
            ) : currentPage === 'service-detail' && activeService ? (
              <motion.div
                key={`page-service-${activeService.slug}`}
                initial={device.reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              >
                <ServiceDetailPage
                  service={activeService}
                  reducedMotion={device.reducedMotion}
                  onBackServices={() => navigateToPage('services')}
                  onOpenService={navigateToServiceDetail}
                  onOpenWorks={() => openWorksPage()}
                  onRequestQuote={jumpToEnquiry}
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
                  onOpenServiceDetail={navigateToServiceDetail}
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
                <HeroSection reducedMotion={device.reducedMotion} />
                <ClientTrustSection
                  reducedMotion={device.reducedMotion}
                  onEnquire={() => jumpToEnquiry('Website Development')}
                />
                <ServicesSection
                  onSelectService={jumpToEnquiry}
                  onOpenServicesPage={() => navigateToPage('services')}
                  onOpenServiceDetail={navigateToServiceDetail}
                />
                <MotionReelSection reducedMotion={device.reducedMotion} />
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
            onOpenServiceDetail={navigateToServiceDetail}
          />
        </main>

        <CreditsModal open={creditsOpen} onClose={() => setCreditsOpen(false)} />
      </div>
    </MotionConfig>
  );
}
