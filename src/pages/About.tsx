import React from "react";
import PageTransition from "../components/PageTransition";
import { Link } from "react-router-dom";
import { ChevronRight, Target, Users, Zap, Palette, Rocket, CheckCircle2, ArrowRight } from "lucide-react";
import { FAQ } from "../components/FAQ";

const Section = ({ title, children, icon: Icon }: { title: string; children: React.ReactNode; icon: any }) => (
  <div className="border-t border-black/[0.06] dark:border-white/[0.08] pt-12 pb-16">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      <div className="flex items-center sm:items-start gap-3">
        <div className="w-10 h-10 rounded-full bg-[#0071e3]/10 text-[#0071e3] flex items-center justify-center shrink-0">
          <Icon size={18} />
        </div>
        <h2 className="text-2xl font-semibold text-ink">{title}</h2>
      </div>
      <div className="md:col-span-2 text-muted text-sm sm:text-base leading-relaxed space-y-4">
        {children}
      </div>
    </div>
  </div>
);

export default function About() {
  return (
    <PageTransition>
      <div className="max-w-[1024px] mx-auto px-4 sm:px-6 pt-12 sm:pt-16 pb-24">
        
        {/* Apple Hero Section */}
        <div className="mb-16 text-center max-w-3xl mx-auto space-y-4">
          <span className="apple-badge">
            Studio Story &amp; Philosophy
          </span>

          <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight text-ink leading-[1.08]">
            Design engineered for enduring value.
          </h1>

          <p className="text-base sm:text-lg text-muted leading-relaxed max-w-2xl mx-auto font-normal">
            Editable Creative Studio is a design-led creative technology studio. We specialize in empowering founders, seed startups, and ambitious businesses with high-converting brand identity, scalable web architecture, and kinetic motion.
          </p>

          <div className="pt-3">
            <Link
              to="/packages"
              className="apple-pill-btn text-sm px-6 py-2.5 font-normal"
            >
              <span>Explore Studio Engagements</span>
              <ChevronRight size={14} />
            </Link>
          </div>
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
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="p-7 rounded-[24px] border border-black/[0.06] dark:border-white/[0.08] bg-[#f5f5f7] dark:bg-[#161617] space-y-2">
                <div className="flex items-center gap-2.5 text-[#0071e3]">
                  <Palette size={18} />
                  <span className="font-semibold text-sm text-ink">Brand Architecture &amp; Identity</span>
                </div>
                <p className="text-xs text-muted leading-relaxed">
                  Logomarks, design tokens, typography scales, and modular color palettes built for digital scalability.
                </p>
              </div>

              <div className="p-7 rounded-[24px] border border-black/[0.06] dark:border-white/[0.08] bg-[#f5f5f7] dark:bg-[#161617] space-y-2">
                <div className="flex items-center gap-2.5 text-[#0071e3]">
                  <Rocket size={18} />
                  <span className="font-semibold text-sm text-ink">High-Speed Web Platforms</span>
                </div>
                <p className="text-xs text-muted leading-relaxed">
                  Production React, TypeScript, and modern styling engineered for fast load speeds and seamless conversions.
                </p>
              </div>

              <div className="p-7 rounded-[24px] border border-black/[0.06] dark:border-white/[0.08] bg-[#f5f5f7] dark:bg-[#161617] space-y-2">
                <div className="flex items-center gap-2.5 text-[#0071e3]">
                  <Users size={18} />
                  <span className="font-semibold text-sm text-ink">UI/UX &amp; Product Sprints</span>
                </div>
                <p className="text-xs text-muted leading-relaxed">
                  Deep customer journey mapping, wireframing, high-fidelity prototypes, and component library design.
                </p>
              </div>

              <div className="p-7 rounded-[24px] border border-black/[0.06] dark:border-white/[0.08] bg-[#f5f5f7] dark:bg-[#161617] space-y-2">
                <div className="flex items-center gap-2.5 text-[#0071e3]">
                  <Target size={18} />
                  <span className="font-semibold text-sm text-ink">Editable Care Retainers</span>
                </div>
                <p className="text-xs text-muted leading-relaxed">
                  Continuous monthly design improvements, new feature landing pages, and rapid UX iterations on tap.
                </p>
              </div>
            </div>
          </Section>

          <Section title="Who We Serve" icon={Users}>
            <p className="mb-4">We partner with founders and technical leaders who:</p>
            <div className="space-y-3">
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
            </div>
          </Section>

          {/* FAQ Accordion Section */}
          <FAQ />

        </div>

      </div>
    </PageTransition>
  );
}
