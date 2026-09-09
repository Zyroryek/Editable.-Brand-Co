import React from "react";
import PageTransition from "../components/PageTransition";
import { Link } from "react-router-dom";
import { ChevronRight, Target, Users, Zap, Palette, Rocket, CheckCircle2, ArrowRight } from "lucide-react";
import { FAQ } from "../components/FAQ";
import {
  ScrollSection,
  ScrollTypography,
  ScrollStaggerGroup,
  ScrollRevealBox,
} from "../components/ScrollReveal";

const Section = ({ title, children, icon: Icon }: { title: string; children: React.ReactNode; icon: any }) => (
  <ScrollSection className="border-t border-black/[0.06] dark:border-white/[0.08] pt-12 pb-16" yOffset={22}>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      <div className="flex items-center sm:items-start gap-3">
        <div className="w-10 h-10 rounded-full bg-[#0071e3]/10 text-[#0071e3] flex items-center justify-center shrink-0">
          <Icon size={18} />
        </div>
        <ScrollTypography as="h2" text={title} className="text-2xl font-semibold text-ink" />
      </div>
      <div className="md:col-span-2 text-muted text-sm sm:text-base leading-relaxed space-y-4">
        {children}
      </div>
    </div>
  </ScrollSection>
);

export default function About() {
  return (
    <PageTransition>
      <div className="w-full max-w-[1600px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 pt-12 sm:pt-16 pb-24">
        
        {/* Apple Hero Section */}
        <div className="mb-16 text-center max-w-3xl mx-auto space-y-4">
          <span className="theme-pill-azure">
            Studio Story &amp; Philosophy
          </span>

          <ScrollTypography
            as="h1"
            staggerWords
            text="Design engineered for enduring value."
            className="text-4xl sm:text-6xl font-semibold tracking-tight text-ink leading-[1.08]"
          />

          <ScrollTypography
            as="p"
            delay={0.12}
            className="text-base sm:text-lg text-muted leading-relaxed max-w-2xl mx-auto font-normal"
          >
            Editable Creative Studio is a design-led creative technology studio. We specialize in empowering founders, seed startups, and ambitious businesses with high-converting brand identity, scalable web architecture, and kinetic motion.
          </ScrollTypography>

          <ScrollRevealBox delay={0.2} className="pt-3">
            <Link
              to="/packages"
              className="apple-pill-btn text-sm px-6 py-2.5 font-normal"
            >
              <span>Explore Studio Engagements</span>
              <ChevronRight size={14} />
            </Link>
          </ScrollRevealBox>
        </div>

        {/* Content Sections */}
        <div className="mt-8">
          
          <Section title="Our Mission" icon={Target}>
            <p>
              In today&apos;s fast-paced digital landscape, we believe every venture deserves a world-class visual presence without being locked into bloated agency retainers or fragile design templates.
            </p>
            <p>
              Our mission is to bridge the gap between high-end, bespoke art direction and high-speed web production. We deliver living brand systems and clean codebase architectures that teams can maintain and evolve with total confidence.
            </p>
          </Section>

          <Section title="Core Capabilities" icon={Zap}>
            <p className="mb-6">
              We approach every engagement with holistic craftsmanship across visual systems, code, and storytelling:
            </p>
            
            <ScrollStaggerGroup className="grid grid-cols-1 sm:grid-cols-2 gap-5" staggerDelay={0.06}>
              <div className="p-7 rounded-[24px] border border-black/[0.06] dark:border-white/[0.08] bg-surface dark:bg-[#151924] space-y-2.5">
                <div className="w-8 h-8 rounded-lg bg-blue-500/10 text-[#0071e3] flex items-center justify-center">
                  <Palette size={16} />
                </div>
                <div>
                  <h3 className="font-semibold text-sm text-ink">Brand Architecture &amp; Identity</h3>
                  <p className="text-xs text-muted leading-relaxed mt-1">
                    Logomarks, design tokens, typography scales, and modular color palettes built for digital scalability.
                  </p>
                </div>
              </div>

              <div className="p-7 rounded-[24px] border border-black/[0.06] dark:border-white/[0.08] bg-surface dark:bg-[#151924] space-y-2.5">
                <div className="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                  <Rocket size={16} />
                </div>
                <div>
                  <h3 className="font-semibold text-sm text-ink">High-Speed Web Platforms</h3>
                  <p className="text-xs text-muted leading-relaxed mt-1">
                    Production React, TypeScript, and modern styling engineered for fast load speeds and seamless conversions.
                  </p>
                </div>
              </div>

              <div className="p-7 rounded-[24px] border border-black/[0.06] dark:border-white/[0.08] bg-surface dark:bg-[#151924] space-y-2.5">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                  <Users size={16} />
                </div>
                <div>
                  <h3 className="font-semibold text-sm text-ink">UI/UX &amp; Product Sprints</h3>
                  <p className="text-xs text-muted leading-relaxed mt-1">
                    Deep customer journey mapping, wireframing, high-fidelity prototypes, and component library design.
                  </p>
                </div>
              </div>

              <div className="p-7 rounded-[24px] border border-black/[0.06] dark:border-white/[0.08] bg-surface dark:bg-[#151924] space-y-2.5">
                <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                  <Target size={16} />
                </div>
                <div>
                  <h3 className="font-semibold text-sm text-ink">Editable Care Retainers</h3>
                  <p className="text-xs text-muted leading-relaxed mt-1">
                    Continuous monthly design improvements, new feature landing pages, and rapid UX iterations on tap.
                  </p>
                </div>
              </div>
            </ScrollStaggerGroup>
          </Section>

          <Section title="Who We Serve" icon={Users}>
            <p className="mb-4">We partner with founders and technical leaders who:</p>
            <ScrollStaggerGroup className="space-y-3" staggerDelay={0.05}>
              {[
                "Are launching a 0-to-1 company and need a definitive brand identity and launch site.",
                "Have an existing product that requires a modern, minimalist interface redesign.",
                "Want rapid 2-to-4 week sprints with transparent pricing and no scope creep.",
                "Seek enterprise-grade quality without the slow overhead of traditional agencies."
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300">
                  <CheckCircle2 size={16} className="text-[#0071e3] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </ScrollStaggerGroup>
          </Section>

          {/* FAQ Accordion Section */}
          <FAQ />

        </div>

      </div>
    </PageTransition>
  );
}
