import React from "react";
import PageTransition from "../components/PageTransition";
import { Link } from "react-router-dom";
import { ChevronRight, Target, Users, Zap, Palette, Rocket, CheckCircle2, ArrowRight } from "lucide-react";
import { FAQ } from "../components/FAQ";

const Section = ({ title, children, icon: Icon }: { title: string; children: React.ReactNode; icon: any }) => (
  <div className="border-t border-neutral-200 dark:border-neutral-800 pt-8 pb-12">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="flex items-center sm:items-start gap-3">
        <div className="w-8 h-8 rounded-[2px] bg-accent/10 text-accent flex items-center justify-center shrink-0">
          <Icon size={16} />
        </div>
        <h2 className="text-xl font-semibold text-neutral-900 dark:text-white">{title}</h2>
      </div>
      <div className="md:col-span-2 text-neutral-600 dark:text-neutral-300 text-sm leading-relaxed space-y-4">
        {children}
      </div>
    </div>
  </div>
);

export default function About() {
  return (
    <PageTransition>
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 pt-8 sm:pt-12 pb-20">
        
        {/* Hero Section */}
        <div className="mb-12 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[2px] bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            <span className="text-xs font-semibold tracking-normal text-neutral-800 dark:text-neutral-200">
              Studio Story &amp; Philosophy
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-neutral-900 dark:text-white leading-[1.15]">
            Modern, manageable, and high-impact design engineered for growth.
          </h1>

          <p className="text-base text-neutral-600 dark:text-neutral-300 leading-relaxed max-w-2xl">
            Editable Creative Studio is a design-led creative technology studio. We specialize in empowering founders, seed startups, and ambitious businesses with high-converting brand identity, scalable web architecture, and kinetic motion.
          </p>

          <div className="pt-2">
            <Link
              to="/packages"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent hover:bg-accent-alt text-white text-xs font-semibold rounded-[2px] transition-colors shadow-xs"
            >
              <span>Explore Studio Engagements</span>
              <ArrowRight size={13} />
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
            <p className="mb-4">
              We approach every engagement with holistic craftsmanship across visual systems, code, and storytelling:
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-[2px] border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1a] space-y-1.5">
                <div className="flex items-center gap-2 text-accent">
                  <Palette size={16} />
                  <span className="font-semibold text-xs text-neutral-900 dark:text-white">Brand Architecture &amp; Identity</span>
                </div>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                  Logomarks, design tokens, typography scales, and modular color palettes built for digital scalability.
                </p>
              </div>

              <div className="p-4 rounded-[2px] border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1a] space-y-1.5">
                <div className="flex items-center gap-2 text-accent">
                  <Rocket size={16} />
                  <span className="font-semibold text-xs text-neutral-900 dark:text-white">High-Speed Web Platforms</span>
                </div>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                  Production React, TypeScript, and modern styling engineered for fast load speeds and seamless conversions.
                </p>
              </div>

              <div className="p-4 rounded-[2px] border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1a] space-y-1.5">
                <div className="flex items-center gap-2 text-accent">
                  <Users size={16} />
                  <span className="font-semibold text-xs text-neutral-900 dark:text-white">UI/UX &amp; Product Sprints</span>
                </div>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                  Deep customer journey mapping, wireframing, high-fidelity prototypes, and component library design.
                </p>
              </div>

              <div className="p-4 rounded-[2px] border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1a] space-y-1.5">
                <div className="flex items-center gap-2 text-accent">
                  <Target size={16} />
                  <span className="font-semibold text-xs text-neutral-900 dark:text-white">Editable Care Retainers</span>
                </div>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                  Continuous monthly design improvements, new feature landing pages, and rapid UX iterations on tap.
                </p>
              </div>
            </div>
          </Section>

          <Section title="Who We Serve" icon={Users}>
            <p className="mb-2">We partner with founders and technical leaders who:</p>
            <div className="space-y-2">
              {[
                "Are launching a 0-to-1 company and need a definitive brand identity and launch site.",
                "Have an existing product that requires a modern, minimalist interface redesign.",
                "Want rapid 2-to-4 week sprints with transparent pricing and no scope creep.",
                "Seek enterprise-grade quality without the slow overhead of traditional agencies."
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2.5 text-xs text-neutral-700 dark:text-neutral-300">
                  <CheckCircle2 size={14} className="text-accent shrink-0" />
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
