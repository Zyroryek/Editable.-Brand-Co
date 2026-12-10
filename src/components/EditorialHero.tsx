import React, { useState, useRef, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  MoveHorizontal,
  Pause,
  Play,
} from "lucide-react";
import { STUDIO_SERVICES } from "../data/studioData";
import heroCraftWebsite from "../assets/images/hero_craft_website_1796869978769.jpg";
import heroCraftSoftware from "../assets/images/hero_craft_software_1796869984091.jpg";
import heroCraftSocial from "../assets/images/hero_craft_social_1796869981011.jpg";

type HeroDisciplineId = "website" | "software" | "social-media";

const HERO_CYCLE_MS = 5500;

interface HeroStageItem {
  id: HeroDisciplineId;
  num: string;
  label: string;
  headlineWord: string;
  category: "Website" | "Software" | "Social Media";
  summary: string;
  blueprintTitle: string;
  blueprintSpec: string;
  defaultSplit: number;
  auraClass: string;
  image: string;
  imageAlt: string;
  monthlyPrice: string;
  annualPrice: string;
  note?: string;
}

const serviceMap = new Map(STUDIO_SERVICES.map((s) => [s.id, s]));

const HERO_STAGES: HeroStageItem[] = [
  {
    id: "website",
    num: "01",
    label: "Website",
    headlineWord: "websites",
    category: "Website",
    summary:
      serviceMap.get("website")?.shortDesc ||
      "Professional, modern, responsive websites designed to establish an online presence and deliver exceptional user experiences.",
    blueprintTitle: "Responsive Web Architecture",
    blueprintSpec: "12-Col Grid · Desktop & Mobile",
    defaultSplit: 36,
    auraClass:
      "bg-[radial-gradient(ellipse_at_72%_38%,rgba(0,113,227,0.22)_0%,rgba(56,189,248,0.12)_42%,transparent_72%)] dark:bg-[radial-gradient(ellipse_at_72%_38%,rgba(41,151,255,0.26)_0%,rgba(14,165,233,0.14)_44%,transparent_72%)]",
    image: heroCraftWebsite,
    imageAlt:
      "Minimalist laptop and frosted optical glass prism on limestone showcasing editorial website craft",
    monthlyPrice: serviceMap.get("website")?.monthlyPrice || "₹2,999",
    annualPrice: serviceMap.get("website")?.annualPrice || "₹13,999",
    note: serviceMap.get("website")?.note,
  },
  {
    id: "software",
    num: "02",
    label: "Software",
    headlineWord: "software",
    category: "Software",
    summary:
      serviceMap.get("software")?.shortDesc ||
      "Smart software solutions designed to streamline business operations, improve productivity and support business growth.",
    blueprintTitle: "Operational System Blueprint",
    blueprintSpec: "Workflows · Billing & POS UI",
    defaultSplit: 46,
    auraClass:
      "bg-[radial-gradient(ellipse_at_72%_38%,rgba(99,102,241,0.22)_0%,rgba(45,212,191,0.13)_44%,transparent_72%)] dark:bg-[radial-gradient(ellipse_at_72%_38%,rgba(129,140,248,0.26)_0%,rgba(20,184,166,0.15)_44%,transparent_72%)]",
    image: heroCraftSoftware,
    imageAlt:
      "Architectural studio display on honed concrete pedestal showcasing structured business software interface",
    monthlyPrice: serviceMap.get("software")?.monthlyPrice || "₹3,999",
    annualPrice: serviceMap.get("software")?.annualPrice || "₹12,999",
  },
  {
    id: "social-media",
    num: "03",
    label: "Social Media",
    headlineWord: "social brands",
    category: "Social Media",
    summary:
      serviceMap.get("social-media")?.shortDesc ||
      "Creative social media solutions to build brand identity, improve engagement and maintain a professional online presence.",
    blueprintTitle: "Visual Identity & Feed System",
    blueprintSpec: "3×3 Grid · Brand Direction",
    defaultSplit: 30,
    auraClass:
      "bg-[radial-gradient(ellipse_at_72%_38%,rgba(245,158,11,0.2)_0%,rgba(192,132,252,0.14)_44%,transparent_72%)] dark:bg-[radial-gradient(ellipse_at_72%_38%,rgba(251,146,60,0.2)_0%,rgba(168,85,247,0.18)_44%,transparent_72%)]",
    image: heroCraftSocial,
    imageAlt:
      "Curated smartphone brand grid, tonal print lookbook cards, and optical glass prism on architectural travertine",
    monthlyPrice: serviceMap.get("social-media")?.monthlyPrice || "₹1,999",
    annualPrice: serviceMap.get("social-media")?.annualPrice || "₹9,999",
  },
];

