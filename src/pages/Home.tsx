import React from "react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import PageTransition from "../components/PageTransition";
import {
  ArrowRight,
  ChevronRight,
  Sparkles,
  Rocket,
  Palette,
  Laptop,
  Layers,
  ShieldCheck,
  Zap,
  CheckCircle2,
  Clock,
  ArrowUpRight,
  Building2,
  Users,
  Code2
} from "lucide-react";
import { PRODUCTIZED_SPRINTS, SPECIALIZED_OFFERINGS, EDITABLE_CARE_TIERS } from "../data/studioData";
import heroDeskWorkspace from "../assets/images/hero_desk_workspace_1786799868803.jpg";
import PaywayHero from "../components/PaywayHero";
import {
  ScrollSection,
  ScrollTypography,
  ScrollRevealBox,
  ScrollStaggerGroup,
} from "../components/ScrollReveal";

// Selected studio engagements for preview
const FEATURED_ENGAGEMENTS = [
  PRODUCTIZED_SPRINTS[2], // The Startup Launch Kit (Flagship)
  PRODUCTIZED_SPRINTS[0], // Brand Starter Sprint
  PRODUCTIZED_SPRINTS[1], // Digital Web Sprint
  PRODUCTIZED_SPRINTS[3], // Product & SaaS UI/UX Sprint
  SPECIALIZED_OFFERINGS[0], // 48-Hour UI/UX Audit
  EDITABLE_CARE_TIERS[1], // Growth Care (Recurring)
];

// Apple-style capability tiles with subtle, professional theme color accents
const QUICK_TILES = [
  {
    icon: Rocket,
    title: "Startup Launch Kit",
    desc: "Complete 0-to-1 brand & web platform",
    link: "/contact?package=startup-launch-kit",
    iconStyle: "bg-orange-500/[0.08] text-[#ff5500] group-hover:bg-[#ff5500] group-hover:text-white border border-orange-500/15"
  },
  {
    icon: Palette,
    title: "Brand Starter",
    desc: "Logo, typography & visual token system",
    link: "/contact?package=brand-starter",
    iconStyle: "bg-amber-500/[0.08] text-amber-600 dark:text-amber-400 group-hover:bg-amber-500 group-hover:text-white border border-amber-500/10"
  },
  {
    icon: Laptop,
    title: "Digital Web Launch",
    desc: "High-performance marketing & product sites",
    link: "/contact?package=digital-web-sprint",
    iconStyle: "bg-indigo-500/[0.08] text-indigo-600 dark:text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white border border-indigo-500/10"
  },
  {
    icon: Layers,
    title: "Product & SaaS UI/UX",
    desc: "Application design systems & prototypes",
    link: "/contact?package=saas-ui-ux-sprint",
    iconStyle: "bg-blue-500/[0.08] text-blue-600 dark:text-blue-400 group-hover:bg-blue-600 group-hover:text-white border border-blue-500/10"
  },
  {
    icon: Zap,
    title: "48-Hour UX Audit",
    desc: "Rapid conversion teardown & roadmap",
    link: "/contact?package=ux-audit",
    iconStyle: "bg-amber-500/[0.08] text-amber-600 dark:text-amber-400 group-hover:bg-amber-500 group-hover:text-white border border-amber-500/10"
  },
  {
    icon: ShieldCheck,
    title: "Editable Care",
    desc: "Dedicated monthly design & code retainer",
    link: "/packages",
    iconStyle: "bg-emerald-500/[0.08] text-emerald-600 dark:text-emerald-400 group-hover:bg-emerald-600 group-hover:text-white border border-emerald-500/10"
  }
];

