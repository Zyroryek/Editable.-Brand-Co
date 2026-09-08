import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Moon, Sun, Volume2, VolumeX, ArrowUpRight, ArrowRight, Shield } from "lucide-react";
import { cn } from "@/lib/utils";
import Lenis from "lenis";
import Magnetic from "./Magnetic";
import { playNavigationSound, getSoundEnabled, setSoundEnabled } from "../lib/audio";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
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

    return () => {
      lenis.destroy();
    };
  }, []);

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
    { to: "/", label: "Home" },
    { to: "/#portfolio-section", label: "Work" },
    { to: "/packages", label: "Services & Packages" },
    { to: "/about", label: "About" },
    { to: "/internship", label: "Internship" },
    { to: "/profile", label: "Profile" },
    { to: "/contact", label: "Contact" },
    { to: "/admin", label: "Admin" },
  ];

  return (
    <div className="relative min-h-screen bg-bg text-ink flex flex-col font-sans transition-colors duration-300">
      {/* Subtle Top Scroll Progress Line */}
      <motion.div
        className="fixed top-0 left-0 h-[2px] z-[100] origin-left bg-accent"
        style={{ scaleX: scrollProgress }}
      />

      {/* Modern Minimalist Navigation Bar (Microsoft Fluent Style) */}
      <header className="sticky top-0 z-50 w-full bg-white/95 dark:bg-[#111111]/95 backdrop-blur-md border-b border-neutral-200 dark:border-neutral-800 transition-colors">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-6">
          
          {/* Left: Brand Logo */}
          <div className="flex items-center gap-8">
            <Link
              to="/"
              onClick={playNavigationSound}
              className="flex items-center gap-2.5 text-ink hover:text-accent transition-colors group"
            >
              <div className="w-5 h-5 rounded-[2px] overflow-hidden border border-neutral-200 dark:border-neutral-700 bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center shrink-0">
                <img
                  src="/logo.jpg"
                  alt="Editable"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="font-display font-semibold text-lg tracking-tight text-ink">
                Editable
              </span>
            </Link>

            {/* Clean Minimal Text Nav Links */}
            <nav className="hidden md:flex items-center gap-6 lg:gap-7">
              {navLinks.map((link) => {
                const isHash = link.to.includes("#");
                const isActive = !isHash && location.pathname === link.to;

                if (isHash) {
                  return (
                    <a
                      key={link.label}
                      href={link.to}
                      onClick={playNavigationSound}
                      className="text-xs font-normal text-neutral-600 dark:text-neutral-300 hover:text-accent dark:hover:text-accent transition-colors py-1"
                    >
                      {link.label}
                    </a>
                  );
                }

                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={playNavigationSound}
                    className={cn(
                      "text-xs font-normal transition-colors relative py-1",
                      isActive
                        ? "text-accent font-semibold"
                        : "text-neutral-600 dark:text-neutral-300 hover:text-accent dark:hover:text-accent"
                    )}
                  >
                    {link.label}
                    {isActive && (
                      <motion.div
                        layoutId="activeNavIndicator"
                        className="absolute -bottom-1 left-0 right-0 h-[2px] bg-accent"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Rightmost Controls (Theme, Audio, Mobile Hamburger, CTA) */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              onClick={toggleTheme}
              className="w-8 h-8 flex items-center justify-center rounded-[2px] border border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-300 hover:border-accent hover:text-accent hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-all cursor-pointer"
              title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            >
              <AnimatePresence mode="wait">
                {theme === "light" ? (
                  <motion.div
                    key="light"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <Moon size={14} />
                  </motion.div>
                ) : (
                  <motion.div
                    key="dark"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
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
                "w-8 h-8 hidden sm:flex items-center justify-center rounded-[2px] border border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-300 hover:border-accent hover:text-accent hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-all cursor-pointer",
                !soundEnabled && "opacity-40"
              )}
              title={soundEnabled ? "Mute interactive audio" : "Enable interactive audio"}
            >
              {soundEnabled ? <Volume2 size={13} /> : <VolumeX size={13} />}
            </button>

            {/* Quick Admin Portal Button */}
            <Link
              to="/admin"
              onClick={playNavigationSound}
              className={cn(
                "h-8 px-2.5 hidden sm:inline-flex items-center gap-1.5 rounded-[2px] border text-xs font-semibold transition-all cursor-pointer",
                location.pathname === "/admin"
                  ? "border-accent bg-accent/10 text-accent font-semibold"
                  : "border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-300 hover:border-accent hover:text-accent hover:bg-neutral-100 dark:hover:bg-neutral-800"
              )}
              title="Admin Portal"
            >
              <Shield size={13} />
              <span>Admin</span>
            </Link>

            {/* Mobile Hamburger */}
            <div className="md:hidden">
              <button
                onClick={() => {
                  playNavigationSound();
                  setIsMenuOpen(!isMenuOpen);
                }}
                className="w-8 h-8 flex items-center justify-center rounded-[2px] border border-neutral-200 dark:border-neutral-800 text-ink hover:text-accent transition-all cursor-pointer"
                aria-label="Toggle menu"
              >
                {isMenuOpen ? <X size={16} /> : <Menu size={16} />}
              </button>
            </div>

            {/* Microsoft Style Solid Action Button */}
            <Link
              to="/packages"
              onClick={playNavigationSound}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-accent hover:bg-accent-alt text-white rounded-[2px] text-xs font-semibold tracking-normal transition-colors shadow-xs whitespace-nowrap cursor-pointer"
            >
              <span>Start a project</span>
              <ArrowUpRight size={13} />
            </Link>
          </div>
        </div>

        {/* Mobile Dropdown with Clean Minimalist Styling */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="md:hidden overflow-hidden border-t border-neutral-200 dark:border-neutral-800 bg-white/95 dark:bg-[#18181b]/95 backdrop-blur-md px-6 py-6 shadow-xl"
            >
              <div className="flex flex-col space-y-3">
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
                          className="text-sm font-medium text-neutral-600 dark:text-neutral-300 hover:text-accent transition-colors block py-1"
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
                            "text-sm font-medium transition-colors block py-1",
                            isActive ? "text-accent font-semibold" : "text-neutral-600 dark:text-neutral-300 hover:text-accent"
                          )}
                        >
                          {link.label}
                        </Link>
                      )}
                    </div>
                  );
                })}

                {/* Mobile CTA Button */}
                <div className="pt-3 border-t border-neutral-200 dark:border-neutral-800">
                  <Link
                    to="/packages"
                    onClick={() => {
                      playNavigationSound();
                      setIsMenuOpen(false);
                    }}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-accent text-white rounded-[2px] text-xs font-semibold tracking-normal shadow-xs cursor-pointer"
                  >
                    <span>Start a project</span>
                    <ArrowUpRight size={13} />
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

      {/* Modern Minimalist Microsoft-style Structured Footer */}
      <footer className="relative pt-16 pb-12 border-t border-neutral-200 dark:border-neutral-800 bg-neutral-100/60 dark:bg-[#161616] text-neutral-600 dark:text-neutral-300 transition-colors">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12 mb-16">
            
            {/* Column 1: Sprints & Solutions */}
            <div className="space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-900 dark:text-white">
                Sprints &amp; Solutions
              </h3>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link to="/packages" className="hover:text-accent hover:underline transition-all">
                    The Startup Launch Kit
                  </Link>
                </li>
                <li>
                  <Link to="/packages" className="hover:text-accent hover:underline transition-all">
                    Brand Starter Sprint
                  </Link>
                </li>
                <li>
                  <Link to="/packages" className="hover:text-accent hover:underline transition-all">
                    Digital Web Launch
                  </Link>
                </li>
                <li>
                  <Link to="/packages" className="hover:text-accent hover:underline transition-all">
                    Product &amp; SaaS UI/UX
                  </Link>
                </li>
                <li>
                  <Link to="/packages" className="hover:text-accent hover:underline transition-all">
                    48-Hour UX Audit
                  </Link>
                </li>
                <li>
                  <Link to="/packages" className="hover:text-accent hover:underline transition-all">
                    Editable Care Retainer
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 2: Studio & Work */}
            <div className="space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-900 dark:text-white">
                Studio &amp; Company
              </h3>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link to="/about" className="hover:text-accent hover:underline transition-all">
                    About Editable
                  </Link>
                </li>
                <li>
                  <a href="/#portfolio-section" className="hover:text-accent hover:underline transition-all">
                    Selected Work
                  </a>
                </li>
                <li>
                  <Link to="/profile" className="hover:text-accent hover:underline transition-all">
                    Founder Profile
                  </Link>
                </li>
                <li>
                  <Link to="/internship" className="hover:text-accent hover:underline transition-all">
                    Internship Program
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="hover:text-accent hover:underline transition-all">
                    Studio Philosophy
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Connect & Inquiries */}
            <div className="space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-900 dark:text-white">
                Connect &amp; Inquiries
              </h3>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link to="/contact" className="hover:text-accent hover:underline transition-all">
                    Book Studio Kickoff
                  </Link>
                </li>
                <li>
                  <a href="mailto:editablecreativestudio@gmail.com" className="hover:text-accent hover:underline transition-all">
                    editablecreativestudio@gmail.com
                  </a>
                </li>
                <li>
                  <a href="https://wa.me/917604969891" target="_blank" rel="noreferrer" className="hover:text-accent hover:underline transition-all">
                    +91 76049 69891 (WhatsApp)
                  </a>
                </li>
                <li>
                  <a href="https://www.instagram.com/editablecompany.co.in" target="_blank" rel="noreferrer" className="hover:text-accent hover:underline transition-all">
                    Instagram: @editablecompany.co.in
                  </a>
                </li>
                <li>
                  <Link to="/admin" className="hover:text-accent hover:underline transition-all text-neutral-400">
                    Admin Portal
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 4: About Studio Statement */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-[2px] overflow-hidden border border-neutral-200 dark:border-neutral-700 bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center shrink-0">
                  <img
                    src="/logo.jpg"
                    alt="Editable Studio"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-900 dark:text-white">
                  Editable Creative Studio
                </h3>
              </div>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                Design-led creative technology studio combining Brand Identity, Modern UI/UX, Full-Stack Code, and Kinetic Motion for ambitious founders.
              </p>
              <div className="pt-2">
                <Link
                  to="/packages"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-accent hover:underline"
                >
                  <span>Explore all engagements</span>
                  <ArrowRight size={12} />
                </Link>
              </div>
            </div>

          </div>

          {/* Bottom Microsoft-style Sub-footer Bar */}
          <div className="pt-8 border-t border-neutral-200 dark:border-neutral-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs text-neutral-500 dark:text-neutral-400">
            
            {/* Region / Language Indicator */}
            <div className="flex items-center gap-2">
              <span className="text-sm">🌐</span>
              <span className="font-normal text-xs text-neutral-600 dark:text-neutral-300">English (India)</span>
            </div>

            {/* Copyright & Legal Links */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-xs">
              <Link to="/contact" className="hover:text-accent hover:underline transition-colors">
                Contact Studio
              </Link>
              <Link to="/about" className="hover:text-accent hover:underline transition-colors">
                Privacy Policy
              </Link>
              <Link to="/packages" className="hover:text-accent hover:underline transition-colors">
                Terms of Service
              </Link>
              <span>© {new Date().getFullYear()} Editable Creative Studio.</span>
            </div>

          </div>

        </div>
      </footer>
    </div>
  );
}

