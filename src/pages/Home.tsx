import React from "react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import PageTransition from "../components/PageTransition";
import { ArrowUpRight, ArrowRight, ShieldCheck, Clock, Globe, Sparkles } from "lucide-react";
import Portfolio from "../components/Portfolio";
import { PRODUCTIZED_SPRINTS, SPECIALIZED_OFFERINGS, EDITABLE_CARE_TIERS } from "../data/studioData";

import heroDeskWorkspace from "../assets/images/hero_desk_workspace_1786799868803.jpg";

// Selected showcase of studio engagements for homepage preview
const HOME_ENGAGEMENTS = [
  PRODUCTIZED_SPRINTS[2], // The Startup Launch Kit (Flagship)
  PRODUCTIZED_SPRINTS[0], // Brand Starter Sprint
  PRODUCTIZED_SPRINTS[1], // Digital Web Sprint
  PRODUCTIZED_SPRINTS[3], // Product & SaaS UI/UX Sprint
  SPECIALIZED_OFFERINGS[0], // 48-Hour UI/UX Audit
  EDITABLE_CARE_TIERS[1], // Growth Care (Recurring)
];

export default function Home() {
  return (
    <PageTransition>
      <div className="relative w-full">

        {/* HERO SECTION */}
        <section className="pt-12 sm:pt-16 md:pt-24 pb-16 md:pb-24 max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Hero Column: Massive Stacked Bold Typography */}
            <div className="md:col-span-6 lg:col-span-6 space-y-6 md:space-y-8">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-ink/10 dark:border-white/10 bg-surface/60 dark:bg-zinc-900/60 backdrop-blur-md">
                <span className="w-1.5 h-1.5 rounded-full bg-accent animate-ping" />
                <span className="text-[10px] font-mono font-bold uppercase tracking-[0.25em] text-ink/70 dark:text-white/70">
                  DESIGN-LED CREATIVE TECHNOLOGY STUDIO
                </span>
              </div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="text-4xl sm:text-6xl md:text-6xl lg:text-[4.4vw] font-display font-black tracking-[-0.03em] text-ink leading-[0.96] uppercase"
              >
                WE BUILD<br />
                BRANDS <span className="text-accent font-sans font-normal">&amp;</span><br />
                DIGITAL<br />
                EXPERIENCES<br />
                THAT PEOPLE<br />
                REMEMBER.
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-6 max-w-xl lg:max-w-2xl"
              >
                <p className="text-base sm:text-lg md:text-xl text-ink/70 dark:text-white/70 font-normal leading-relaxed">
                  Bridging Brand, Interface, Code, and Motion into one fluid creative system. We turn raw ideas into launch-ready digital products.
                </p>

                {/* Pill Action Buttons Row */}
                <div className="flex flex-wrap lg:flex-nowrap items-center gap-2.5 sm:gap-3 pt-2">
                  <Link
                    to="/packages"
                    className="px-5 sm:px-6 py-3.5 bg-ink text-white dark:bg-accent dark:text-white text-xs font-mono uppercase tracking-[0.14em] sm:tracking-[0.16em] font-bold rounded-full hover:bg-accent hover:text-white dark:hover:opacity-90 transition-all shadow-md flex items-center gap-2 cursor-pointer group whitespace-nowrap"
                  >
                    <span>EXPLORE ENGAGEMENTS</span>
                    <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                  </Link>

                  <Link
                    to="/contact?package=startup-launch-kit"
                    className="px-5 sm:px-6 py-3.5 border border-ink/30 dark:border-white/30 text-ink dark:text-white text-xs font-mono uppercase tracking-[0.14em] sm:tracking-[0.16em] font-bold rounded-full hover:bg-ink/5 dark:hover:bg-white/10 transition-all flex items-center gap-2 cursor-pointer group whitespace-nowrap"
                  >
                    <span>BOOK STUDIO KICKOFF</span>
                    <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                </div>

              </motion.div>
            </div>

            {/* Right Hero Column: High Quality Desk Laptop Workspace Photo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="md:col-span-6 lg:col-span-6 w-full flex justify-center md:justify-end"
            >
              <div className="relative w-full max-w-xl md:max-w-none overflow-hidden rounded-3xl bg-zinc-900 shadow-2xl border border-ink/10 dark:border-white/10 group">
                <img
                  src={heroDeskWorkspace}
                  onError={(e) => {
                    // Fallback to high resolution desk mockup URL if local bundle asset path ever varies
                    const target = e.currentTarget;
                    if (!target.src.includes("unsplash")) {
                      target.src = "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop";
                    }
                  }}
                  alt="Editable Creative Studio - Laptop Desk Workspace"
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-103"
                  referrerPolicy="no-referrer"
                  loading="eager"
                />
                
                {/* Overlay Studio Badge */}
                <div className="absolute bottom-4 left-4 right-4 bg-bg/90 dark:bg-black/85 backdrop-blur-md px-4 py-3 rounded-2xl border border-ink/10 dark:border-white/10 flex justify-between items-center text-[10px] font-mono uppercase tracking-wider text-ink dark:text-white shadow-md">
                  <span className="font-bold flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    BRAND STRATEGY &amp; DIGITAL DESIGN
                  </span>
                  <span className="text-accent font-bold">EDITABLE STUDIO</span>
                </div>
              </div>
            </motion.div>

          </div>
        </section>

        {/* 3. SELECTED WORK SECTION (MATCHING BOTTOM-LEFT OF REFERENCE IMAGE "(17) Selected Work") */}
        <Portfolio />

        {/* 4. PACKAGES & SERVICES LIST (Editorial Minimalist Architecture) */}
        <section id="packages-section" className="py-24 md:py-32 border-t border-ink/10 dark:border-white/10 max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 mb-16">
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-ink/40 dark:text-white/40 block">
                [ 05 PACKAGES AVAILABLE ]
              </span>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold tracking-tight uppercase text-ink">
                Our Services &amp; Packages
              </h2>
            </div>
            <Link
              to="/packages"
              className="text-xs font-mono uppercase tracking-widest text-accent hover:underline font-bold flex items-center gap-1.5"
            >
              <span>View Full Packages Guide</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {HOME_ENGAGEMENTS.map((pkg) => (
              <div
                key={pkg.id}
                className={`p-8 border rounded-2xl flex flex-col justify-between transition-all duration-300 group ${
                  pkg.isFeatured
                    ? "border-accent bg-surface/70 dark:bg-zinc-900 shadow-lg relative overflow-hidden"
                    : "border-ink/10 dark:border-white/10 hover:border-accent bg-surface/50 dark:bg-surface/20"
                }`}
              >
                {pkg.isFeatured && (
                  <div className="absolute top-0 right-0 w-32 h-32 bg-accent/15 rounded-full blur-2xl pointer-events-none" />
                )}

                <div className="space-y-4 relative z-10">
                  <div className="flex justify-between items-start gap-2">
                    <span className="text-xs font-mono font-bold text-ink/40 dark:text-white/40">
                      {pkg.num}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {pkg.badge && (
                        <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-accent text-white">
                          {pkg.badge.split("•")[0]}
                        </span>
                      )}
                      <span className="text-xs font-mono font-bold px-3 py-1 bg-ink/5 dark:bg-white/5 rounded-full text-accent border border-ink/10 dark:border-white/10">
                        {pkg.price}{pkg.pricePeriod || ""}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-2xl font-display font-bold uppercase text-ink group-hover:text-accent transition-colors">
                    {pkg.name}
                  </h3>

                  <p className="text-xs text-ink/60 dark:text-white/60 font-light leading-relaxed">
                    {pkg.desc}
                  </p>

                  <ul className="space-y-2 pt-3 border-t border-ink/5 dark:border-white/5">
                    {pkg.includes.slice(0, 4).map((item, idx) => (
                      <li key={idx} className="text-xs text-ink/70 dark:text-white/70 flex items-center gap-2 font-mono">
                        <span className="w-1 h-1 rounded-full bg-accent" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-8 mt-6 border-t border-ink/10 dark:border-white/10 flex items-center justify-between relative z-10">
                  <Link
                    to={`/contact?package=${pkg.ctaParam}`}
                    className="text-xs font-mono font-bold uppercase tracking-widest text-ink hover:text-accent flex items-center gap-1.5 group-hover:translate-x-1 transition-all"
                  >
                    <span>{pkg.ctaText}</span>
                    <ArrowUpRight size={14} />
                  </Link>

                  <Link
                    to="/packages"
                    className="text-[11px] font-mono uppercase tracking-widest text-ink/40 hover:text-ink transition-colors"
                  >
                    All Packages
                  </Link>
                </div>
              </div>
            ))}
          </div>

        </section>

        {/* 5. EDITORIAL STATEMENT */}
        <section className="py-24 md:py-36 border-t border-ink/10 dark:border-white/10 max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 text-center">
          <p className="text-xs font-mono uppercase tracking-[0.3em] text-ink/40 dark:text-white/40 mb-8">
            STUDIO PHILOSOPHY
          </p>
          <h3 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-medium max-w-5xl mx-auto leading-tight tracking-tight text-ink">
            &ldquo;We create digital artifacts that resonate. No templates. No noise. Just pure intent.&rdquo;
          </h3>
        </section>

        {/* 6. WHY US — MINIMALIST SWISS NUMBERED GRID */}
        <section className="py-20 md:py-28 border-t border-ink/10 dark:border-white/10 max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            
            <div className="space-y-4">
              <span className="text-xs font-mono font-bold text-accent uppercase tracking-widest block">
                01 / PRECISION
              </span>
              <h4 className="text-2xl font-display font-bold uppercase text-ink">
                Strategic Minimalism
              </h4>
              <p className="text-xs text-ink/60 dark:text-white/60 font-light leading-relaxed">
                We strip away unnecessary decoration to find the sharpest core essence of your brand. Purposeful aesthetics that command instant respect.
              </p>
            </div>

            <div className="space-y-4">
              <span className="text-xs font-mono font-bold text-accent uppercase tracking-widest block">
                02 / IMPACT
              </span>
              <h4 className="text-2xl font-display font-bold uppercase text-ink">
                Visceral Conversion
              </h4>
              <p className="text-xs text-ink/60 dark:text-white/60 font-light leading-relaxed">
                Every layout, animation, and typography decision is engineered to capture buyer attention and drive tangible business revenue.
              </p>
            </div>

            <div className="space-y-4">
              <span className="text-xs font-mono font-bold text-accent uppercase tracking-widest block">
                03 / VELOCITY
              </span>
              <h4 className="text-2xl font-display font-bold uppercase text-ink">
                Rapid Deployment
              </h4>
              <p className="text-xs text-ink/60 dark:text-white/60 font-light leading-relaxed">
                Agile sprints and seamless delivery. We turn briefs into production-ready web platforms and brand suites in record time.
              </p>
            </div>

          </div>
        </section>

      </div>
    </PageTransition>
  );
}

