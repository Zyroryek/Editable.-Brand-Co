import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  Menu,
  X,
  Moon,
  Sun,
  Volume2,
  VolumeX,
  ArrowUpRight,
  ArrowRight,
  Shield,
  ChevronRight,
  ChevronDown,
  Search,
  ArrowUp
} from "lucide-react";
import { cn } from "@/lib/utils";
import Lenis from "lenis";
import Magnetic from "./Magnetic";
import { playNavigationSound, getSoundEnabled, setSoundEnabled } from "../lib/audio";
import QuickSearchModal from "./QuickSearchModal";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "light");
  const [soundEnabled, setSoundEnabledState] = useState(getSoundEnabled());
  const [scrollProgress, setScrollProgress] = useState(0);
  const location = useLocation();
  const lenisRef = useRef<Lenis | null>(null);

  const toggleTheme = () => {
    playNavigationSound();
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
  };

  const toggleSound = () => {
    const nextVal = !soundEnabled;
    setSoundEnabledState(nextVal);
    setSoundEnabled(nextVal);
    if (nextVal) {
      setTimeout(() => {
        playNavigationSound();
      }, 30);
    }
  };

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    lenisRef.current = lenis;

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      setScrollProgress(totalScroll > 0 ? currentScroll / totalScroll : 0);
    };

    lenis.on("scroll", handleScroll);

    // Cmd+K shortcut
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      lenis.destroy();
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const scrollToTop = () => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0 });
    }
    setIsMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { to: "/packages", label: "Packages", hasDropdown: true },
    { to: "/about", label: "Studio" },
    { to: "/internship", label: "Internship" },
    { to: "/contact", label: "Contact us" },
    { to: "/admin", label: "Admin" },
  ];

  return (
    <div className="relative min-h-screen bg-bg text-ink flex flex-col font-sans transition-colors duration-300">
      {/* Quick Search Spotlight Modal */}
      <QuickSearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />

      {/* Payway Orange Top Scroll Progress Line */}
      <motion.div
        className="fixed top-0 left-0 h-[2.5px] z-[100] origin-left bg-[#ff5500]"
        style={{ scaleX: scrollProgress }}
      />

      {/* Payway-style Frosted Global Navigation Bar */}
      <header className="sticky top-0 z-40 w-full bg-[#fafaf9]/90 dark:bg-[#0c0d12]/90 backdrop-blur-2xl border-b border-black/[0.06] dark:border-white/[0.08] transition-colors">
        <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 h-15 flex items-center justify-between gap-4">
          
          {/* Left: Deloitte-Style Typographic Brandmark (No Logo) */}
          <div className="flex items-center justify-start flex-1 min-w-0">
            <Link
              to="/"
              onClick={playNavigationSound}
              className="inline-flex items-baseline group shrink-0 select-none py-1 transition-opacity hover:opacity-85"
              title="Editable - Home"
            >
              <span className="text-[22px] sm:text-[24px] font-bold tracking-[-0.035em] text-neutral-950 dark:text-white font-sans">
                Editable
              </span>
              <span className="w-2 sm:w-2.5 h-2 sm:h-2.5 rounded-full bg-[#ff5500] inline-block mb-[3px] sm:mb-[4px] ml-1 shrink-0" />
            </Link>
          </div>

          {/* Centered Payway-Style Nav Links */}
          <nav className="hidden md:flex items-center justify-center gap-6 lg:gap-8 flex-shrink-0">
            <Link
              to="/"
              onClick={playNavigationSound}
              className={cn(
                "text-[13px] font-medium transition-colors relative py-1",
                location.pathname === "/"
                  ? "text-ink dark:text-white font-semibold"
                  : "text-neutral-600 dark:text-neutral-400 hover:text-ink dark:hover:text-white"
              )}
            >
              Home
              {location.pathname === "/" && (
                <motion.div
                  layoutId="activeNavIndicator"
                  className="absolute -bottom-1.5 left-0 right-0 h-[2px] bg-[#ff5500] rounded-full"
                />
              )}
            </Link>

            {navLinks.map((link) => {
              const isHash = link.to.includes("#");
              const isActive = !isHash && location.pathname === link.to;

              if (isHash) {
                return (
                  <a
                    key={link.label}
                    href={link.to}
                    onClick={playNavigationSound}
                    className="text-[13px] font-medium text-neutral-600 dark:text-neutral-400 hover:text-ink dark:hover:text-white transition-colors inline-flex items-center gap-1 group"
                  >
                    <span>{link.label}</span>
                    {link.hasDropdown && (
                      <ChevronDown size={13} className="text-neutral-400 group-hover:text-neutral-600 dark:group-hover:text-neutral-200 transition-colors" />
                    )}
                  </a>
                );
              }

              return (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={playNavigationSound}
                  className={cn(
                    "text-[13px] font-medium transition-colors relative py-1 inline-flex items-center gap-1 group",
                    isActive
                      ? "text-ink dark:text-white font-semibold"
                      : "text-neutral-600 dark:text-neutral-400 hover:text-ink dark:hover:text-white"
                  )}
                >
                  <span>{link.label}</span>
                  {link.hasDropdown && (
                    <ChevronDown size={13} className="text-neutral-400 group-hover:text-neutral-600 dark:group-hover:text-neutral-200 transition-colors" />
                  )}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute -bottom-1.5 left-0 right-0 h-[2px] bg-[#ff5500] rounded-full"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Controls: Search, Theme, Audio, Payway Orange CTA Pill */}
          <div className="flex items-center justify-end gap-2 sm:gap-3 flex-1 min-w-0">
            {/* Quick Search Spotlight Button */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="px-2.5 py-1 rounded-full text-neutral-500 hover:text-ink dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors flex items-center gap-1.5 cursor-pointer text-xs"
              title="Quick Search (Cmd+K)"
            >
              <Search size={14} />
              <span className="hidden lg:inline text-[11px] font-mono text-muted">⌘K</span>
            </button>

            <button
              onClick={toggleTheme}
              className="w-7 h-7 flex items-center justify-center rounded-full text-neutral-600 dark:text-neutral-300 hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
              title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            >
              <AnimatePresence mode="wait">
                {theme === "light" ? (
                  <motion.div
                    key="light"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.15 }}
                  >
                    <Moon size={14} />
                  </motion.div>
                ) : (
                  <motion.div
                    key="dark"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.15 }}
                  >
                    <Sun size={14} className="text-amber-400" />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>

            <button
              onClick={toggleSound}
              className={cn(
                "w-7 h-7 hidden sm:flex items-center justify-center rounded-full text-neutral-600 dark:text-neutral-300 hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer",
                !soundEnabled && "opacity-35"
              )}
              title={soundEnabled ? "Mute interactive audio" : "Enable interactive audio"}
            >
              {soundEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
            </button>

            {/* Payway Signature Vibrant Orange CTA Pill Button */}
            <Link
              to="/packages"
              onClick={playNavigationSound}
              className="rounded-[14px] sm:rounded-[16px] px-4 sm:px-5 py-2 bg-[#ff5500] hover:bg-[#ff4000] text-white font-semibold text-xs sm:text-sm shadow-[0_3px_12px_rgba(255,85,0,0.3)] transition-all hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap inline-flex items-center gap-1.5"
            >
              <span>Start a project</span>
            </Link>

            {/* Mobile Hamburger Toggle */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => {
                  playNavigationSound();
                  setIsMenuOpen(!isMenuOpen);
                }}
                className="w-8 h-8 flex items-center justify-center rounded-full text-ink hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Toggle menu"
              >
                {isMenuOpen ? <X size={16} /> : <Menu size={16} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown with Payway Frosted Style */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="md:hidden overflow-hidden border-t border-black/[0.06] dark:border-white/[0.08] bg-[#fafaf9]/98 dark:bg-[#0c0d12]/98 backdrop-blur-2xl px-6 py-6"
            >
              <div className="flex flex-col space-y-3">
                <Link
                  to="/"
                  onClick={() => {
                    playNavigationSound();
                    setIsMenuOpen(false);
                  }}
                  className={cn(
                    "text-base font-medium transition-colors block py-1.5",
                    location.pathname === "/" ? "text-[#ff5500] font-semibold" : "text-neutral-700 dark:text-neutral-300 hover:text-[#ff5500]"
                  )}
                >
                  Home
                </Link>

                {navLinks.map((link) => {
                  const isHash = link.to.includes("#");
                  const isActive = !isHash && location.pathname === link.to;

                  return (
                    <div key={link.label}>
                      {isHash ? (
                        <a
                          href={link.to}
                          onClick={() => {
                            playNavigationSound();
                            setIsMenuOpen(false);
                          }}
                          className="text-base font-medium text-neutral-600 dark:text-neutral-300 hover:text-[#ff5500] transition-colors block py-1.5"
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link
                          to={link.to}
                          onClick={() => {
                            playNavigationSound();
                            setIsMenuOpen(false);
                          }}
                          className={cn(
                            "text-base font-medium transition-colors block py-1.5",
                            isActive ? "text-[#ff5500] font-semibold" : "text-neutral-700 dark:text-neutral-300 hover:text-[#ff5500]"
                          )}
                        >
                          {link.label}
                        </Link>
                      )}
                    </div>
                  );
                })}

                {/* Mobile CTA Button */}
                <div className="pt-4 border-t border-black/[0.06] dark:border-white/[0.08]">
                  <Link
                    to="/packages"
                    onClick={() => {
                      playNavigationSound();
                      setIsMenuOpen(false);
                    }}
                    className="apple-pill-btn w-full text-sm py-2.5"
                  >
                    <span>Start a project</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main App Content */}
      <main className="app-content flex-grow w-full">
        {children}
      </main>

      {/* Modern Apple-style Directory Footer */}
      <footer className="relative pt-12 pb-10 bg-[#f5f5f7] dark:bg-[#161617] text-[#86868b] dark:text-[#a1a1a6] text-[12px] leading-normal border-t border-black/[0.06] dark:border-white/[0.08] transition-colors">
        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16">
          
          {/* Apple-style Small Print Footnotes */}
          <div className="pb-6 mb-8 border-b border-black/[0.08] dark:border-white/[0.08] space-y-2 text-[11px] leading-relaxed text-neutral-500 dark:text-neutral-400">
            <p>
              1. Sprint turnaround estimates (2–4 weeks) begin upon receipt of initial brief inputs and scheduled studio kick-off confirmation. Deliverables include commercial ownership transfer and production code repositories.
            </p>
            <p>
              2. Productized sprint pricing is transparent and guaranteed with zero recurring agency overhead. Custom enterprise requirements, micro-service architectures, and specialized integrations are scoped via studio consultation.
            </p>
            <p>
              3. Client administrative access is strictly managed via secure passkey credentials for verified Editable partners.
            </p>
          </div>

          {/* Apple Directory Columns */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-6 sm:gap-8 mb-10">
            
            {/* Column 1: Sprints & Solutions */}
            <div className="space-y-3">
              <h3 className="text-[12px] font-semibold text-[#1d1d1f] dark:text-[#f5f5f7]">
                Productized Sprints
              </h3>
              <ul className="space-y-2 text-[12px]">
                <li>
                  <Link to="/packages" className="hover:text-[#1d1d1f] dark:hover:text-white transition-colors">
                    Startup Launch Kit
                  </Link>
                </li>
                <li>
                  <Link to="/packages" className="hover:text-[#1d1d1f] dark:hover:text-white transition-colors">
                    Brand Starter Sprint
                  </Link>
                </li>
                <li>
                  <Link to="/packages" className="hover:text-[#1d1d1f] dark:hover:text-white transition-colors">
                    Digital Web Launch
                  </Link>
                </li>
                <li>
                  <Link to="/packages" className="hover:text-[#1d1d1f] dark:hover:text-white transition-colors">
                    Product &amp; SaaS UI/UX
                  </Link>
                </li>
                <li>
                  <Link to="/packages" className="hover:text-[#1d1d1f] dark:hover:text-white transition-colors">
                    48-Hour UX Audit
                  </Link>
                </li>
                <li>
                  <Link to="/packages" className="hover:text-[#1d1d1f] dark:hover:text-white transition-colors">
                    Editable Care Retainer
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 2: Studio */}
            <div className="space-y-3">
              <h3 className="text-[12px] font-semibold text-[#1d1d1f] dark:text-[#f5f5f7]">
                Studio
              </h3>
              <ul className="space-y-2 text-[12px]">
                <li>
                  <Link to="/about" className="hover:text-[#1d1d1f] dark:hover:text-white transition-colors">
                    About Editable
                  </Link>
                </li>
                <li>
                  <Link to="/profile" className="hover:text-[#1d1d1f] dark:hover:text-white transition-colors">
                    Client Space
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="hover:text-[#1d1d1f] dark:hover:text-white transition-colors">
                    Studio Philosophy
                  </Link>
                </li>
                <li>
                  <Link to="/packages" className="hover:text-[#1d1d1f] dark:hover:text-white transition-colors">
                    Brand-to-Website
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Talent & Careers */}
            <div className="space-y-3">
              <h3 className="text-[12px] font-semibold text-[#1d1d1f] dark:text-[#f5f5f7]">
                Talent &amp; Programs
              </h3>
              <ul className="space-y-2 text-[12px]">
                <li>
                  <Link to="/internship" className="hover:text-[#1d1d1f] dark:hover:text-white transition-colors">
                    UI/UX Internship
                  </Link>
                </li>
                <li>
                  <Link to="/internship" className="hover:text-[#1d1d1f] dark:hover:text-white transition-colors">
                    Social &amp; Growth Track
                  </Link>
                </li>
                <li>
                  <Link to="/internship" className="hover:text-[#1d1d1f] dark:hover:text-white transition-colors">
                    Mentorship Curriculum
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="hover:text-[#1d1d1f] dark:hover:text-white transition-colors">
                    Studio Values
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 4: Connect & Account */}
            <div className="space-y-3">
              <h3 className="text-[12px] font-semibold text-[#1d1d1f] dark:text-[#f5f5f7]">
                Connect &amp; Account
              </h3>
              <ul className="space-y-2 text-[12px]">
                <li>
                  <Link to="/contact" className="hover:text-[#1d1d1f] dark:hover:text-white transition-colors">
                    Schedule Kickoff
                  </Link>
                </li>
                <li>
                  <a href="mailto:editablecreativestudio@gmail.com" className="hover:text-[#1d1d1f] dark:hover:text-white transition-colors">
                    Studio Mail
                  </a>
                </li>
                <li>
                  <a href="https://wa.me/917604969891" target="_blank" rel="noreferrer" className="hover:text-[#1d1d1f] dark:hover:text-white transition-colors">
                    WhatsApp Direct
                  </a>
                </li>
                <li>
                  <a href="https://www.instagram.com/editablecompany.co.in" target="_blank" rel="noreferrer" className="hover:text-[#1d1d1f] dark:hover:text-white transition-colors">
                    Instagram
                  </a>
                </li>
                <li>
                  <Link to="/admin" className="hover:text-[#ff5500] transition-colors">
                    Admin Portal
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 5: Apple Values / Craft Statement */}
            <div className="col-span-2 sm:col-span-4 lg:col-span-1 space-y-3">
              <h3 className="text-[12px] font-semibold text-[#1d1d1f] dark:text-[#f5f5f7]">
                About Editable
              </h3>
              <p className="text-[11px] text-neutral-500 dark:text-neutral-400 leading-relaxed">
                Design-led studio uniting Brand Identity, High-Performance Code, and Kinetic Motion for ambitious companies worldwide.
              </p>
              <div className="pt-1">
                <Link
                  to="/packages"
                  className="apple-link text-[11px]"
                >
                  <span>Explore Lineup</span>
                  <ChevronRight size={11} />
                </Link>
              </div>
            </div>

          </div>

          {/* Bottom Apple-style Sub-footer Bar */}
          <div className="pt-6 border-t border-black/[0.08] dark:border-white/[0.08] flex flex-col md:flex-row justify-between items-start md:items-center gap-3 text-[11px] text-neutral-500 dark:text-neutral-400">
            
            {/* Copyright & Legal Links */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
              <span>Copyright © {new Date().getFullYear()} Editable Creative Studio. All rights reserved.</span>
              <div className="flex flex-wrap items-center gap-3">
                <Link to="/contact" className="hover:text-[#1d1d1f] dark:hover:text-white transition-colors">
                  Privacy Policy
                </Link>
                <span>|</span>
                <Link to="/packages" className="hover:text-[#1d1d1f] dark:hover:text-white transition-colors">
                  Terms of Use
                </Link>
                <span>|</span>
                <Link to="/about" className="hover:text-[#1d1d1f] dark:hover:text-white transition-colors">
                  Sales Policy
                </Link>
                <span>|</span>
                <Link to="/contact" className="hover:text-[#1d1d1f] dark:hover:text-white transition-colors">
                  Site Map
                </Link>
              </div>
            </div>

            {/* Locale Indicator */}
            <div className="flex items-center gap-1.5 text-neutral-600 dark:text-neutral-400 hover:text-ink dark:hover:text-white transition-colors">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span>India HQ &bull; Global Delivery</span>
            </div>

          </div>

        </div>
      </footer>

      {/* Apple / Microsoft Floating Back-to-Top Pill */}
      <AnimatePresence>
        {scrollProgress > 0.2 && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 z-40 p-2.5 rounded-full bg-white/90 dark:bg-[#151924]/90 backdrop-blur-xl border border-black/[0.08] dark:border-white/[0.1] text-muted hover:text-ink shadow-[0_4px_20px_rgba(0,0,0,0.08)] hover:scale-105 active:scale-95 transition-all cursor-pointer"
            title="Back to Top"
          >
            <ArrowUp size={16} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

