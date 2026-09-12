import React, { useState, useEffect, useRef, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Sparkles,
  Zap,
  Play,
  Pause,
  Layers,
  ChevronRight
} from "lucide-react";
import { PackageItem, PRODUCTIZED_SPRINTS, SPECIALIZED_OFFERINGS } from "../data/studioData";

// Curated 6 core packages for a balanced 3D hexagonal orbit
const ORBIT_PACKAGES: PackageItem[] = [
  PRODUCTIZED_SPRINTS[2], // 01: The Startup Launch Kit (Flagship)
  PRODUCTIZED_SPRINTS[0], // 02: Brand Starter Sprint
  PRODUCTIZED_SPRINTS[1], // 03: Digital Web Sprint
  PRODUCTIZED_SPRINTS[3], // 04: Product & SaaS UI/UX Sprint
  SPECIALIZED_OFFERINGS[0], // 05: 48-Hour UI/UX Audit
  SPECIALIZED_OFFERINGS[1], // 06: Motion Branding & Identity
];

// Aesthetic category badge mapping with light and dark colorways
interface CategoryBadgeConfig {
  label: string;
  darkColor: string;
  darkBorder: string;
  darkBg: string;
  lightColor: string;
  lightBorder: string;
  lightBg: string;
}

const CATEGORY_TAGS: Record<string, CategoryBadgeConfig> = {
  "startup-launch-kit": {
    label: "Flagship All-in-One",
    darkColor: "text-amber-400",
    darkBorder: "border-amber-500/40",
    darkBg: "bg-amber-500/10",
    lightColor: "text-amber-700",
    lightBorder: "border-amber-300",
    lightBg: "bg-amber-50"
  },
  "brand-starter": {
    label: "Brand Identity",
    darkColor: "text-orange-400",
    darkBorder: "border-orange-500/40",
    darkBg: "bg-orange-500/10",
    lightColor: "text-orange-700",
    lightBorder: "border-orange-300",
    lightBg: "bg-orange-50"
  },
  "digital-web": {
    label: "Production Web",
    darkColor: "text-indigo-400",
    darkBorder: "border-indigo-500/40",
    darkBg: "bg-indigo-500/10",
    lightColor: "text-indigo-700",
    lightBorder: "border-indigo-300",
    lightBg: "bg-indigo-50"
  },
  "product-design": {
    label: "SaaS & Product UI",
    darkColor: "text-purple-400",
    darkBorder: "border-purple-500/40",
    darkBg: "bg-purple-500/10",
    lightColor: "text-purple-700",
    lightBorder: "border-purple-300",
    lightBg: "bg-purple-50"
  },
  "ux-audit": {
    label: "Conversion Audit",
    darkColor: "text-emerald-400",
    darkBorder: "border-emerald-500/40",
    darkBg: "bg-emerald-500/10",
    lightColor: "text-emerald-700",
    lightBorder: "border-emerald-300",
    lightBg: "bg-emerald-50"
  },
  "motion-branding": {
    label: "Kinetic Motion",
    darkColor: "text-pink-400",
    darkBorder: "border-pink-500/40",
    darkBg: "bg-pink-500/10",
    lightColor: "text-pink-700",
    lightBorder: "border-pink-300",
    lightBg: "bg-pink-50"
  }
};