export default function Home() {
  return (
    <PageTransition>
      <div className="relative w-full">

        {/* 1. PAYWAY-STYLE EXPRESSIVE HERO */}
        <PaywayHero />

        {/* 2. SIGNATURE APPLE QUICK CAPABILITY TILES */}
        <ScrollSection className="py-12 bg-surface/70 border-y border-black/[0.06] dark:border-white/[0.08]" yOffset={20}>
          <div className="w-full max-w-[1600px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16">
            <ScrollStaggerGroup className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 lg:gap-5" staggerDelay={0.05}>
              {QUICK_TILES.map((tile, i) => {
                const IconComponent = tile.icon;
                return (
                  <Link
                    key={i}
                    to={tile.link}
                    className="p-5 bg-white dark:bg-[#151924] rounded-[20px] border border-black/[0.05] dark:border-white/[0.07] hover:shadow-md hover:scale-[1.02] transition-all group flex flex-col justify-between"
                  >
                    <div className="space-y-2.5">
                      <div className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${tile.iconStyle}`}>
                        <IconComponent size={17} />
                      </div>
                      <h3 className="text-xs font-semibold text-ink leading-tight">
                        {tile.title}
                      </h3>
                      <p className="text-[11px] text-muted leading-snug line-clamp-2">
                        {tile.desc}
                      </p>
                    </div>
                    <div className="pt-3 text-[11px] font-normal text-[#ff5500] flex items-center gap-0.5 group-hover:underline">
                      <span>Learn more</span>
                      <ChevronRight size={12} />
                    </div>
                  </Link>
                );
              })}
            </ScrollStaggerGroup>
          </div>
        </ScrollSection>

        {/* 3. ABOUT THE STUDIO / COMPANY SPOTLIGHT */}
        <ScrollSection className="py-20 border-t border-black/[0.06] dark:border-white/[0.08] w-full max-w-[1600px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <span className="theme-pill-azure">
              About The Studio
            </span>
            <ScrollTypography
              as="h2"
              staggerWords
              text="Where bespoke design meets production code."
              className="text-3xl sm:text-5xl font-semibold tracking-tight text-ink"
            />
            <ScrollTypography
              as="p"
              delay={0.12}
              className="text-base text-muted max-w-xl mx-auto font-normal"
            >
              Editable Creative Studio was founded to eliminate traditional agency bloat. We engineer living brand identities, scalable web architectures, and kinetic digital experiences.
            </ScrollTypography>
          </div>

          {/* Company Bento Grid with Payway warm tints */}
          <div className="space-y-4">
            
            {/* Top Row: Main Ethos Card & Quick Studio Metrics */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {/* Main Ethos Card */}
              <ScrollRevealBox delay={0.05} className="lg:col-span-2 p-8 sm:p-10 rounded-[28px] bg-gradient-to-br from-orange-50/40 via-surface to-amber-50/20 dark:from-[#1c120c]/40 dark:via-[#14151c] dark:to-[#0c0d12] border border-orange-200/50 dark:border-orange-900/30 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="w-10 h-10 rounded-full bg-[#ff5500]/10 text-[#ff5500] flex items-center justify-center border border-[#ff5500]/20">
                    <Building2 size={20} />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-semibold text-ink tracking-tight">
                    Built to be adaptable. Engineered to scale.
                  </h3>
                  <p className="text-sm sm:text-base text-muted leading-relaxed font-normal">
                    Most digital agencies hand over static mockups or fragile templates that crumble as your product evolves. We do things differently. At Editable, we create modular design tokens, production-ready React and TypeScript codebases, and brand systems that your team can effortlessly edit, adapt, and scale.
                  </p>
                </div>

                <div className="pt-2 flex items-center gap-4">
                  <Link
                    to="/about"
                    className="apple-pill-btn text-xs sm:text-sm px-5 py-2.5 font-normal inline-flex items-center gap-2"
                  >
                    <span>Read Our Studio Story</span>
                    <ArrowRight size={14} />
                  </Link>
                  <Link
                    to="/contact"
                    className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 hover:text-[#ff5500] dark:hover:text-[#ff5500] font-normal transition-colors"
                  >
                    Meet the Team &rarr;
                  </Link>
                </div>
              </ScrollRevealBox>

              {/* Studio Key Metrics Card */}
              <ScrollRevealBox delay={0.12} className="p-8 sm:p-10 rounded-[28px] bg-white dark:bg-[#151924] border border-black/[0.06] dark:border-white/[0.08] shadow-sm flex flex-col justify-between space-y-6">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500 block mb-1">
                    Studio Vital Stats
                  </span>
                  <h4 className="text-xl font-semibold text-ink">
                    Predictable Delivery
                  </h4>
                </div>

                <div className="grid grid-cols-2 gap-4 divide-y sm:divide-y-0 divide-black/[0.06] dark:divide-white/[0.08]">
                  <div>
                    <span className="text-2xl sm:text-3xl font-semibold text-amber-600 dark:text-amber-400 block font-mono">2–4 Wks</span>
                    <span className="text-xs text-muted block mt-0.5">Average sprint turnaround</span>
                  </div>
                  <div>
                    <span className="text-2xl sm:text-3xl font-semibold text-[#ff5500] dark:text-[#ff6a1a] block font-mono">100%</span>
                    <span className="text-xs text-muted block mt-0.5">Commercial IP transferred</span>
                  </div>
                  <div className="pt-3 sm:pt-0">
                    <span className="text-2xl sm:text-3xl font-semibold text-ink block font-mono">Zero</span>
                    <span className="text-xs text-muted block mt-0.5">Middlemen or account reps</span>
                  </div>
                  <div className="pt-3 sm:pt-0">
                    <span className="text-2xl sm:text-3xl font-semibold text-emerald-600 dark:text-emerald-400 block font-mono">Chennai</span>
                    <span className="text-xs text-muted block mt-0.5">HQ, serving global clients</span>
                  </div>
                </div>
              </ScrollRevealBox>
            </div>

            {/* Bottom Row: 3 Core Studio Pillars */}
            <ScrollStaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-4" staggerDelay={0.08}>
              
              {/* Pillar 1 */}
              <div className="p-7 rounded-[24px] bg-surface dark:bg-[#151924] border border-black/[0.06] dark:border-white/[0.08] hover:border-indigo-500/30 transition-all space-y-3 group">
                <div className="w-9 h-9 rounded-full bg-indigo-500/[0.1] text-indigo-600 dark:text-indigo-400 flex items-center justify-center border border-indigo-500/15">
                  <Users size={18} />
                </div>
                <h4 className="text-base font-semibold text-ink group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  Direct Founder Access
                </h4>
                <p className="text-xs sm:text-sm text-muted leading-relaxed font-normal">
                  Work directly with lead designers and technologists from kickoff to launch. No junior account buffers or fragmented communication.
                </p>
              </div>

              {/* Pillar 2 */}
              <div className="p-7 rounded-[24px] bg-surface dark:bg-[#151924] border border-black/[0.06] dark:border-white/[0.08] hover:border-orange-500/30 transition-all space-y-3 group">
                <div className="w-9 h-9 rounded-full bg-orange-500/[0.1] text-[#ff5500] flex items-center justify-center border border-orange-500/15">
                  <Code2 size={18} />
                </div>
                <h4 className="text-base font-semibold text-ink group-hover:text-[#ff5500] transition-colors">
                  Code &amp; Canvas Harmony
                </h4>
                <p className="text-xs sm:text-sm text-muted leading-relaxed font-normal">
                  We don&apos;t just deliver static Figma artboards. We engineer modern, responsive web applications with TypeScript, Tailwind CSS, and smooth motion.
                </p>
              </div>

              {/* Pillar 3 */}
              <div className="p-7 rounded-[24px] bg-surface dark:bg-[#151924] border border-black/[0.06] dark:border-white/[0.08] hover:border-emerald-500/30 transition-all space-y-3 group">
                <div className="w-9 h-9 rounded-full bg-emerald-500/[0.1] text-emerald-600 dark:text-emerald-400 flex items-center justify-center border border-emerald-500/15">
                  <ShieldCheck size={18} />
                </div>
                <h4 className="text-base font-semibold text-ink group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                  Full IP Ownership
                </h4>
                <p className="text-xs sm:text-sm text-muted leading-relaxed font-normal">
                  Every asset, logo vector, component library, and repository line is 100% yours upon sprint completion. Zero hidden license traps.
                </p>
              </div>

            </ScrollStaggerGroup>

          </div>
        </ScrollSection>

        {/* 4. APPLE BENTO LINEUP: PRODUCTIZED SPRINTS */}
        <ScrollSection className="py-20 border-t border-black/[0.06] dark:border-white/[0.08] w-full max-w-[1600px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <span className="theme-pill-indigo">
              Sprint Lineup
            </span>
            <ScrollTypography
              as="h2"
              staggerWords
              text="Engineered for rapid growth and clear ROI."
              className="text-3xl sm:text-5xl font-semibold tracking-tight text-ink"
            />
            <ScrollTypography
              as="p"
              delay={0.12}
              className="text-base text-muted max-w-xl mx-auto"
            >
              Transparent, fixed pricing. Senior hands-on craft. Zero agency retainers.
            </ScrollTypography>
          </div>

          <ScrollStaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8" staggerDelay={0.08}>
            {FEATURED_ENGAGEMENTS.map((pkg) => (
              <div
                key={pkg.id}
                className={`p-7 sm:p-8 rounded-[28px] flex flex-col justify-between transition-all ${
                  pkg.isFeatured
                    ? "bg-white dark:bg-[#151924] border-2 border-[#ff5500] shadow-md shadow-orange-500/[0.1] relative"
                    : "bg-surface dark:bg-[#151924] border border-black/[0.06] dark:border-white/[0.08] hover:shadow-md"
                }`}
              >
                <div className="space-y-4">
                  
                  {/* Card Header: Tag & Price */}
                  <div className="flex justify-between items-start gap-2">
                    <div className="flex items-center gap-2">
                      {pkg.badge && (
                        <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#ff5500] text-white">
                          {pkg.badge.split("•")[0]}
                        </span>
                      )}
                      <span className="text-xs text-muted flex items-center gap-1">
                        <Clock size={12} className="text-neutral-400" />
                        <span>{pkg.turnaround}</span>
                      </span>
                    </div>
                    <span className="text-base font-semibold text-ink font-mono">
                      {pkg.price}{pkg.pricePeriod || ""}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div>
                    <h3 className="text-xl font-semibold text-ink">
                      {pkg.name}
                    </h3>
                    <p className="text-xs text-muted mt-1.5 leading-relaxed">
                      {pkg.desc}
                    </p>
                  </div>

                  {/* Deliverables Checklist */}
                  <ul className="space-y-2 pt-4 border-t border-black/[0.06] dark:border-white/[0.08]">
                    {pkg.includes.slice(0, 4).map((item, idx) => (
                      <li key={idx} className="text-xs text-neutral-600 dark:text-neutral-300 flex items-center gap-2">
                        <CheckCircle2 size={14} className="text-[#ff5500] shrink-0" />
                        <span className="line-clamp-1">{item}</span>
                      </li>
                    ))}
                  </ul>

                </div>

                {/* Bottom Action Pill & Details */}
                <div className="pt-6 mt-6 border-t border-black/[0.06] dark:border-white/[0.08] flex items-center justify-between">
                  <Link
                    to={`/contact?package=${pkg.ctaParam}`}
                    className="apple-pill-btn text-xs px-4 py-2 font-normal"
                  >
                    <span>{pkg.ctaText}</span>
                    <ChevronRight size={13} />
                  </Link>

                  <Link
                    to="/packages"
                    className="text-xs text-muted hover:text-ink transition-colors"
                  >
                    View details
                  </Link>
                </div>
              </div>
            ))}
          </ScrollStaggerGroup>

          <ScrollRevealBox delay={0.2} className="mt-12 text-center">
            <Link
              to="/packages"
              className="apple-link text-base font-medium"
            >
              <span>Compare all sprint scopes and retainer packages</span>
              <ChevronRight size={16} />
            </Link>
          </ScrollRevealBox>

        </ScrollSection>

        {/* 5. CINEMATIC APPLE KEYNOTE BANNER */}
        <ScrollSection className="py-24 bg-gradient-to-b from-[#120f0e] via-[#0c0d12] to-[#06070a] text-white border-y border-neutral-800/80 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,85,0,0.12),transparent_70%)] pointer-events-none" />
          <div className="w-full max-w-[1600px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 text-center space-y-6 relative z-10">
            <span className="text-xs font-semibold uppercase tracking-wider text-orange-400 block">
              Studio Manifesto
            </span>
            <ScrollTypography
              as="h3"
              staggerWords
              text="&ldquo;We design digital artifacts that endure. Zero clutter. Zero boilerplate. Just pure intention.&rdquo;"
              className="text-3xl sm:text-5xl md:text-6xl font-semibold max-w-4xl mx-auto leading-tight tracking-tight text-white"
            />
            <ScrollRevealBox delay={0.25} className="pt-4 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/about"
                className="apple-pill-btn text-sm px-6 py-2.5 font-normal shadow-lg shadow-orange-600/20"
              >
                <span>Read our studio manifesto</span>
                <ArrowRight size={14} />
              </Link>
            </ScrollRevealBox>
          </div>
        </ScrollSection>

        {/* 6. APPLE VALUE PILLARS (Why Editable) */}
        <ScrollSection className="py-24 w-full max-w-[1600px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="theme-pill-sage">
              The Editable Advantage
            </span>
            <ScrollTypography
              as="h2"
              staggerWords
              text="Why ambitious founders partner with Editable."
              className="text-3xl sm:text-4xl font-semibold tracking-tight text-ink"
            />
            <ScrollTypography
              as="p"
              delay={0.12}
              className="text-base text-muted"
            >
              Direct collaboration with senior creative technologists. Zero agency fluff.
            </ScrollTypography>
          </div>

          <ScrollStaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-8" staggerDelay={0.08}>
            
            <div className="p-8 rounded-[28px] bg-surface dark:bg-[#151924] border border-black/[0.06] dark:border-white/[0.08] hover:border-orange-500/20 transition-all space-y-3 group">
              <div className="w-10 h-10 rounded-full bg-orange-500/[0.08] text-[#ff5500] border border-orange-500/15 flex items-center justify-center font-semibold text-sm">
                01
              </div>
              <h3 className="text-xl font-semibold text-ink group-hover:text-[#ff5500] transition-colors">
                Strategic Minimalism
              </h3>
              <p className="text-xs sm:text-sm text-muted leading-relaxed">
                We strip away decorative distraction to reveal the core purpose of your brand. Purposeful aesthetics that command customer trust and enterprise credibility.
              </p>
            </div>

            <div className="p-8 rounded-[28px] bg-surface dark:bg-[#151924] border border-black/[0.06] dark:border-white/[0.08] hover:border-indigo-500/20 transition-all space-y-3 group">
              <div className="w-10 h-10 rounded-full bg-indigo-500/[0.08] text-indigo-600 dark:text-indigo-400 border border-indigo-500/15 flex items-center justify-center font-semibold text-sm">
                02
              </div>
              <h3 className="text-xl font-semibold text-ink group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                High-Converting UI/UX
              </h3>
              <p className="text-xs sm:text-sm text-muted leading-relaxed">
                Every layout, visual hierarchy, and micro-interaction is engineered to engage user attention and convert visitors into active customers.
              </p>
            </div>

            <div className="p-8 rounded-[28px] bg-surface dark:bg-[#151924] border border-black/[0.06] dark:border-white/[0.08] hover:border-amber-500/20 transition-all space-y-3 group">
              <div className="w-10 h-10 rounded-full bg-amber-500/[0.08] text-amber-600 dark:text-amber-400 border border-amber-500/15 flex items-center justify-center font-semibold text-sm">
                03
              </div>
              <h3 className="text-xl font-semibold text-ink group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                Rapid Sprint Velocity
              </h3>
              <p className="text-xs sm:text-sm text-muted leading-relaxed">
                Fixed timelines and agile 2-to-4 week sprints. We take your requirements and deliver a production-ready website and design system in record time.
              </p>
            </div>

          </ScrollStaggerGroup>
        </ScrollSection>

      </div>
    </PageTransition>
  );
}
