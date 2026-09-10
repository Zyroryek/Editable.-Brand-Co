import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight, Lock, Zap, Fingerprint, ChevronRight, Clock, ShieldCheck, CheckCircle2 } from "lucide-react";
import { playClickSound, playHoverSound } from "../lib/sound";

export default function PaywayHero() {
  const [isUnforgettableOn, setIsUnforgettableOn] = useState(true);
  const [activeCardIndex, setActiveCardIndex] = useState<number | null>(null);
  const [headlineWord, setHeadlineWord] = useState<"Brands" | "Websites" | "Products">("Brands");

  const toggleSwitch = () => {
    playClickSound();
    setIsUnforgettableOn((prev) => !prev);
  };

  const cycleHeadlineWord = () => {
    playClickSound();
    setHeadlineWord((prev) => {
      if (prev === "Brands") return "Websites";
      if (prev === "Websites") return "Products";
      return "Brands";
    });
  };

  // 6 Sleek Brand/Tech Cards matching the fan-out in the Payway screenshot
  const cards = [
    {
      id: "amber",
      title: "Identity",
      tag: "Design",
      bg: "from-[#f59e0b] to-[#d97706]",
      textColor: "text-neutral-950",
      rot: -20,
      x: -95,
      y: -24,
      chip: "bg-amber-300/60",
    },
    {
      id: "white",
      title: "Tokens",
      tag: "Design",
      bg: "from-[#f4f4f7] to-[#e4e4e9]",
      textColor: "text-neutral-800",
      rot: -12,
      x: -58,
      y: -18,
      chip: "bg-neutral-300",
    },
    {
      id: "black",
      title: "Motion",
      tag: "Kinetic",
      bg: "from-[#1f1f23] to-[#0c0c0e]",
      textColor: "text-white",
      rot: -5,
      x: -20,
      y: -12,
      chip: "bg-neutral-600",
    },
    {
      id: "green",
      title: "TypeScript",
      tag: "Code",
      bg: "from-[#00c950] to-[#009e3e]",
      textColor: "text-white",
      rot: 2,
      x: 18,
      y: -8,
      chip: "bg-emerald-300/70",
    },
    {
      id: "blue",
      title: "React",
      tag: "App",
      bg: "from-[#0071e3] to-[#005bb5]",
      textColor: "text-white",
      rot: 9,
      x: 56,
      y: -4,
      chip: "bg-blue-300/60",
    },
    {
      id: "silver",
      title: "Launch",
      tag: "Cloud",
      bg: "from-[#ffffff] to-[#e6e8ee]",
      textColor: "text-neutral-900",
      rot: 16,
      x: 94,
      y: 0,
      chip: "bg-neutral-300",
    },
  ];

  return (
    <section className="relative w-full overflow-hidden pt-12 sm:pt-16 md:pt-20 pb-20 sm:pb-28 bg-[#fafafc] dark:bg-[#0c0d12] transition-colors duration-500">
      
      {/* Background Soft Studio Radiance */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-gradient-to-tr from-amber-500/[0.04] via-blue-500/[0.04] to-[#ff5500]/[0.05] blur-[120px] pointer-events-none rounded-full" />
      
      {/* Subtle left margin indicator (matching screenshot) */}
      <div className="hidden lg:block absolute left-0 top-1/2 -translate-y-1/2 w-3 h-8 rounded-r-full bg-[#ff5500] shadow-[0_0_12px_rgba(255,85,0,0.5)] opacity-80" />

      <div className="w-full max-w-[1600px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 relative z-10">
        
        {/* Main Composition Box */}
        <div className="flex flex-col items-center text-center">

          {/* Showcase Card behind the Hero Quote */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative w-full max-w-5xl lg:max-w-6xl mx-auto select-none rounded-[32px] sm:rounded-[40px] md:rounded-[48px] p-6 sm:p-10 md:p-12 lg:py-14 lg:px-12 bg-white/85 dark:bg-[#121319]/90 backdrop-blur-2xl border border-black/[0.07] dark:border-white/[0.09] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.06),0_2px_8px_rgba(0,0,0,0.03)] dark:shadow-[0_30px_90px_-20px_rgba(0,0,0,0.7)] transition-all overflow-hidden"
          >
            {/* Subtle Inner Ambient Glow */}
            <div className="absolute top-0 right-1/4 w-80 h-44 bg-[#ff5500]/[0.05] dark:bg-[#ff5500]/[0.08] blur-[70px] pointer-events-none rounded-full" />
            <div className="absolute bottom-0 left-1/4 w-80 h-44 bg-blue-500/[0.03] dark:bg-blue-500/[0.05] blur-[70px] pointer-events-none rounded-full" />

            {/* Studio Badge Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-black/[0.04] dark:bg-white/[0.06] border border-black/[0.06] dark:border-white/[0.08] text-neutral-600 dark:text-neutral-400 text-[11px] sm:text-xs font-semibold tracking-wide mb-6 sm:mb-8">
              <span className="w-2 h-2 rounded-full bg-[#ff5500] animate-pulse" />
              <span>Editable Creative Studio &bull; Sprint Delivery Engine</span>
            </div>
            
            {/* ROW 1: [Card Deck Slot] + WORD + that stay + [3D Toggle] */}
            <div className="flex flex-col md:flex-row items-center justify-center md:gap-x-4 lg:gap-x-6 gap-y-4 sm:gap-y-6 leading-none">
              
              {/* Floating Card Deck Component (Desktop inline, Mobile centered on its own row) */}
              <div 
                className="relative inline-flex items-center justify-center h-14 sm:h-16 w-60 sm:w-68 md:w-72 lg:w-80 my-2 sm:my-3 md:my-0 md:mr-3 shrink-0"
                onMouseEnter={playHoverSound}
              >
                {/* Dark Dock Bezel Frame */}
                <div className="absolute inset-0 bg-neutral-900 dark:bg-black rounded-[22px] sm:rounded-[24px] border-[2.5px] border-neutral-800 dark:border-neutral-700 shadow-xl shadow-black/20 flex items-center justify-center overflow-visible z-10">
                  
                  {/* Fanned Out Cards */}
                  <div className="relative w-full h-full flex items-center justify-center">
                    {cards.map((c, i) => {
                      const isHovered = activeCardIndex === i;
                      return (
                        <motion.div
                          key={c.id}
                          onMouseEnter={() => {
                            setActiveCardIndex(i);
                            playHoverSound();
                          }}
                          onMouseLeave={() => setActiveCardIndex(null)}
                          animate={{
                            rotate: isHovered ? c.rot * 0.7 : c.rot,
                            x: isHovered ? c.x * 1.08 : c.x,
                            y: isHovered ? c.y - 14 : c.y,
                            scale: isHovered ? 1.12 : 1,
                            zIndex: isHovered ? 30 : i + 2,
                          }}
                          transition={{ type: "spring", stiffness: 380, damping: 24 }}
                          className={`absolute w-12 sm:w-14 md:w-16 h-16 sm:h-20 md:h-22 rounded-[10px] sm:rounded-[12px] bg-gradient-to-br ${c.bg} shadow-lg shadow-black/30 border border-white/20 p-1.5 flex flex-col justify-between cursor-pointer`}
                          style={{
                            transformOrigin: "bottom center",
                          }}
                        >
                          <div className="flex justify-between items-start">
                            <span className={`text-[7px] sm:text-[8px] font-bold ${c.textColor} opacity-90 uppercase tracking-tighter`}>
                              {c.tag}
                            </span>
                            <div className={`w-2 sm:w-2.5 h-1.5 sm:h-2 rounded-[2px] ${c.chip}`} />
                          </div>
                          <span className={`text-[8px] sm:text-[10px] font-semibold ${c.textColor} font-mono leading-none tracking-tight`}>
                            {c.title}
                          </span>
                        </motion.div>
                      );
                    })}
                  </div>

                  {/* Dark Floating Cursor Pointer (matching screenshot) */}
                  <motion.div
                    animate={{
                      y: [0, -4, 0],
                      x: [0, 2, 0],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="absolute -bottom-5 -left-3 z-30 pointer-events-none drop-shadow-[0_4px_8px_rgba(0,0,0,0.5)]"
                  >
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M3 3L10.07 19.97L12.58 12.58L19.97 10.07L3 3Z"
                        fill="#18181b"
                        stroke="#ffffff"
                        strokeWidth="1.8"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </motion.div>

                </div>
              </div>

              {/* Text + Toggle Group: "Brands that stay [Toggle]" */}
              <div className="flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-4 gap-y-2 sm:gap-y-3">
                {/* Dynamic Interactive Word ("Brands" / "Websites" / "Products") */}
                <motion.span
                  key={headlineWord}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  onClick={cycleHeadlineWord}
                  title="Click to switch discipline"
                  className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-neutral-900 dark:text-white cursor-pointer hover:opacity-90 transition-opacity"
                >
                  {headlineWord}
                </motion.span>

                {/* "that stay" text */}
                <span className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-neutral-900 dark:text-white">
                  that stay
                </span>

                {/* 3D Green Toggle Switch */}
                <motion.button
                  onClick={toggleSwitch}
                  whileTap={{ scale: 0.94 }}
                  className={`relative inline-flex items-center w-16 sm:w-20 md:w-22 h-9 sm:h-10 md:h-11 rounded-full p-1 transition-all duration-300 cursor-pointer shadow-lg border ${
                    isUnforgettableOn
                      ? "bg-gradient-to-b from-[#00d054] to-[#00b347] border-[#009c3e] shadow-[inset_0_2px_4px_rgba(0,0,0,0.2),0_6px_18px_rgba(0,208,84,0.4)]"
                      : "bg-neutral-300 dark:bg-neutral-700 border-neutral-400 dark:border-neutral-600 shadow-[inset_0_2px_4px_rgba(0,0,0,0.15)]"
                  }`}
                  title="Toggle Display Slogan Mode"
                >
                  <motion.div
                    animate={{
                      x: isUnforgettableOn ? (typeof window !== "undefined" && window.innerWidth < 640 ? 26 : 38) : 0,
                    }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    className="w-7 sm:w-8 md:w-9 h-7 sm:h-8 md:h-9 rounded-full bg-gradient-to-b from-white via-white to-neutral-200 shadow-[0_3px_8px_rgba(0,0,0,0.35),0_1px_2px_rgba(0,0,0,0.15)] flex items-center justify-center border border-black/5"
                  >
                    <div className={`w-2 h-2 rounded-full ${isUnforgettableOn ? "bg-[#00c850]" : "bg-neutral-400"}`} />
                  </motion.div>
                </motion.button>
              </div>

            </div>

            {/* LINE 2: "unforgettable" / "iconic" + [3D Graphic Badges Cluster] */}
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5 md:gap-6 mt-4 sm:mt-6 md:mt-5">
              
              {/* Vibrant Orange Bold Display Text with Backlight Glow Card */}
              <div className="relative inline-flex items-center justify-center">
                {/* Soft warm backdrop card behind quote highlight */}
                <div className="absolute -inset-x-4 sm:-inset-x-8 -inset-y-2 sm:-inset-y-3 bg-[#ff5500]/[0.08] dark:bg-[#ff5500]/[0.15] rounded-[22px] sm:rounded-[30px] blur-xl -z-10" />
                
                <motion.h1
                  key={isUnforgettableOn ? "unforgettable" : "iconic"}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{
                    scale: 1,
                    opacity: 1,
                  }}
                  transition={{ duration: 0.3 }}
                  className="text-5xl sm:text-7xl md:text-8xl lg:text-[104px] xl:text-[116px] font-extrabold tracking-tight text-[#ff5500] drop-shadow-sm font-sans"
                >
                  {isUnforgettableOn ? "unforgettable" : "iconic"}
                </motion.h1>
              </div>

              {/* 3D Graphic Badges Cluster (Lightning, Fingerprint, Padlock) */}
              <div className="inline-flex items-center gap-2 sm:gap-3 pl-1 sm:pl-2">
                
                {/* 1. Dark Squircle with 3D Yellow Lightning Bolt ⚡ */}
                <motion.div
                  whileHover={{ scale: 1.1, rotate: -2 }}
                  className="w-11 h-11 sm:w-14 sm:h-14 md:w-15 md:h-15 rounded-[16px] sm:rounded-[20px] bg-gradient-to-br from-[#2a2b30] to-[#121316] border border-white/10 shadow-xl shadow-black/25 flex items-center justify-center -rotate-6 transition-transform cursor-pointer"
                  title="Lightning Speed: 2-4 Week Sprints"
                  onClick={playClickSound}
                >
                  <Zap className="fill-amber-400 text-amber-400 drop-shadow-[0_2px_8px_rgba(251,191,36,0.7)]" size={22} />
                </motion.div>

                {/* 2. Frosted Glass Tile with Orange Fingerprint Scan 👆 */}
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 2 }}
                  className="w-11 h-11 sm:w-14 sm:h-14 md:w-15 md:h-15 rounded-[16px] sm:rounded-[20px] bg-white/70 dark:bg-white/15 backdrop-blur-xl border border-white/80 dark:border-white/20 shadow-2xl flex items-center justify-center rotate-3 transition-transform cursor-pointer"
                  title="Biometric Precision: Verified 100% IP Transfer"
                  onClick={playClickSound}
                >
                  <Fingerprint className="text-[#ff5500] drop-shadow-[0_2px_6px_rgba(255,85,0,0.4)]" size={22} />
                </motion.div>

                {/* 3. Glossy Cobalt Blue Squircle with 3D Silver Padlock 🔒 */}
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 4 }}
                  className="w-11 h-11 sm:w-14 sm:h-14 md:w-15 md:h-15 rounded-[16px] sm:rounded-[20px] bg-gradient-to-br from-[#2563eb] to-[#1d4ed8] shadow-xl shadow-blue-600/35 flex items-center justify-center rotate-6 transition-transform cursor-pointer"
                  title="Fixed-Price Protection: Zero Retainers"
                  onClick={playClickSound}
                >
                  <Lock className="text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.3)]" size={20} />
                </motion.div>

              </div>

            </div>

          </motion.div>

          {/* Clean Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mt-8 sm:mt-10 text-base sm:text-lg md:text-xl text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto font-normal leading-relaxed"
          >
            We engineer high-impact brands, production codebases, and digital experiences that people remember. From sprint kickoff to market launch in 2–4 weeks.
          </motion.p>

          {/* Primary Action Button with Orange Corner Slash (Matching Screenshot) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22 }}
            className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-4 sm:gap-5"
          >
            {/* The Payway-Style "Get started" Button */}
            <Link
              to="/packages"
              onClick={playClickSound}
              className="group relative inline-flex items-center justify-between gap-4 pl-8 pr-3 py-3.5 rounded-[18px] bg-[#1a1a1e] hover:bg-black text-white text-sm sm:text-base font-semibold shadow-xl shadow-black/15 hover:shadow-2xl hover:shadow-black/25 transition-all duration-300 border border-white/10 hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Get started</span>
              
              {/* Angled Orange Corner Accent */}
              <div className="w-9 sm:w-10 h-8 sm:h-9 rounded-[11px] bg-[#ff5500] group-hover:bg-[#ff4000] flex items-center justify-center text-white shadow-sm transition-all duration-300 group-hover:translate-x-0.5">
                <ArrowRight size={17} className="stroke-[2.5]" />
              </div>
            </Link>

            {/* Secondary Option */}
            <Link
              to="/contact?package=startup-launch-kit"
              onClick={playClickSound}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[18px] text-sm sm:text-base font-medium text-neutral-700 dark:text-neutral-300 hover:text-neutral-950 dark:hover:text-white bg-black/[0.04] dark:bg-white/[0.06] hover:bg-black/[0.08] dark:hover:bg-white/[0.1] transition-all"
            >
              <span>Book studio kickoff</span>
              <ChevronRight size={16} />
            </Link>
          </motion.div>

          {/* Trust Metrics Ribbon */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-10 sm:mt-12 flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs text-neutral-500 dark:text-neutral-400"
          >
            <div className="flex items-center gap-2">
              <Clock size={14} className="text-[#ff5500]" />
              <span>2–4 Week Turnarounds</span>
            </div>
            <span className="text-neutral-300 dark:text-neutral-700">•</span>
            <div className="flex items-center gap-2">
              <ShieldCheck size={14} className="text-blue-500" />
              <span>100% Commercial IP Transfer</span>
            </div>
            <span className="text-neutral-300 dark:text-neutral-700">•</span>
            <div className="flex items-center gap-2">
              <CheckCircle2 size={14} className="text-emerald-500" />
              <span>Fixed Transparent Pricing</span>
            </div>
          </motion.div>

        </div>

      </div>

    </section>
  );
}
