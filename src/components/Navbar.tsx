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
  isOverHero?: boolean;
}

export function Navbar({
  isDark,
  onToggleTheme,
  activeSection,
  currentPage,
  onNavigatePage,
  onStartProject,
  isOverHero = false,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const transparentOverHero = isOverHero && !menuOpen;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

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

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-350 ease-[cubic-bezier(0.16,1,0.3,1)] apple-nav-bar text-[var(--text)] ${
          transparentOverHero ? 'nav-over-hero' : ''
        }`}
      >
        <div className="site-container h-[52px] sm:h-12 flex items-center justify-between gap-3 lg:gap-8">
          {/* Zone 1: Official Company Wordmark */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              setMenuOpen(false);
              onNavigatePage('home', '#hero');
            }}
            className={`inline-flex items-center hover:opacity-80 transition-opacity duration-200 whitespace-nowrap shrink-0 min-h-[44px] sm:min-h-0 ${
              transparentOverHero ? 'opacity-0 pointer-events-none' : 'opacity-100'
            }`}
            aria-label={`${BRAND.name} — Back to top`}
          >
            <BrandLogo className="h-[19px] sm:h-[22px] w-auto" />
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
                    transparentOverHero
                      ? isActive
                        ? 'text-[#1D1D1F] font-medium'
                        : 'text-[#1D1D1F]/65 hover:text-[#1D1D1F]'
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
                      className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] rounded-full bg-[var(--accent)]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Theme Toggle + Primary Action + Mobile Drawer Trigger */}
          <div className="flex items-center gap-1 sm:gap-2.5 shrink-0">
            <motion.button
              type="button"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.92 }}
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light appearance' : 'Switch to dark appearance'}
              title={isDark ? 'Light appearance' : 'Dark appearance'}
              className={`w-10 h-10 sm:w-8 sm:h-8 rounded-full flex items-center justify-center transition-all duration-200 shrink-0 cursor-pointer ${
                transparentOverHero
                  ? 'max-sm:opacity-0 max-sm:pointer-events-none text-[#1D1D1F]/70 hover:text-[#1D1D1F] hover:bg-black/[0.06]'
                  : 'opacity-100 text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-black/[0.05] dark:hover:bg-white/[0.08]'
              }`}
            >
              {isDark ? (
                <Sun className="w-[18px] h-[18px] sm:w-3.5 sm:h-3.5" />
              ) : (
                <Moon className="w-[18px] h-[18px] sm:w-3.5 sm:h-3.5" />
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
              className="hidden sm:inline-flex items-center justify-center rounded-full text-[12px] font-medium px-4 h-8 transition-colors whitespace-nowrap shrink-0 cursor-pointer bg-[#0071E3] hover:bg-[#0077ED] text-white"
            >
              Enquire Now
            </motion.button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className={`lg:hidden w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-200 shrink-0 cursor-pointer ${
                transparentOverHero
                  ? 'text-[#1D1D1F]/75 hover:text-[#1D1D1F] hover:bg-black/[0.06]'
                  : 'text-[var(--text)] hover:bg-black/[0.05] dark:hover:bg-white/[0.08]'
              }`}
            >
              {menuOpen ? <X className="w-[20px] h-[20px]" /> : <Menu className="w-[20px] h-[20px]" />}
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
            className="fixed inset-0 z-40 lg:hidden bg-[var(--bg)] pt-[72px] pb-[max(1.5rem,env(safe-area-inset-bottom))] overflow-y-auto flex flex-col justify-between"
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
                    className={`py-4 border-b border-[var(--border)] font-display text-[22px] sm:text-[28px] font-semibold tracking-[-0.025em] transition-colors flex items-center justify-between min-h-[56px] ${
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
              <div className="flex flex-col min-[380px]:flex-row min-[380px]:items-start justify-between gap-3 text-xs text-[var(--text-muted)]">
                <div className="space-y-1">
                  <span className="block">{BRAND.locationShort}</span>
                  <a
                    href={`https://wa.me/${BRAND.phoneRaw}?text=${encodeURIComponent(
                      'Hello Editable Creative Studio, I would like to enquire about your services and pricing.'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center min-h-[36px] text-[var(--accent)] font-medium hover:underline underline-offset-2"
                  >
                    WhatsApp ({BRAND.phoneDisplay})
                  </a>
                </div>
                <div className="flex flex-col min-[380px]:items-end gap-1">
                  <a
                    href={BRAND.phoneHref}
                    className="inline-flex items-center min-h-[30px] text-[var(--text)] font-medium tabular-nums"
                  >
                    {BRAND.phoneDisplay}
                  </a>
                  <a
                    href={BRAND.secondaryPhoneHref}
                    className="inline-flex items-center min-h-[30px] text-[var(--text-muted)] hover:text-[var(--text)] tabular-nums"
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
