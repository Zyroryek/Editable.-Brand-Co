import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { BRAND, NAV_LINKS } from '../data/content';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
  activeSection: string;
  currentPage: 'home' | 'works' | 'about' | 'services';
  onNavigatePage: (page: 'home' | 'works' | 'about' | 'services', sectionHref?: string) => void;
  onStartProject: () => void;
}

export function Navbar({
  isDark,
  onToggleTheme,
  activeSection,
  currentPage,
  onNavigatePage,
  onStartProject,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [overHero, setOverHero] = useState(true);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Seamlessly adapt navbar to translucent dark glass while floating over the full-screen video hero
  useEffect(() => {
    if (currentPage !== 'home') {
      setOverHero(false);
      return;
    }
    const checkScroll = () => {
      const heroEl = document.getElementById('hero');
      const threshold = heroEl ? Math.max(120, heroEl.offsetHeight - 64) : 520;
      setOverHero(window.scrollY < threshold);
    };
    checkScroll();
    window.addEventListener('scroll', checkScroll, { passive: true });
    window.addEventListener('resize', checkScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
    };
  }, [currentPage]);

  // Lock body scroll cleanly when mobile navigation drawer is open
  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);

  const handleNavClick = (page: 'home' | 'works' | 'about' | 'services', href: string) => {
    setMenuOpen(false);
    onNavigatePage(page, href);
  };

  const useCinemaGlass = currentPage === 'home' && overHero && !menuOpen;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          useCinemaGlass
            ? 'bg-black/30 backdrop-blur-xl border-b border-white/10 text-white'
            : 'apple-nav-bar text-[var(--text)]'
        }`}
      >
        <div className="site-container h-14 sm:h-12 flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Official Company Wordmark */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              setMenuOpen(false);
              onNavigatePage('home', '#hero');
            }}
            className="inline-flex items-center hover:opacity-80 transition-opacity whitespace-nowrap shrink-0 min-h-[44px] sm:min-h-0"
            aria-label={`${BRAND.name} — Back to top`}
          >
            <BrandLogo
              className="h-[21px] sm:h-[22px] w-auto"
              forceDarkSurface={useCinemaGlass}
            />
          </a>

          {/* Zone 2: Clean Single-Line Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 text-[13px] font-normal tracking-[-0.01em]"
          >
            {NAV_LINKS.map((link) => {
              const isActive =
                link.page === 'works'
                  ? currentPage === 'works'
                  : link.page === 'about'
                  ? currentPage === 'about'
                  : link.page === 'services'
                  ? currentPage === 'services'
                  : currentPage === 'home' &&
                    (link.id === 'team'
                      ? activeSection === 'internship'
                      : activeSection === link.id);
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.page, link.href);
                  }}
                  className={`relative py-1.5 transition-colors whitespace-nowrap shrink-0 ${
                    useCinemaGlass
                      ? isActive
                        ? 'text-white font-medium'
                        : 'text-white/75 hover:text-white'
                      : isActive
                      ? 'text-[var(--text)] font-medium'
                      : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-underline"
                      transition={{ type: 'spring', stiffness: 480, damping: 38 }}
                      className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] rounded-full ${
                        useCinemaGlass ? 'bg-white' : 'bg-[var(--accent)]'
                      }`}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Theme Toggle + Primary Action + Mobile Drawer Trigger */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <motion.button
              type="button"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.92 }}
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light appearance' : 'Switch to dark appearance'}
              title={isDark ? 'Light appearance' : 'Dark appearance'}
              className={`w-11 h-11 sm:w-8 sm:h-8 rounded-full flex items-center justify-center transition-colors shrink-0 cursor-pointer ${
                useCinemaGlass
                  ? 'text-white/80 hover:text-white hover:bg-white/10'
                  : 'text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-black/[0.05] dark:hover:bg-white/[0.08]'
              }`}
            >
              {isDark ? (
                <Sun className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
              ) : (
                <Moon className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
              )}
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => {
                setMenuOpen(false);
                onStartProject();
              }}
              className={`hidden sm:inline-flex items-center justify-center rounded-full text-[12px] font-medium px-4 h-8 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                useCinemaGlass
                  ? 'bg-white text-[#111113] hover:bg-white/90'
                  : 'bg-[#0071E3] hover:bg-[#0077ED] text-white'
              }`}
            >
              Enquire Now
            </motion.button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className={`lg:hidden w-11 h-11 sm:w-9 sm:h-9 rounded-full flex items-center justify-center transition-colors shrink-0 ${
                useCinemaGlass
                  ? 'text-white hover:bg-white/10'
                  : 'text-[var(--text)] hover:bg-black/[0.05] dark:hover:bg-white/[0.08]'
              }`}
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Clean Full-Viewport Mobile & Tablet Navigation Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="apple-mobile-menu"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 lg:hidden bg-[var(--bg)] pt-20 pb-10 overflow-y-auto flex flex-col justify-between"
          >
            <nav aria-label="Mobile navigation" className="site-container flex flex-col">
              {NAV_LINKS.map((link) => {
                const isActive =
                  link.page === 'works'
                    ? currentPage === 'works'
                    : link.page === 'about'
                    ? currentPage === 'about'
                    : link.page === 'services'
                    ? currentPage === 'services'
                    : currentPage === 'home' &&
                      (link.id === 'team'
                        ? activeSection === 'internship'
                        : activeSection === link.id);
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.page, link.href);
                    }}
                    className={`py-4 border-b border-[var(--border)] font-display text-2xl sm:text-[28px] font-semibold tracking-[-0.025em] transition-colors flex items-center justify-between ${
                      isActive
                        ? 'text-[var(--accent)]'
                        : 'text-[var(--text)] hover:text-[var(--accent)]'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="text-xs font-sans font-medium text-[var(--text-muted)]">
                        Current
                      </span>
                    )}
                  </a>
                );
              })}
            </nav>

            <div className="site-container mt-8 space-y-5">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onStartProject();
                }}
                className="apple-btn-primary w-full"
              >
                Enquire Now
              </button>
              <div className="flex flex-wrap items-start justify-between gap-3 text-xs text-[var(--text-muted)]">
                <div className="space-y-1">
                  <span className="block">{BRAND.locationShort}</span>
                  <a
                    href={`https://wa.me/${BRAND.phoneRaw}?text=${encodeURIComponent(
                      'Hello Editable Creative Studio, I would like to enquire about your services and pricing.'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-[var(--accent)] font-medium hover:underline underline-offset-2"
                  >
                    WhatsApp ({BRAND.phoneDisplay})
                  </a>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <a
                    href={BRAND.phoneHref}
                    className="text-[var(--text)] font-medium tabular-nums"
                  >
                    {BRAND.phoneDisplay}
                  </a>
                  <a
                    href={BRAND.secondaryPhoneHref}
                    className="text-[var(--text-muted)] hover:text-[var(--text)] tabular-nums"
                  >
                    {BRAND.secondaryPhoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