export default function PackagesOrbit3D() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStartX, setDragStartX] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [windowWidth, setWindowWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1200
  );

  // Dynamic Theme State (observes documentElement class changes in real-time)
  const [isDark, setIsDark] = useState(() => {
    if (typeof document !== "undefined") {
      return document.documentElement.classList.contains("dark");
    }
    return false;
  });

  useEffect(() => {
    const checkTheme = () => {
      if (typeof document !== "undefined") {
        setIsDark(document.documentElement.classList.contains("dark"));
      }
    };

    checkTheme();

    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"]
    });

    window.addEventListener("storage", checkTheme);

    return () => {
      observer.disconnect();
      window.removeEventListener("storage", checkTheme);
    };
  }, []);

  const containerRef = useRef<HTMLDivElement>(null);
  const autoPlayTimerRef = useRef<NodeJS.Timeout | null>(null);
  const navigate = useNavigate();

  const total = ORBIT_PACKAGES.length;

  // Responsive orbit radius calculations
  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const radiusX = windowWidth < 640 ? 150 : windowWidth < 1024 ? 240 : 340;
  const radiusZ = windowWidth < 640 ? 110 : windowWidth < 1024 ? 140 : 190;

  // Navigate next / prev
  const next = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const prev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  // Automatic orbit rotation interval (steps every 3.8 seconds)
  useEffect(() => {
    if (!isAutoPlaying || isHovered || isDragging) {
      if (autoPlayTimerRef.current) {
        clearInterval(autoPlayTimerRef.current);
        autoPlayTimerRef.current = null;
      }
      return;
    }

    autoPlayTimerRef.current = setInterval(() => {
      next();
    }, 3800);

    return () => {
      if (autoPlayTimerRef.current) {
        clearInterval(autoPlayTimerRef.current);
      }
    };
  }, [isAutoPlaying, isHovered, isDragging, next]);

  // Touch and mouse drag handlers for natural 3D rotational dragging
  const handleDragStart = (clientX: number) => {
    setIsDragging(true);
    setDragStartX(clientX);
    setDragOffset(0);
  };

  const handleDragMove = (clientX: number) => {
    if (!isDragging) return;
    const delta = clientX - dragStartX;
    setDragOffset(delta);
  };

  const handleDragEnd = () => {
    if (!isDragging) return;
    setIsDragging(false);
    // If dragged sufficiently, shift active index
    if (dragOffset < -50) {
      next();
    } else if (dragOffset > 50) {
      prev();
    }
    setDragOffset(0);
  };

  const activePackage = ORBIT_PACKAGES[activeIndex];
  const activeBadgeInfo = CATEGORY_TAGS[activePackage.id] || {
    label: "Creative Sprint",
    darkColor: "text-purple-400",
    darkBorder: "border-purple-500/40",
    darkBg: "bg-purple-500/10",
    lightColor: "text-purple-700",
    lightBorder: "border-purple-300",
    lightBg: "bg-purple-50"
  };

  return (
    <section
      id="packages-3d-orbit"
      className={`py-20 lg:py-28 relative overflow-hidden transition-colors duration-500 select-none border-y ${
        isDark
          ? "bg-[#07070d] text-white border-white/[0.08]"
          : "bg-[#f8f9fc] text-neutral-900 border-black/[0.08]"
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        if (isDragging) handleDragEnd();
      }}
    >
      {/* Dynamic Cosmic / Neon Glow Backdrop */}
      <div
        className="absolute inset-0 pointer-events-none transition-all duration-700"
        style={{
          background: isDark
            ? `
              radial-gradient(ellipse 65% 55% at 50% 45%, rgba(147, 51, 234, 0.16), transparent 70%),
              radial-gradient(ellipse 45% 40% at 50% 60%, rgba(255, 85, 0, 0.12), transparent 75%),
              radial-gradient(circle 800px at 50% -100px, rgba(99, 102, 241, 0.1), transparent 60%)
            `
            : `
              radial-gradient(ellipse 65% 55% at 50% 45%, rgba(147, 51, 234, 0.08), transparent 70%),
              radial-gradient(ellipse 45% 40% at 50% 60%, rgba(255, 85, 0, 0.08), transparent 75%),
              radial-gradient(circle 800px at 50% -100px, rgba(99, 102, 241, 0.06), transparent 60%)
            `
        }}
      />

      {/* Subtle Perspective Cyber Grid Floor */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-700"
        style={{
          opacity: isDark ? 0.22 : 0.16,
          backgroundImage: isDark
            ? `
              linear-gradient(to right, rgba(255, 255, 255, 0.05) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(255, 255, 255, 0.05) 1px, transparent 1px)
            `
            : `
              linear-gradient(to right, rgba(0, 0, 0, 0.06) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(0, 0, 0, 0.06) 1px, transparent 1px)
            `,
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(ellipse at 50% 50%, black 30%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse at 50% 50%, black 30%, transparent 75%)"
        }}
      />

      <div className="w-full max-w-[1600px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 relative z-10">
        
        {/* 1. SECTION HEADER */}
        <div
          className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-8 border-b text-xs font-mono transition-colors duration-500 ${
            isDark ? "border-white/[0.08]" : "border-black/[0.08]"
          }`}
        >
          <div
            className={`flex items-center gap-2.5 ${
              isDark ? "text-neutral-300" : "text-neutral-700"
            }`}
          >
            <span
              className={`font-semibold tracking-wider ${
                isDark ? "text-purple-400" : "text-purple-600"
              }`}
            >
              SELECTED SPRINTS // 03
            </span>
            <span
              className={`w-1.5 h-1.5 rounded-full animate-pulse ${
                isDark ? "bg-purple-500" : "bg-purple-600"
              }`}
            />
            <span
              className={`tracking-widest uppercase ${
                isDark ? "text-neutral-400" : "text-neutral-500"
              }`}
            >
              INTERACTIVE 3D ORBIT
            </span>
          </div>

          <div
            className={`flex items-center gap-3 text-[11px] font-sans ${
              isDark ? "text-neutral-400" : "text-neutral-500"
            }`}
          >
            <span className="hidden md:inline">
              Drag, swipe or tap arrows &middot; Click front card to choose
            </span>
            <button
              onClick={() => setIsAutoPlaying((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border transition-colors cursor-pointer ${
                isDark
                  ? "bg-white/[0.06] border-white/[0.1] hover:bg-white/[0.12] text-neutral-300"
                  : "bg-white border-black/[0.08] hover:bg-neutral-100 text-neutral-700 shadow-xs"
              }`}
              title={isAutoPlaying ? "Pause automatic orbit" : "Resume automatic orbit"}
            >
              {isAutoPlaying ? <Pause size={10} /> : <Play size={10} />}
              <span className="text-[10px] uppercase font-mono tracking-wider">
                {isAutoPlaying ? "Auto Orbit" : "Paused"}
              </span>
            </button>
          </div>
        </div>

        {/* 2. 3D ORBIT STAGE */}
        <div
          ref={containerRef}
          className="relative w-full h-[520px] sm:h-[560px] md:h-[600px] flex items-center justify-center cursor-grab active:cursor-grabbing overflow-visible my-4"
          style={{
            perspective: "1300px",
            perspectiveOrigin: "50% 50%"
          }}
          onMouseDown={(e) => handleDragStart(e.clientX)}
          onMouseMove={(e) => handleDragMove(e.clientX)}
          onMouseUp={handleDragEnd}
          onTouchStart={(e) => handleDragStart(e.touches[0].clientX)}
          onTouchMove={(e) => handleDragMove(e.touches[0].clientX)}
          onTouchEnd={handleDragEnd}
        >
          {/* Subtle Elliptical Orbit Rings for Depth */}
          <div
            className={`absolute w-[600px] sm:w-[840px] lg:w-[1040px] h-[220px] sm:h-[280px] lg:h-[320px] rounded-[50%] border pointer-events-none transition-all duration-700 ${
              isDark ? "border-purple-500/20" : "border-purple-600/20"
            }`}
            style={{
              transform: "rotateX(72deg) translateZ(-60px)",
              boxShadow: isDark
                ? "0 0 50px rgba(168, 85, 247, 0.12)"
                : "0 0 50px rgba(147, 51, 234, 0.08)"
            }}
          />

          {/* Cards Container with Preserve 3D */}
          <div
            className="relative w-full h-full flex items-center justify-center"
            style={{ transformStyle: "preserve-3d" }}
          >
            {ORBIT_PACKAGES.map((pkg, idx) => {
              // Calculate shortest angular difference on the circle
              let diff = (idx - activeIndex) % total;
              if (diff > total / 2) diff -= total;
              if (diff < -total / 2) diff += total;

              // Apply drag scrub offset smoothly (1px drag ~ 0.35 deg)
              const dragAngle = isDragging ? (dragOffset / windowWidth) * 120 : 0;
              const angleDeg = diff * (360 / total) + dragAngle;
              const rad = (angleDeg * Math.PI) / 180;

              // Trigonometric 3D placement
              const x = Math.sin(rad) * radiusX;
              const z = (Math.cos(rad) - 1) * radiusZ;
              const rotY = -angleDeg * 0.72; // slight tilt toward camera
              const isFront = diff === 0;
              const isNear = Math.abs(diff) === 1;

              // Scale & Opacity curves
              const scale = 0.82 + 0.24 * Math.max(0, Math.cos(rad));
              const opacity = isFront
                ? 1.0
                : isNear
                ? 0.78
                : Math.max(0.18, (Math.cos(rad) + 0.3) / 1.3);

              const zIndex = Math.round(100 + Math.cos(rad) * 60);
              const badgeCfg = CATEGORY_TAGS[pkg.id] || {
                label: "Creative Sprint",
                darkColor: "text-purple-400",
                darkBorder: "border-purple-500/40",
                darkBg: "bg-purple-500/10",
                lightColor: "text-purple-700",
                lightBorder: "border-purple-300",
                lightBg: "bg-purple-50"
              };

              const displayNum = `[ 0${idx + 1} ]`;

              return (
                <div
                  key={pkg.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (!isFront) {
                      setActiveIndex(idx);
                    } else {
                      navigate(`/contact?package=${pkg.ctaParam}`);
                    }
                  }}
                  className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] sm:w-[320px] md:w-[340px] h-[450px] sm:h-[490px] md:h-[510px] rounded-[28px] p-6 sm:p-7 flex flex-col justify-between cursor-pointer ${
                    isFront
                      ? isDark
                        ? "ring-2 ring-purple-500/70"
                        : "ring-2 ring-purple-500/50"
                      : isDark
                      ? "hover:border-purple-400/40"
                      : "hover:border-purple-500/40"
                  }`}
                  style={{
                    transform: `translateX(${x}px) translateZ(${z}px) rotateY(${rotY}deg) scale(${scale})`,
                    zIndex,
                    opacity,
                    transformStyle: "preserve-3d",
                    transition: isDragging
                      ? "none"
                      : "transform 0.65s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.5s ease, background 0.5s ease, border 0.5s ease, box-shadow 0.5s ease",
                    background: isDark
                      ? isFront
                        ? "linear-gradient(175deg, rgba(26, 21, 40, 0.95) 0%, rgba(13, 14, 23, 0.96) 55%, rgba(10, 10, 18, 0.98) 100%)"
                        : "linear-gradient(175deg, rgba(20, 18, 29, 0.85) 0%, rgba(12, 13, 20, 0.88) 100%)"
                      : isFront
                      ? "linear-gradient(175deg, rgba(255, 255, 255, 0.98) 0%, rgba(250, 250, 255, 0.98) 55%, rgba(245, 246, 252, 0.99) 100%)"
                      : "linear-gradient(175deg, rgba(255, 255, 255, 0.88) 0%, rgba(245, 246, 250, 0.92) 100%)",
                    backdropFilter: "blur(20px)",
                    WebkitBackdropFilter: "blur(20px)",
                    border: isDark
                      ? isFront
                        ? "1px solid rgba(168, 85, 247, 0.6)"
                        : "1px solid rgba(255, 255, 255, 0.08)"
                      : isFront
                      ? "1.5px solid rgba(147, 51, 234, 0.45)"
                      : "1px solid rgba(0, 0, 0, 0.08)",
                    boxShadow: isDark
                      ? isFront
                        ? "0 0 45px -5px rgba(168, 85, 247, 0.45), 0 0 85px -15px rgba(255, 85, 0, 0.25), 0 25px 50px -12px rgba(0, 0, 0, 0.8)"
                        : "0 15px 35px -10px rgba(0, 0, 0, 0.6)"
                      : isFront
                      ? "0 15px 35px -5px rgba(147, 51, 234, 0.18), 0 20px 45px -15px rgba(255, 85, 0, 0.15), 0 10px 25px -5px rgba(0, 0, 0, 0.08)"
                      : "0 12px 30px -10px rgba(0, 0, 0, 0.08)"
                  }}
                >
                  {/* Floating Action Pill on top of front card */}
                  {isFront && (
                    <div className="absolute -top-3.5 right-6 z-20">
                      <div className="px-3.5 py-1 rounded-full bg-gradient-to-r from-purple-600 via-indigo-600 to-[#ff5500] text-white text-[11px] font-medium tracking-wide flex items-center gap-1.5 shadow-lg shadow-purple-600/40 animate-pulse">
                        <span>Select Package</span>
                        <ArrowUpRight size={12} />
                      </div>
                    </div>
                  )}

                  {/* Card Interior Header */}
                  <div className="space-y-4">
                    {/* Index & Status Dot */}
                    <div className="flex items-center justify-between">
                      <span
                        className={`font-mono text-xs tracking-wider ${
                          isDark ? "text-neutral-400" : "text-neutral-500"
                        }`}
                      >
                        {displayNum}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`w-2 h-2 rounded-full ${
                            isFront
                              ? "bg-[#ff5500] shadow-[0_0_10px_#ff5500]"
                              : isDark
                              ? "bg-purple-500/70"
                              : "bg-purple-600/60"
                          }`}
                        />
                      </div>
                    </div>

                    {/* Category Tag */}
                    <div>
                      <span
                        className={`inline-block text-[11px] font-mono tracking-wider px-2.5 py-0.5 rounded-full border ${
                          isDark
                            ? `${badgeCfg.darkBg} ${badgeCfg.darkColor} ${badgeCfg.darkBorder}`
                            : `${badgeCfg.lightBg} ${badgeCfg.lightColor} ${badgeCfg.lightBorder}`
                        }`}
                      >
                        {badgeCfg.label}
                      </span>
                    </div>

                    {/* Title */}
                    <div>
                      <h3
                        className={`text-2xl sm:text-[26px] font-bold tracking-tight leading-tight font-sans transition-colors ${
                          isDark ? "text-white" : "text-neutral-900"
                        }`}
                      >
                        {pkg.name}
                      </h3>
                      <div className="mt-2 flex items-center gap-2">
                        <span
                          className={`text-xs font-mono font-semibold tracking-wider uppercase px-2 py-0.5 rounded border ${
                            isDark
                              ? "text-purple-300 bg-purple-500/10 border-purple-500/20"
                              : "text-purple-700 bg-purple-100/70 border-purple-200"
                          }`}
                        >
                          {pkg.turnaround}
                        </span>
                        <span
                          className={`text-xs font-mono ${
                            isDark ? "text-neutral-400" : "text-neutral-600 font-medium"
                          }`}
                        >
                          {pkg.price}{pkg.pricePeriod || ""}
                        </span>
                      </div>
                    </div>

                    {/* Brief description */}
                    <p
                      className={`text-xs leading-relaxed line-clamp-2 ${
                        isDark ? "text-neutral-400" : "text-neutral-600"
                      }`}
                    >
                      {pkg.desc}
                    </p>

                    {/* Key inclusions bullets */}
                    <div
                      className={`pt-3 border-t space-y-2 ${
                        isDark ? "border-white/[0.08]" : "border-black/[0.08]"
                      }`}
                    >
                      {pkg.includes.slice(0, 3).map((inc, i) => (
                        <div
                          key={i}
                          className={`flex items-start gap-2 text-xs ${
                            isDark ? "text-neutral-300" : "text-neutral-700"
                          }`}
                        >
                          <CheckCircle2
                            size={13}
                            className={`shrink-0 mt-0.5 ${
                              isFront
                                ? "text-[#ff5500]"
                                : isDark
                                ? "text-neutral-500"
                                : "text-purple-600"
                            }`}
                          />
                          <span className="line-clamp-1 leading-snug">{inc}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Card Interior Footer */}
                  <div
                    className={`pt-4 border-t flex items-center justify-between text-xs font-mono ${
                      isDark
                        ? "border-white/[0.08] text-neutral-400"
                        : "border-black/[0.08] text-neutral-500"
                    }`}
                  >
                    <span
                      className={`truncate max-w-[190px] transition-colors ${
                        isDark
                          ? "group-hover:text-white"
                          : "group-hover:text-neutral-900"
                      }`}
                    >
                      editablecompany.co.in/{pkg.ctaParam}
                    </span>
                    <div
                      className={`w-7 h-7 rounded-full border flex items-center justify-center transition-colors ${
                        isDark
                          ? "bg-white/[0.06] border-white/[0.1] text-neutral-300"
                          : "bg-neutral-100 border-black/[0.08] text-neutral-700 shadow-xs"
                      }`}
                    >
                      <ArrowUpRight size={13} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 3. ORBIT NAVIGATION CONTROLS */}
        <div className="flex items-center justify-center gap-3 pt-2 pb-8">
          {/* Previous Arrow Button */}
          <button
            onClick={prev}
            className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all cursor-pointer active:scale-95 ${
              isDark
                ? "bg-white/[0.06] hover:bg-white/[0.12] border-white/[0.12] hover:border-purple-500/50 text-neutral-300 hover:text-white"
                : "bg-white hover:bg-neutral-50 border-black/[0.08] hover:border-purple-400 text-neutral-700 hover:text-neutral-900 shadow-sm"
            }`}
            aria-label="Previous sprint package"
          >
            <ArrowLeft size={15} />
          </button>

          {/* Segmented Indicator Pill */}
          <div
            className={`px-3.5 py-1.5 rounded-full border flex items-center gap-2 ${
              isDark
                ? "bg-white/[0.06] border-white/[0.12]"
                : "bg-white border-black/[0.08] shadow-sm"
            }`}
          >
            {ORBIT_PACKAGES.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className={`transition-all duration-300 rounded-full cursor-pointer ${
                  i === activeIndex
                    ? "w-6 h-2 bg-gradient-to-r from-purple-500 to-[#ff5500] shadow-[0_0_8px_rgba(168,85,247,0.5)]"
                    : isDark
                    ? "w-2 h-2 bg-white/20 hover:bg-white/40"
                    : "w-2 h-2 bg-neutral-300 hover:bg-neutral-400"
                }`}
                aria-label={`Jump to package ${i + 1}`}
              />
            ))}
          </div>

          {/* Next Arrow Button */}
          <button
            onClick={next}
            className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all cursor-pointer active:scale-95 ${
              isDark
                ? "bg-white/[0.06] hover:bg-white/[0.12] border-white/[0.12] hover:border-purple-500/50 text-neutral-300 hover:text-white"
                : "bg-white hover:bg-neutral-50 border-black/[0.08] hover:border-purple-400 text-neutral-700 hover:text-neutral-900 shadow-sm"
            }`}
            aria-label="Next sprint package"
          >
            <ArrowRight size={15} />
          </button>
        </div>

        {/* 4. ACTIVE SUMMARY ROW & DYNAMIC BOOKING CTA */}
        <div
          className={`pt-6 border-t flex flex-col md:flex-row md:items-center justify-between gap-5 transition-colors ${
            isDark ? "border-white/[0.08]" : "border-black/[0.08]"
          }`}
        >
          <div className="space-y-1">
            <span
              className={`text-[11px] font-mono tracking-widest uppercase block ${
                isDark ? "text-neutral-400" : "text-neutral-500"
              }`}
            >
              ACTIVE IN ORBIT
            </span>
            <div className="flex flex-wrap items-baseline gap-3">
              <h4
                className={`text-xl sm:text-2xl font-bold tracking-tight font-sans ${
                  isDark ? "text-white" : "text-neutral-900"
                }`}
              >
                {activePackage.name}
              </h4>
              <span className="text-xs font-mono text-[#ff5500] font-semibold">
                {activePackage.price}{activePackage.pricePeriod || ""} &middot; {activePackage.turnaround}
              </span>
            </div>
            <p
              className={`text-xs font-sans max-w-xl ${
                isDark ? "text-neutral-400" : "text-neutral-600"
              }`}
            >
              {activePackage.desc}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to={`/contact?package=${activePackage.ctaParam}`}
              className="w-full sm:w-auto px-6 py-3 rounded-full bg-gradient-to-r from-purple-600 via-indigo-600 to-[#ff5500] hover:brightness-110 active:scale-[0.98] text-white text-xs sm:text-sm font-medium tracking-wide flex items-center justify-center gap-2 shadow-lg shadow-purple-600/30 transition-all font-sans"
            >
              <span>Book {activePackage.name}</span>
              <ArrowUpRight size={15} />
            </Link>

            <Link
              to="/packages"
              className={`hidden sm:inline-flex items-center gap-1 text-xs font-mono px-3 py-2 transition-colors ${
                isDark
                  ? "text-neutral-400 hover:text-white"
                  : "text-neutral-600 hover:text-neutral-900"
              }`}
            >
              <span>All Tiers</span>
              <ChevronRight size={13} />
            </Link>
          </div>
        </div>

        {/* 5. COMPARE ALL SCOPES LINK */}
        <div className="mt-8 text-center">
          <Link
            to="/packages"
            className={`inline-flex items-center gap-2 text-xs sm:text-sm font-sans transition-colors group ${
              isDark
                ? "text-neutral-400 hover:text-purple-300"
                : "text-neutral-600 hover:text-purple-600 font-medium"
            }`}
          >
            <span>Compare full sprint scopes, deliverables checklist and retainer packages</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform text-[#ff5500]" />
          </Link>
        </div>

      </div>
    </section>
  );
}
