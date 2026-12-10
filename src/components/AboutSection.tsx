import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { COMPANY_INFO } from "../data/studioData";
import ScrollReveal from "./ScrollReveal";
import aboutStudioImg from "../assets/images/about_studio_space_1796845839955.jpg";

interface AboutSectionProps {
  isStandalonePage?: boolean;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ isStandalonePage = false }) => {
  return (
    <section
      id="about-us"
      className="bg-transparent py-20 sm:py-28 lg:py-36 px-5 sm:px-8 lg:px-12 border-t xr-divider scroll-mt-24"
    >
      <div className="max-w-[1280px] mx-auto">
        {/* Editorial Intro Row */}
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end mb-12 sm:mb-16">
            <div className="lg:col-span-6">
              <p className="text-xs sm:text-[13px] font-medium text-[#0071e3] dark:text-[#2997ff] tracking-[0.04em] mb-3.5">
                About Us
              </p>
              <h2 className="font-display font-medium text-ink tracking-[-0.03em] leading-[1.06] text-[clamp(2rem,4.6vw,3.5rem)]">
                WE MAKE IDEAS REAL.
              </h2>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <p className="text-base sm:text-lg text-ink/90 leading-relaxed">
                Editable Creative Studio is a creative technology company combining thoughtful
                design, practical software, and modern digital experiences.
              </p>
              <p className="text-sm sm:text-[15px] text-muted leading-relaxed">
                Founded by <span className="text-ink font-medium">{COMPANY_INFO.founder}</span> and
                based in Chennai while serving clients globally, we partner directly with businesses
                to build cohesive social media identities, dependable software, and responsive
                websites designed to endure.
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* Full-Width Art-Directed Studio Architecture Frame in Liquid Glass */}
        <ScrollReveal delay={0.08} y={24}>
          <div className="relative overflow-hidden rounded-[26px] sm:rounded-[30px] xr-liquid-tile p-1.5 sm:p-2 mb-12 sm:mb-14">
            <div className="aspect-[16/10] sm:aspect-[16/8.5] w-full overflow-hidden rounded-[20px] sm:rounded-[22px]">
              <img
                src={aboutStudioImg}
                alt="Minimalist contemporary creative studio interior bathed in soft architectural daylight"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </div>

            <div className="hidden sm:flex items-center justify-between absolute bottom-5 inset-x-5">
              <div className="xr-glass-caption rounded-full px-4 py-2 text-xs font-medium">
                {COMPANY_INFO.name}
              </div>
              <div className="xr-glass-caption rounded-full px-4 py-2 text-xs font-medium">
                {COMPANY_INFO.location}
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Quiet Metadata & Editorial Action Row */}
        <ScrollReveal delay={0.12}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-6 border-t xr-divider">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
              <span className="text-ink font-medium">Founded by {COMPANY_INFO.founder}</span>
              <span aria-hidden="true">·</span>
              <span>{COMPANY_INFO.location}</span>
              <span aria-hidden="true">·</span>
              <span>Social Media, Software &amp; Websites</span>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {!isStandalonePage && (
                <Link to="/about" className="xr-btn-secondary min-h-[44px] px-5 text-sm">
                  More About Us
                </Link>
              )}
              <Link to="/contact" className="xr-btn-primary min-h-[44px] px-6 text-sm">
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default AboutSection;
