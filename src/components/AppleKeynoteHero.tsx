import React from "react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ChevronRight, Clock, ShieldCheck, CheckCircle2 } from "lucide-react";
import heroDeskWorkspace from "../assets/images/hero_desk_workspace_1786799868803.jpg";

export default function AppleKeynoteHero() {
  return (
    <section className="pt-12 sm:pt-16 md:pt-20 pb-16 w-full max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 text-center">
      {/* Eyebrow badge */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="mb-3"
      >
        <span className="theme-pill-azure">Creative Technology Studio</span>
      </motion.div>

      {/* Confident Apple Display Headline */}
      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
        className="text-4xl sm:text-6xl md:text-7xl font-semibold tracking-tight text-ink leading-[1.06] max-w-4xl lg:max-w-5xl mx-auto"
      >
        We build iconic brands and digital experiences.
      </motion.h1>

      {/* Elegant Subhead */}
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
        className="mt-4 sm:mt-5 text-lg sm:text-2xl text-muted font-normal leading-relaxed max-w-2xl lg:max-w-3xl mx-auto"
      >
        Bridging Brand Strategy, Modern Interface Design, High-Speed Code, and Kinetic Motion into one cohesive digital system.
      </motion.p>

      {/* Apple Dual Action Row (Pill + Text Link) */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-wrap items-center justify-center gap-4 pt-6"
      >
        <Link
          to="/packages"
          className="apple-pill-btn text-sm px-6 py-2.5 font-normal tracking-tight shadow-sm hover:scale-[1.02] active:scale-[0.98]"
        >
          <span>Explore Packages</span>
        </Link>

        <Link
          to="/contact?package=startup-launch-kit"
          className="apple-pill-btn-secondary text-sm px-6 py-2.5 font-normal tracking-tight hover:scale-[1.02] active:scale-[0.98]"
        >
          <span>Book Studio Kickoff</span>
          <ChevronRight size={15} />
        </Link>
      </motion.div>

      {/* Micro Specs Ribbon with thematic subtle tints */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.25 }}
        className="mt-8 flex flex-wrap items-center justify-center gap-3 text-xs font-normal"
      >
        <div className="theme-pill-amber">
          <Clock size={13} className="text-amber-600 dark:text-amber-400" />
          <span>2–4 Week Turnarounds</span>
        </div>
        <div className="theme-pill-orange">
          <ShieldCheck size={13} className="text-[#ff5500]" />
          <span>Fixed-Price Guarantee</span>
        </div>
        <div className="theme-pill-sage">
          <CheckCircle2 size={13} className="text-emerald-600 dark:text-emerald-400" />
          <span>100% Commercial IP Ownership</span>
        </div>
      </motion.div>

      {/* Studio Workspace Showcase Image */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="mt-12 sm:mt-16 w-full relative"
      >
        <div className="relative rounded-[28px] sm:rounded-[36px] overflow-hidden border border-black/[0.08] dark:border-white/[0.1] shadow-2xl shadow-black/10 dark:shadow-black/50 bg-black/5 dark:bg-white/5 w-full">
          <img
            src={heroDeskWorkspace}
            alt="Editable Creative Studio Workspace"
            className="w-full h-[380px] sm:h-[500px] md:h-[620px] lg:h-[720px] xl:h-[820px] object-cover object-center transform hover:scale-[1.01] transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
          <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex items-center justify-between pointer-events-none text-white">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
              <span className="text-[11px] sm:text-xs font-medium tracking-wide drop-shadow-md">
                Editable Creative Studio • Bangalore &amp; Remote Global
              </span>
            </div>
            <span className="hidden sm:inline-block text-[11px] font-mono text-white/80 bg-black/40 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
              EST. 2024
            </span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
