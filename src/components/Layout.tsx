import React, { useState, useEffect, useCallback } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Menu,
  X,
  Sun,
  Moon,
  ArrowUpRight,
  Mail,
  Phone,
  Instagram,
  Linkedin,
  MessageCircle,
  MapPin,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import Lenis from "lenis";
import EditableBrandText from "./EditableBrandText";
import { COMPANY_INFO, PORTFOLIO_PROJECTS, STUDIO_SERVICES } from "../data/studioData";

interface NavItem {
  label: string;
  sectionId?: string;
  path: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Home", sectionId: "home", path: "/" },
  { label: "Services", sectionId: "services", path: "/#services" },
  { label: "Works", sectionId: "our-works", path: "/#our-works" },
  { label: "About", sectionId: "about-us", path: "/about" },
  { label: "Contact", path: "/contact" },
];

type LegalModalType = "privacy" | "terms" | null;

export default function Layout({ children }: { children: React.ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [legalModal, setLegalModal] = useState<LegalModalType>(null);
  const [activeSection, setActiveSection] = useState<string>("home");
  const [scrolled, setScrolled] = useState(false);

  const [theme, setTheme] = useState<"light" | "dark">(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("theme") === "dark" ? "dark" : "light";
    }
    return "light";
  });

  const location = useLocation();
  const navigate = useNavigate();

  // Sync theme to <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  // Gentle Lenis smooth scrolling (honoring prefers-reduced-motion)
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
    });

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  // Route & hash scroll sync
  useEffect(() => {
    setMobileMenuOpen(false);
    const hash = location.hash?.replace("#", "");
    if (hash) {
      const timer = setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
      return () => clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [location.pathname, location.hash]);

  // Subtle header elevation on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active section spy on Homepage
  useEffect(() => {
    if (location.pathname !== "/") {
      if (location.pathname === "/packages") setActiveSection("services");
      else if (location.pathname === "/about") setActiveSection("about-us");
      else if (location.pathname === "/contact" || location.pathname === "/book")
        setActiveSection("contact");
      else setActiveSection("");
      return;
    }

    const sectionIds = ["home", "services", "our-works", "about-us"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-22% 0px -58% 0px", threshold: [0.05, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
        setLegalModal(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleNavClick = (item: NavItem) => {
    setMobileMenuOpen(false);
    if (item.label === "Contact") {
      navigate("/contact");
      return;
    }
    if (item.sectionId && location.pathname === "/") {
      const target = document.getElementById(item.sectionId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        setActiveSection(item.sectionId);
        return;
      }
    }
    if (item.sectionId === "services" || item.sectionId === "our-works") {
      navigate(`/#${item.sectionId}`);
      return;
    }
    navigate(item.path);
  };

  const isNavItemActive = (item: NavItem) => {
    if (item.label === "Contact") {
      return location.pathname === "/contact" || location.pathname === "/book";
    }
    if (location.pathname === "/") {
      return item.sectionId === activeSection;
    }
    if (item.label === "Services") return location.pathname === "/packages";
    if (item.label === "About") return location.pathname === "/about";
    return false;
  };

  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    "Hello Editable Creative Studio, I would like to discuss a project."
  )}`;

  return (
    <div className="relative min-h-screen flex flex-col bg-bg text-ink isolate">
      {/* Refined Multi-Tone Atmospheric Colour Canvas (refracted by Liquid Glass tiles) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
      >
        {/* Top-left Apple Sapphire & Glacier Sky Wash */}
        <div className="xr-ambient-orb-a absolute -top-[14%] -left-[10%] w-[58vw] max-w-[820px] aspect-square rounded-full bg-[radial-gradient(circle_at_center,rgba(0,113,227,0.22)_0%,rgba(56,189,248,0.12)_42%,transparent_72%)] dark:bg-[radial-gradient(circle_at_center,rgba(41,151,255,0.26)_0%,rgba(14,165,233,0.13)_45%,transparent_74%)] blur-3xl" />

        {/* Top-right Soft Iris & Lavender Wash */}
        <div className="xr-ambient-orb-b absolute top-[4%] -right-[12%] w-[54vw] max-w-[760px] aspect-square rounded-full bg-[radial-gradient(circle_at_center,rgba(129,140,248,0.2)_0%,rgba(192,132,252,0.11)_44%,transparent_72%)] dark:bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.24)_0%,rgba(168,85,247,0.12)_46%,transparent_74%)] blur-3xl" />

        {/* Mid-right Warm Champagne & Apricot Studio Glow */}
        <div className="xr-ambient-orb-c absolute top-[42%] right-[6%] w-[46vw] max-w-[660px] aspect-square rounded-full bg-[radial-gradient(circle_at_center,rgba(251,146,60,0.16)_0%,rgba(244,114,182,0.09)_46%,transparent_74%)] dark:bg-[radial-gradient(circle_at_center,rgba(245,158,11,0.14)_0%,rgba(236,72,153,0.1)_45%,transparent_74%)] blur-3xl" />

        {/* Lower-left Glacier Teal & Cobalt Depth */}
        <div className="xr-ambient-orb-a absolute bottom-[-10%] left-[4%] w-[52vw] max-w-[740px] aspect-square rounded-full bg-[radial-gradient(circle_at_center,rgba(45,212,191,0.18)_0%,rgba(0,113,227,0.1)_46%,transparent_74%)] dark:bg-[radial-gradient(circle_at_center,rgba(20,184,166,0.19)_0%,rgba(41,151,255,0.12)_48%,transparent_74%)] blur-3xl" />
      </div>

      {/* Minimal Floating Liquid Glass Header (DO XR inspired 3-zone balance) */}
      <header className="fixed top-3 sm:top-4 inset-x-0 z-50 px-3 sm:px-6 pointer-events-none">
        <div
          className={`pointer-events-auto max-w-[1280px] mx-auto xr-glass-nav rounded-full px-4 sm:px-6 transition-all duration-300 ${
            scrolled ? "py-2" : "py-2.5"
          }`}
        >
          <div className="flex items-center justify-between gap-4 sm:gap-8">
            {/* Zone 1: Single-line Brand Wordmark */}
            <Link
              to="/"
              className="flex items-center py-1 shrink-0"
              aria-label="Editable Creative Studio Home"
            >
              <EditableBrandText className="text-[1.3rem] sm:text-[1.42rem]" />
            </Link>

            {/* Zone 2: Minimal Single-Line Navigation Links */}
            <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-6">
              {NAV_ITEMS.map((item) => {
                const active = isNavItemActive(item);
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleNavClick(item)}
                    className={`relative py-1.5 text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer ${
                      active ? "text-ink" : "text-muted hover:text-ink"
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && (
                      <motion.span
                        layoutId="xr-nav-underline"
                        transition={{ type: "spring", stiffness: 460, damping: 36 }}
                        className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#0071e3] dark:bg-[#2997ff] rounded-full"
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Zone 3: Theme Toggle + Primary Action + Compact Mobile Menu Trigger */}
            <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
                className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full text-ink/80 hover:text-ink hover:bg-black/[0.05] dark:hover:bg-white/[0.08] transition-colors cursor-pointer"
              >
                {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              <Link
                to="/contact"
                className="hidden sm:inline-flex xr-btn-primary px-5 py-2 min-h-[38px] text-[13px]"
              >
                Get Started
              </Link>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={mobileMenuOpen}
                className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-ink hover:bg-black/[0.05] dark:hover:bg-white/[0.08] transition-colors cursor-pointer"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Compact, Intentional Mobile Floating Sheet */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.99 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-auto lg:hidden mt-2.5 max-w-[1280px] mx-auto xr-glass-nav rounded-[24px] p-4"
            >
              <nav aria-label="Mobile Navigation" className="grid grid-cols-2 gap-1">
                {NAV_ITEMS.map((item) => {
                  const active = isNavItemActive(item);
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => handleNavClick(item)}
                      className={`text-left px-4 py-3 min-h-[44px] rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                        active
                          ? "bg-black/[0.06] dark:bg-white/[0.1] text-ink"
                          : "text-muted hover:text-ink hover:bg-black/[0.03] dark:hover:bg-white/[0.05]"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </nav>

              <div className="mt-3 pt-3 border-t xr-divider flex items-center justify-between gap-3">
                <Link
                  to="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="xr-btn-primary w-full min-h-[46px] text-sm"
                >
                  <span>Get Started</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Page Body */}
      <main className="relative z-10 flex-1 w-full">{children}</main>

      {/* Minimal Architectural Gallery Footer (DO XR dark footer-ground aesthetic) */}
      <footer className="relative z-10 bg-[#0d1018]/95 backdrop-blur-xl text-[#f3f4f7] border-t border-white/[0.1]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 pt-16 sm:pt-20 pb-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-white/[0.1]">
            {/* Brand & Introduction */}
            <div className="lg:col-span-4 space-y-5">
              <Link to="/" className="inline-block">
                <span className="font-display font-semibold tracking-[-0.035em] leading-none inline-flex items-baseline text-[1.6rem] text-white">
                  Ed
                  <span className="relative inline-block">
                    ı
                    <span
                      aria-hidden="true"
                      className="absolute left-1/2 -translate-x-1/2 top-[0.06em] w-[0.17em] h-[0.17em] rounded-full bg-[#2997ff]"
                    />
                  </span>
                  table
                </span>
              </Link>
              <p className="text-sm text-[#a0a6b2] leading-relaxed max-w-xs">
                Creative technology studio crafting distinctive social media presence, smart
                business software, and modern responsive websites.
              </p>

              <div className="flex items-center gap-2 pt-1">
                <a
                  href={COMPANY_INFO.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Editable Creative Studio Instagram"
                  className="w-10 h-10 rounded-full flex items-center justify-center border border-white/[0.12] text-[#a0a6b2] hover:text-white hover:border-white/30 transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href={COMPANY_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Editable Creative Studio LinkedIn"
                  className="w-10 h-10 rounded-full flex items-center justify-center border border-white/[0.12] text-[#a0a6b2] hover:text-white hover:border-white/30 transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Editable Creative Studio WhatsApp"
                  className="w-10 h-10 rounded-full flex items-center justify-center border border-white/[0.12] text-[#a0a6b2] hover:text-white hover:border-white/30 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Navigation */}
            <div className="lg:col-span-2">
              <h3 className="text-xs font-medium tracking-[0.06em] text-white/50 mb-4">
                Navigation
              </h3>
              <ul className="space-y-2.5 text-sm text-[#c7cbd4]">
                <li>
                  <Link to="/" className="hover:text-white transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/#services" className="hover:text-white transition-colors">
                    Services &amp; Pricing
                  </Link>
                </li>
                <li>
                  <Link to="/#our-works" className="hover:text-white transition-colors">
                    Works
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="hover:text-white transition-colors">
                    About
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-white transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* Services (ONLY Social Media, Software, Website) */}
            <div className="lg:col-span-2">
              <h3 className="text-xs font-medium tracking-[0.06em] text-white/50 mb-4">Services</h3>
              <ul className="space-y-2.5 text-sm text-[#c7cbd4]">
                {STUDIO_SERVICES.map((svc) => (
                  <li key={svc.id}>
                    <Link
                      to={`/contact?service=${encodeURIComponent(svc.category)}`}
                      className="hover:text-white transition-colors"
                    >
                      {svc.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Portfolio (All 5 Real Projects) */}
            <div className="lg:col-span-2">
              <h3 className="text-xs font-medium tracking-[0.06em] text-white/50 mb-4">
                Portfolio
              </h3>
              <ul className="space-y-2.5 text-sm text-[#c7cbd4]">
                {PORTFOLIO_PROJECTS.map((project) => (
                  <li key={project.id}>
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-white transition-colors"
                    >
                      <span>{project.name}</span>
                      <ArrowUpRight className="w-3 h-3 opacity-50 shrink-0" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Details */}
            <div className="lg:col-span-2">
              <h3 className="text-xs font-medium tracking-[0.06em] text-white/50 mb-4">Contact</h3>
              <ul className="space-y-3 text-sm text-[#c7cbd4]">
                <li>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="flex items-start gap-2 hover:text-white transition-colors break-all"
                  >
                    <Mail className="w-4 h-4 text-[#2997ff] shrink-0 mt-0.5" />
                    <span>{COMPANY_INFO.email}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, "")}`}
                    className="flex items-center gap-2 hover:text-white transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#2997ff] shrink-0" />
                    <span>{COMPANY_INFO.phone}</span>
                  </a>
                </li>
                <li className="flex items-start gap-2 text-[#a0a6b2]">
                  <MapPin className="w-4 h-4 text-[#2997ff] shrink-0 mt-0.5" />
                  <span>{COMPANY_INFO.location}</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Legal & Copyright Bar */}
          <div className="pt-7 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#8a909d]">
            <p>© {new Date().getFullYear()} Editable Creative Studio. All rights reserved.</p>

            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
              <button
                type="button"
                onClick={() => setLegalModal("privacy")}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setLegalModal("terms")}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Terms &amp; Conditions
              </button>
              <Link to="/internship" className="hover:text-white transition-colors">
                Internships
              </Link>
              <Link to="/profile" className="hover:text-white transition-colors">
                Client Portal
              </Link>
              <Link to="/admin" className="hover:text-white transition-colors">
                Admin
              </Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Privacy Policy & Terms Modal */}
      <AnimatePresence>
        {legalModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLegalModal(null)}
            className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6 bg-black/55 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="legal-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl max-h-[82vh] overflow-y-auto xr-glass-surface rounded-[24px] p-6 sm:p-8 relative"
            >
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                aria-label="Close legal dialog"
                className="absolute top-5 right-5 w-9 h-9 rounded-full flex items-center justify-center hover:bg-black/[0.06] dark:hover:bg-white/[0.1] text-ink transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {legalModal === "privacy" ? (
                <div className="space-y-4">
                  <p className="text-xs text-muted">Editable Creative Studio · Legal</p>
                  <h2 id="legal-modal-title" className="text-2xl font-display font-medium text-ink">
                    Privacy Policy
                  </h2>
                  <p className="text-sm text-muted leading-relaxed">
                    Editable Creative Studio collects only the information you voluntarily provide
                    through our contact form—including your name, email address, phone number,
                    optional company name, selected service, and project requirements—strictly to
                    respond to your inquiry and deliver requested services.
                  </p>
                  <p className="text-sm text-muted leading-relaxed">
                    We never sell or rent personal data to third parties. To update or remove any
                    submitted inquiry details, email{" "}
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="text-[#0071e3] dark:text-[#2997ff] hover:underline"
                    >
                      {COMPANY_INFO.email}
                    </a>
                    .
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  <p className="text-xs text-muted">Editable Creative Studio · Legal</p>
                  <h2 id="legal-modal-title" className="text-2xl font-display font-medium text-ink">
                    Terms &amp; Conditions
                  </h2>
                  <p className="text-sm text-muted leading-relaxed">
                    All Social Media, Software, and Website engagements with Editable Creative
                    Studio are governed by the deliverables, timelines, and billing cycle confirmed
                    prior to project commencement.
                  </p>
                  <p className="text-sm text-muted leading-relaxed">
                    Domain registration and renewal charges are excluded from the Website package.
                  </p>
                  <p className="text-sm text-muted leading-relaxed">
                    For billing or scope questions, reach out to{" "}
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="text-[#0071e3] dark:text-[#2997ff] hover:underline"
                    >
                      {COMPANY_INFO.email}
                    </a>{" "}
                    or call {COMPANY_INFO.phone}.
                  </p>
                </div>
              )}

              <div className="mt-6 pt-5 border-t xr-divider flex justify-end">
                <button
                  type="button"
                  onClick={() => setLegalModal(null)}
                  className="xr-btn-primary min-h-[42px] px-5 text-xs"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