const BlueprintWireframeOverlay: React.FC<{ id: HeroDisciplineId }> = ({ id }) => {
  if (id === "website") {
    return (
      <svg
        viewBox="0 0 420 560"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full stroke-[#0071e3] dark:stroke-[#2997ff]"
        aria-hidden="true"
      >
        <rect x="28" y="64" width="364" height="404" rx="14" strokeOpacity="0.34" strokeWidth="1" />
        <line x1="28" y1="96" x2="392" y2="96" strokeOpacity="0.28" strokeWidth="1" />
        <circle cx="48" cy="80" r="3.5" strokeOpacity="0.45" strokeWidth="1" />
        <circle cx="62" cy="80" r="3.5" strokeOpacity="0.45" strokeWidth="1" />
        <circle cx="76" cy="80" r="3.5" strokeOpacity="0.45" strokeWidth="1" />
        <rect x="136" y="74" width="148" height="12" rx="6" strokeOpacity="0.25" strokeWidth="1" />
        <rect x="48" y="122" width="190" height="14" rx="3" strokeOpacity="0.48" strokeWidth="1.2" />
        <rect x="48" y="146" width="256" height="14" rx="3" strokeOpacity="0.48" strokeWidth="1.2" />
        <line x1="48" y1="180" x2="210" y2="180" strokeOpacity="0.28" strokeWidth="1" />
        <line x1="48" y1="194" x2="176" y2="194" strokeOpacity="0.22" strokeWidth="1" />
        <rect x="48" y="220" width="324" height="150" rx="8" strokeOpacity="0.42" strokeWidth="1.1" />
        <line x1="48" y1="220" x2="372" y2="370" strokeOpacity="0.16" strokeWidth="1" strokeDasharray="4 4" />
        <line x1="372" y1="220" x2="48" y2="370" strokeOpacity="0.16" strokeWidth="1" strokeDasharray="4 4" />
        <path d="M44 228V216H56M364 216H376V228M44 362V374H56M364 374H376V362" strokeOpacity="0.7" strokeWidth="1.4" />
        <rect x="48" y="392" width="154" height="54" rx="6" strokeOpacity="0.32" strokeWidth="1" />
        <rect x="218" y="392" width="154" height="54" rx="6" strokeOpacity="0.32" strokeWidth="1" />
        <line x1="28" y1="488" x2="392" y2="488" strokeOpacity="0.24" strokeWidth="1" />
        <line x1="28" y1="482" x2="28" y2="494" strokeOpacity="0.45" strokeWidth="1" />
        <line x1="210" y1="484" x2="210" y2="492" strokeOpacity="0.35" strokeWidth="1" />
        <line x1="392" y1="482" x2="392" y2="494" strokeOpacity="0.45" strokeWidth="1" />
      </svg>
    );
  }

  if (id === "software") {
    return (
      <svg
        viewBox="0 0 420 560"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full stroke-[#0071e3] dark:stroke-[#2997ff]"
        aria-hidden="true"
      >
        <rect x="28" y="64" width="364" height="404" rx="14" strokeOpacity="0.36" strokeWidth="1" />
        <line x1="112" y1="64" x2="112" y2="468" strokeOpacity="0.28" strokeWidth="1" />
        <rect x="44" y="88" width="52" height="10" rx="3" strokeOpacity="0.42" strokeWidth="1" />
        <rect x="44" y="114" width="44" height="8" rx="2" strokeOpacity="0.28" strokeWidth="1" />
        <rect x="44" y="132" width="50" height="8" rx="2" strokeOpacity="0.28" strokeWidth="1" />
        <rect x="44" y="150" width="38" height="8" rx="2" strokeOpacity="0.28" strokeWidth="1" />
        <rect x="44" y="168" width="48" height="8" rx="2" strokeOpacity="0.28" strokeWidth="1" />
        <line x1="112" y1="106" x2="392" y2="106" strokeOpacity="0.25" strokeWidth="1" />
        <rect x="130" y="80" width="112" height="12" rx="3" strokeOpacity="0.45" strokeWidth="1.1" />
        <rect x="314" y="76" width="60" height="20" rx="10" strokeOpacity="0.45" strokeWidth="1" />
        <rect x="130" y="124" width="76" height="58" rx="7" strokeOpacity="0.36" strokeWidth="1" />
        <rect x="216" y="124" width="76" height="58" rx="7" strokeOpacity="0.36" strokeWidth="1" />
        <rect x="302" y="124" width="72" height="58" rx="7" strokeOpacity="0.36" strokeWidth="1" />
        <rect x="130" y="200" width="244" height="152" rx="8" strokeOpacity="0.4" strokeWidth="1.1" />
        <line x1="130" y1="230" x2="374" y2="230" strokeOpacity="0.28" strokeWidth="1" />
        <line x1="130" y1="260" x2="374" y2="260" strokeOpacity="0.2" strokeWidth="1" />
        <line x1="130" y1="290" x2="374" y2="290" strokeOpacity="0.2" strokeWidth="1" />
        <line x1="130" y1="320" x2="374" y2="320" strokeOpacity="0.2" strokeWidth="1" />
        <path d="M168 374H242L260 404H354" strokeOpacity="0.55" strokeWidth="1.2" strokeDasharray="4 4" />
        <circle cx="168" cy="374" r="4" strokeOpacity="0.7" strokeWidth="1.2" />
        <circle cx="260" cy="404" r="4" strokeOpacity="0.7" strokeWidth="1.2" />
        <circle cx="354" cy="404" r="4" strokeOpacity="0.7" strokeWidth="1.2" />
        <rect x="130" y="424" width="244" height="28" rx="6" strokeOpacity="0.32" strokeWidth="1" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 420 560"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full stroke-[#0071e3] dark:stroke-[#2997ff]"
      aria-hidden="true"
    >
      <rect x="64" y="64" width="292" height="404" rx="28" strokeOpacity="0.38" strokeWidth="1.1" />
      <rect x="176" y="78" width="68" height="8" rx="4" strokeOpacity="0.35" strokeWidth="1" />
      <circle cx="114" cy="128" r="22" strokeOpacity="0.45" strokeWidth="1.2" />
      <rect x="150" y="114" width="122" height="11" rx="3" strokeOpacity="0.45" strokeWidth="1.1" />
      <rect x="150" y="133" width="166" height="8" rx="2" strokeOpacity="0.26" strokeWidth="1" />
      <rect x="86" y="174" width="76" height="76" rx="5" strokeOpacity="0.42" strokeWidth="1.1" />
      <rect x="172" y="174" width="76" height="76" rx="5" strokeOpacity="0.42" strokeWidth="1.1" />
      <rect x="258" y="174" width="76" height="76" rx="5" strokeOpacity="0.42" strokeWidth="1.1" />
      <rect x="86" y="260" width="76" height="76" rx="5" strokeOpacity="0.42" strokeWidth="1.1" />
      <rect x="172" y="260" width="76" height="76" rx="5" strokeOpacity="0.65" strokeWidth="1.3" />
      <rect x="258" y="260" width="76" height="76" rx="5" strokeOpacity="0.42" strokeWidth="1.1" />
      <rect x="86" y="346" width="76" height="76" rx="5" strokeOpacity="0.32" strokeWidth="1" />
      <rect x="172" y="346" width="76" height="76" rx="5" strokeOpacity="0.32" strokeWidth="1" />
      <rect x="258" y="346" width="76" height="76" rx="5" strokeOpacity="0.32" strokeWidth="1" />
      <line x1="210" y1="248" x2="210" y2="348" strokeOpacity="0.4" strokeWidth="1" strokeDasharray="3 3" />
      <line x1="160" y1="298" x2="260" y2="298" strokeOpacity="0.4" strokeWidth="1" strokeDasharray="3 3" />
    </svg>
  );
};

export const EditorialHero: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [cycleTick, setCycleTick] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [isHoverPaused, setIsHoverPaused] = useState(false);
  const [splitPercent, setSplitPercent] = useState(HERO_STAGES[0].defaultSplit);
  const [userAdjustedSplit, setUserAdjustedSplit] = useState(false);
  const [isDraggingSplit, setIsDraggingSplit] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const stageRef = useRef<HTMLDivElement>(null);

  const activeStage = HERO_STAGES[activeIndex];
  const isTimerRunning = autoPlay && !isHoverPaused && !isDraggingSplit;

  // Auto-timed discipline showcase cycle (pauses smoothly on hover/drag or reduced motion)
  useEffect(() => {
    if (!isTimerRunning) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => {
        const next = (prev + 1) % HERO_STAGES.length;
        if (!userAdjustedSplit) {
          setSplitPercent(HERO_STAGES[next].defaultSplit);
        }
        return next;
      });
      setCycleTick((t) => t + 1);
    }, HERO_CYCLE_MS);

    return () => window.clearInterval(timer);
  }, [isTimerRunning, userAdjustedSplit]);

  const selectDiscipline = (idx: number) => {
    setActiveIndex(idx);
    setCycleTick((t) => t + 1);
    if (!userAdjustedSplit) {
      setSplitPercent(HERO_STAGES[idx].defaultSplit);
    }
  };

  const cycleDiscipline = () => {
    const next = (activeIndex + 1) % HERO_STAGES.length;
    selectDiscipline(next);
  };

  const stepDiscipline = (delta: number) => {
    const next = (activeIndex + delta + HERO_STAGES.length) % HERO_STAGES.length;
    selectDiscipline(next);
  };

  const updateSplitFromClientX = useCallback((clientX: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(8, Math.min(92, raw));
    setSplitPercent(clamped);
  }, []);

  const handleHandlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDraggingSplit(true);
    setUserAdjustedSplit(true);
    updateSplitFromClientX(e.clientX);
  };

  const handleHandlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingSplit) return;
    updateSplitFromClientX(e.clientX);
  };

  const handleHandlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDraggingSplit) {
      e.currentTarget.releasePointerCapture(e.pointerId);
      setIsDraggingSplit(false);
    }
  };

  const handleStageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest("a, button")) return;
    setUserAdjustedSplit(true);
    updateSplitFromClientX(e.clientX);
  };

  const handleSliderKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setUserAdjustedSplit(true);
      setSplitPercent((p) => Math.max(8, p - 6));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setUserAdjustedSplit(true);
      setSplitPercent((p) => Math.min(92, p + 6));
    } else if (e.key === "Home") {
      e.preventDefault();
      setUserAdjustedSplit(true);
      setSplitPercent(8);
    } else if (e.key === "End") {
      e.preventDefault();
      setUserAdjustedSplit(true);
      setSplitPercent(92);
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      {/* 1. Asymmetric Interactive Studio Canvas Hero */}
      <section
        id="home"
        className="relative bg-transparent pt-24 sm:pt-28 lg:pt-32 pb-14 sm:pb-20 px-5 sm:px-8 lg:px-12 overflow-hidden"
      >
        {/* Subtle Discipline-Synced Ambient Colour Aura behind the Hero Stage */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`hero-aura-${activeStage.id}`}
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className={`pointer-events-none absolute inset-0 -z-10 ${activeStage.auraClass}`}
          />
        </AnimatePresence>

        <div className="max-w-[1320px] mx-auto">
          {/* Quiet Architectural Masthead Strip */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center justify-between gap-3 pb-5 sm:pb-6 mb-8 sm:mb-10 border-b xr-divider text-xs sm:text-[13px] text-muted"
          >
            <div className="flex items-center gap-2 font-medium">
              <span className="text-ink">Editable Creative Studio</span>
              <span aria-hidden="true" className="opacity-40">
                ·
              </span>
              <span>Design &amp; Technology</span>
            </div>
            <div className="hidden sm:flex items-center gap-2">
              <span>Chennai</span>
              <span aria-hidden="true" className="opacity-40">
                ·
              </span>
              <span>Working Globally</span>
            </div>
          </motion.div>

          {/* 12-Column Asymmetric Hero Split — items-stretch for balanced desktop geometry */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* LEFT COLUMN: Kinetic Editable Typography & Timed Liquid Glass Discipline Tiles */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-8 lg:py-2">
              <div>
                {/* Signature Interactive "Editable Bounding Box" Headline */}
                <motion.h1
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.44, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className="font-display font-medium text-ink tracking-[-0.036em] leading-[1.06] text-[clamp(2.25rem,4.9vw,4.45rem)] mb-6 sm:mb-7"
                >
                  <span className="block">We craft</span>
                  <span className="block my-1.5 sm:my-2">
                    <button
                      type="button"
                      onClick={cycleDiscipline}
                      onMouseEnter={() => setIsHoverPaused(true)}
                      onMouseLeave={() => setIsHoverPaused(false)}
                      title="Click to switch studio discipline"
                      aria-label={`Currently previewing ${activeStage.label}. Click to switch studio discipline.`}
                      className="group relative inline-flex items-baseline px-2.5 sm:px-3.5 py-0.5 -ml-2.5 sm:-ml-3.5 border border-[#0071e3]/75 dark:border-[#2997ff]/80 bg-[#0071e3]/[0.08] dark:bg-[#2997ff]/[0.12] backdrop-blur-md hover:bg-[#0071e3]/[0.13] dark:hover:bg-[#2997ff]/[0.18] text-[#0071e3] dark:text-[#2997ff] transition-colors duration-200 cursor-pointer text-left align-baseline focus-visible:outline-2 focus-visible:outline-offset-4"
                    >
                      {/* 4 Crisp Studio Selection Handles */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-[4px] -left-[4px] w-[7px] h-[7px] bg-bg border-[1.5px] border-[#0071e3] dark:border-[#2997ff]"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-[4px] -right-[4px] w-[7px] h-[7px] bg-bg border-[1.5px] border-[#0071e3] dark:border-[#2997ff]"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -bottom-[4px] -left-[4px] w-[7px] h-[7px] bg-bg border-[1.5px] border-[#0071e3] dark:border-[#2997ff]"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -bottom-[4px] -right-[4px] w-[7px] h-[7px] bg-bg border-[1.5px] border-[#0071e3] dark:border-[#2997ff]"
                      />

                      <span
                        aria-hidden="true"
                        className="pointer-events-none hidden sm:inline-block absolute -top-5 right-0 text-[11px] font-mono font-normal tracking-normal text-[#0071e3] dark:text-[#2997ff] opacity-85 group-hover:opacity-100 whitespace-nowrap"
                      >
                        {activeStage.num} · click to switch
                      </span>

                      <AnimatePresence mode="wait">
                        <motion.span
                          key={activeStage.id}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                          className="inline-block whitespace-nowrap"
                        >
                          {activeStage.headlineWord}
                        </motion.span>
                      </AnimatePresence>
                    </button>
                  </span>
                  <span className="block">that move you forward.</span>
                </motion.h1>

                {/* Editorial Lead Statement */}
                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.44, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                  className="text-[15px] sm:text-[17px] lg:text-[18px] text-muted max-w-[54ch] leading-[1.65] mb-8 sm:mb-9"
                >
                  Creative thinking meets technology. We combine refined visual direction with
                  dependable engineering to build digital experiences for ambitious businesses.
                </motion.p>

                {/* Primary & Secondary Specular Rim CTAs */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.42, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-3.5 mb-10 sm:mb-12"
                >
                  <button
                    type="button"
                    onClick={() => scrollToSection("our-works")}
                    className="xr-btn-primary min-h-[48px] px-7 text-[15px]"
                  >
                    <span>Explore Our Work</span>
                  </button>

                  <Link
                    to={`/contact?service=${encodeURIComponent(activeStage.category)}`}
                    className="xr-btn-secondary min-h-[48px] px-7 text-[15px]"
                  >
                    <span>Start a Project</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </motion.div>
              </div>

              {/* Timed Liquid Glass Discipline Switcher — Live-controls the Hero Artboard */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.46, delay: 0.26, ease: [0.16, 1, 0.3, 1] }}
                onMouseEnter={() => setIsHoverPaused(true)}
                onMouseLeave={() => setIsHoverPaused(false)}
                className="border-t xr-divider pt-6"
              >
                <div className="flex items-center justify-between gap-4 mb-4">
                  <span className="text-xs font-medium text-muted">
                    Interactive Studio Canvas · Timed showcase
                  </span>
                  <div className="flex items-center gap-2.5">
                    <span className="text-xs font-mono tabular-nums text-muted">
                      {activeStage.num} / 0{HERO_STAGES.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => setAutoPlay((p) => !p)}
                      aria-label={autoPlay ? "Pause automatic showcase" : "Play automatic showcase"}
                      className="w-7 h-7 rounded-full xr-liquid-tile flex items-center justify-center text-ink cursor-pointer"
                    >
                      {autoPlay ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3 ml-0.5" />}
                    </button>
                  </div>
                </div>

                <div
                  role="tablist"
                  aria-label="Studio disciplines"
                  className="grid grid-cols-3 gap-2.5 sm:gap-3.5 mb-4"
                >
                  {HERO_STAGES.map((stage, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={stage.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => selectDiscipline(idx)}
                        className={`group relative overflow-hidden text-left px-3.5 py-3.5 rounded-2xl cursor-pointer min-h-[44px] xr-liquid-tile ${
                          isActive ? "xr-liquid-tile-active -translate-y-0.5" : "opacity-85 hover:opacity-100"
                        }`}
                      >
                        <div className="relative z-10 flex items-center justify-between gap-2 mb-1">
                          <span
                            className={`text-[11px] font-mono tabular-nums ${
                              isActive
                                ? "text-[#0071e3] dark:text-[#2997ff] font-medium"
                                : "text-muted"
                            }`}
                          >
                            {stage.num}
                          </span>
                          <span
                            className={`text-[11px] font-mono tabular-nums hidden sm:inline ${
                              isActive ? "text-ink" : "text-muted"
                            }`}
                          >
                            {stage.monthlyPrice}/mo
                          </span>
                        </div>
                        <span
                          className={`relative z-10 block text-[13px] sm:text-sm font-medium whitespace-nowrap truncate ${
                            isActive ? "text-ink" : "text-muted group-hover:text-ink"
                          }`}
                        >
                          {stage.label}
                        </span>

                        {/* Live Timed Progress Track along Bottom Edge of Active Liquid Glass Tile */}
                        <div
                          aria-hidden="true"
                          className="absolute inset-x-0 bottom-0 h-[2.5px] bg-black/[0.06] dark:bg-white/[0.08]"
                        >
                          {isActive && (
                            <motion.div
                              key={`hero-progress-${stage.id}-${cycleTick}-${isTimerRunning ? "run" : "hold"}`}
                              initial={{ scaleX: 0 }}
                              animate={{ scaleX: isTimerRunning ? 1 : 0.35 }}
                              transition={{
                                duration: isTimerRunning ? HERO_CYCLE_MS / 1000 : 0.25,
                                ease: "linear",
                              }}
                              style={{ transformOrigin: "left center" }}
                              className="h-full w-full bg-[#0071e3] dark:bg-[#2997ff]"
                            />
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Active Discipline Concrete Summary & Real Pricing */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStage.id}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-[13px] text-muted"
                  >
                    <p className="leading-relaxed max-w-[46ch]">{activeStage.summary}</p>
                    <div className="shrink-0 font-mono tabular-nums text-ink font-medium sm:text-right">
                      <span>{activeStage.monthlyPrice}/mo</span>
                      <span aria-hidden="true" className="mx-1.5 text-muted">
                        ·
                      </span>
                      <span>{activeStage.annualPrice}/yr</span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            </div>

            {/* RIGHT COLUMN: Interactive Blueprint <-> Craft Liquid Glass Artboard */}
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.52, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              onMouseEnter={() => setIsHoverPaused(true)}
              onMouseLeave={() => setIsHoverPaused(false)}
              className="lg:col-span-5 flex flex-col"
            >
              <div
                ref={stageRef}
                onClick={handleStageClick}
                className="relative flex-1 min-h-[450px] sm:min-h-[540px] lg:min-h-[590px] w-full overflow-hidden rounded-[26px] sm:rounded-[30px] xr-liquid-tile p-1.5 sm:p-2 select-none"
              >
                <div className="relative w-full h-full min-h-[438px] sm:min-h-[524px] lg:min-h-[574px] overflow-hidden rounded-[20px] sm:rounded-[22px] bg-[var(--color-surface-subtle)]">
                  {/* LAYER 1 (BASE): Finished Art-Directed Photographic Craft */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeStage.id}
                      initial={{ opacity: 0, scale: 1.03 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-0"
                    >
                      {!failedImages[activeStage.id] ? (
                        <img
                          src={activeStage.image}
                          alt={activeStage.imageAlt}
                          referrerPolicy="no-referrer"
                          draggable={false}
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [activeStage.id]: true }))
                          }
                          className="w-full h-full object-cover object-center pointer-events-none"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-[var(--color-bg-warm)] via-[var(--color-surface-subtle)] to-surface flex items-center justify-center p-8 text-center">
                          <div>
                            <p className="text-xs font-mono text-[#0071e3] dark:text-[#2997ff] mb-2">
                              {activeStage.num} · {activeStage.label}
                            </p>
                            <p className="font-display text-2xl font-medium text-ink">
                              {activeStage.blueprintTitle}
                            </p>
                          </div>
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>

                  {/* LAYER 2 (REVEALED LEFT SIDE): Architectural Wireframe Blueprint */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 overflow-hidden bg-[#f2f5fc]/92 dark:bg-[#0b0e17]/92 ${
                      isDraggingSplit ? "" : "transition-[clip-path] duration-500 ease-out"
                    }`}
                    style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
                  >
                    {!failedImages[activeStage.id] && (
                      <img
                        src={activeStage.image}
                        alt=""
                        referrerPolicy="no-referrer"
                        draggable={false}
                        className="absolute inset-0 w-full h-full object-cover object-center opacity-[0.16] dark:opacity-[0.18] grayscale contrast-125"
                      />
                    )}

                    <div className="absolute inset-0 xr-blueprint-grid" />

                    <div className="absolute inset-0 p-3 sm:p-5 flex items-center justify-center">
                      <BlueprintWireframeOverlay id={activeStage.id} />
                    </div>
                  </div>

                  {/* Subtle top contrast scrim for unboxed Blueprint / Craft labels */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/20 via-black/5 to-transparent dark:from-black/40 z-10"
                  />

                  {/* Top Unboxed Architectural Labels (Blueprint vs Finished Craft) */}
                  <div className="pointer-events-none absolute top-4 inset-x-5 flex items-center justify-between gap-2 text-[11px] font-mono tracking-[0.04em] z-10">
                    <span
                      className={`transition-opacity duration-150 font-medium text-[#0071e3] dark:text-[#2997ff] ${
                        splitPercent > 22 ? "opacity-100" : "opacity-0"
                      }`}
                    >
                      01 · Blueprint
                    </span>
                    <span
                      className={`transition-opacity duration-150 font-medium text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)] ${
                        splitPercent < 78 ? "opacity-100" : "opacity-0"
                      }`}
                    >
                      02 · Finished Craft
                    </span>
                  </div>

                  {/* Interactive Draggable Liquid Glass Split Divider & Handle */}
                  <div
                    role="slider"
                    tabIndex={0}
                    aria-label="Slide to compare architectural blueprint and finished studio craft"
                    aria-valuemin={8}
                    aria-valuemax={92}
                    aria-valuenow={Math.round(splitPercent)}
                    onKeyDown={handleSliderKeyDown}
                    onPointerDown={handleHandlePointerDown}
                    onPointerMove={handleHandlePointerMove}
                    onPointerUp={handleHandlePointerUp}
                    onPointerCancel={handleHandlePointerUp}
                    onDoubleClick={() => {
                      setUserAdjustedSplit(true);
                      setSplitPercent((p) => (p > 50 ? 22 : 76));
                    }}
                    style={{ left: `${splitPercent}%` }}
                    className={`absolute inset-y-0 -translate-x-1/2 w-12 z-20 flex items-center justify-center touch-none outline-none group ${
                      isDraggingSplit
                        ? "cursor-grabbing"
                        : "cursor-ew-resize transition-[left] duration-500 ease-out"
                    }`}
                  >
                    <div className="h-full w-[1.5px] bg-[#0071e3]/75 dark:bg-[#2997ff]/85 shadow-[0_0_14px_rgba(0,113,227,0.35)]" />

                    <div
                      className={`absolute top-1/2 -translate-y-1/2 w-11 h-11 rounded-full xr-glass-caption flex items-center justify-center transition-transform duration-150 ${
                        isDraggingSplit
                          ? "scale-105 ring-2 ring-[#0071e3] dark:ring-[#2997ff]"
                          : "group-hover:scale-105 group-focus-visible:ring-2 group-focus-visible:ring-[#0071e3]"
                      }`}
                    >
                      <MoveHorizontal className="w-4 h-4 text-ink" />
                    </div>
                  </div>

                  {/* Subtle Bottom Vignette strictly for Floating Glass Footer Legibility */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/35 via-black/10 to-transparent z-10"
                  />

                  {/* Floating Selective Liquid Glass Stage Bar */}
                  <div className="absolute inset-x-3 sm:inset-x-3.5 bottom-3 sm:bottom-3.5 z-30">
                    <div className="xr-glass-caption rounded-2xl px-4 py-3 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-[11px] font-mono opacity-75 truncate">
                          {activeStage.blueprintSpec}
                        </p>
                        <p className="text-xs sm:text-[13px] font-medium truncate">
                          {activeStage.num}. {activeStage.blueprintTitle}
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => stepDiscipline(-1)}
                          aria-label="Previous studio discipline"
                          className="w-8 h-8 rounded-full border border-current/15 flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
                        >
                          <ChevronLeft className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => stepDiscipline(1)}
                          aria-label="Next studio discipline"
                          className="w-8 h-8 rounded-full border border-current/15 flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
                        >
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                        <Link
                          to={`/contact?service=${encodeURIComponent(activeStage.category)}`}
                          aria-label={`Inquire about ${activeStage.label}`}
                          className="ml-1 inline-flex items-center gap-1 px-3 h-8 rounded-full bg-ink text-bg dark:bg-[#f4f5f7] dark:text-[#0b0c0f] text-xs font-medium hover:opacity-90 transition-opacity whitespace-nowrap"
                        >
                          <span>Start</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Full-Width Liquid Glass Directory Tiles Below Split */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4 mt-10 sm:mt-14"
          >
            <button
              type="button"
              onClick={() => scrollToSection("services")}
              className="group text-left xr-liquid-tile rounded-2xl p-5 flex items-start justify-between gap-4 cursor-pointer hover:-translate-y-0.5"
            >
              <div className="relative z-10">
                <p className="text-xs font-mono text-[#0071e3] dark:text-[#2997ff] mb-1">
                  01 · Services &amp; Pricing
                </p>
                <p className="text-sm font-medium text-ink group-hover:text-[#0071e3] dark:group-hover:text-[#2997ff] transition-colors">
                  Social Media, Software &amp; Websites
                </p>
              </div>
              <ArrowRight className="relative z-10 w-4 h-4 text-muted group-hover:text-ink group-hover:translate-x-0.5 transition-all shrink-0 mt-1" />
            </button>

            <button
              type="button"
              onClick={() => scrollToSection("our-works")}
              className="group text-left xr-liquid-tile rounded-2xl p-5 flex items-start justify-between gap-4 cursor-pointer hover:-translate-y-0.5"
            >
              <div className="relative z-10">
                <p className="text-xs font-mono text-[#0071e3] dark:text-[#2997ff] mb-1">
                  02 · Selected Works
                </p>
                <p className="text-sm font-medium text-ink group-hover:text-[#0071e3] dark:group-hover:text-[#2997ff] transition-colors">
                  Five live client projects in glass tiles
                </p>
              </div>
              <ArrowRight className="relative z-10 w-4 h-4 text-muted group-hover:text-ink group-hover:translate-x-0.5 transition-all shrink-0 mt-1" />
            </button>

            <Link
              to="/contact"
              className="group text-left xr-liquid-tile rounded-2xl p-5 flex items-start justify-between gap-4 hover:-translate-y-0.5"
            >
              <div className="relative z-10">
                <p className="text-xs font-mono text-[#0071e3] dark:text-[#2997ff] mb-1">
                  03 · Direct Collaboration
                </p>
                <p className="text-sm font-medium text-ink group-hover:text-[#0071e3] dark:group-hover:text-[#2997ff] transition-colors">
                  Share your brief and start a conversation
                </p>
              </div>
              <ArrowUpRight className="relative z-10 w-4 h-4 text-muted group-hover:text-ink group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 mt-1" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 2. Editorial Introduction / Studio Statement (Translucent veil over ambient colour) */}
      <section className="xr-section-veil py-20 sm:py-28 lg:py-36 px-5 sm:px-8 lg:px-12 border-t xr-divider">
        <div className="max-w-[920px] mx-auto text-center">
          <p className="text-xs sm:text-[13px] font-medium text-[#0071e3] dark:text-[#2997ff] tracking-[0.04em] mb-5">
            Studio Statement
          </p>
          <h2 className="font-display font-medium text-ink tracking-[-0.028em] leading-[1.08] text-[clamp(1.85rem,4.5vw,3.4rem)] mb-6">
            CREATIVITY WITHOUT LIMITS.
          </h2>
          <p className="text-base sm:text-xl lg:text-[1.45rem] text-muted leading-[1.55] font-normal max-w-[46ch] mx-auto">
            At Editable Creative Studio, we combine creativity, design and technology to turn ideas
            into meaningful digital experiences.
          </p>
        </div>
      </section>
    </>
  );
};

export default EditorialHero;
