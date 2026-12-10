import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Check, X } from "lucide-react";
import { STUDIO_SERVICES, StudioService } from "../data/studioData";
import ScrollReveal from "./ScrollReveal";

import socialMediaImg from "../assets/images/service_social_media_1796845837473.jpg";
import softwareSystemImg from "../assets/images/service_software_system_1796845837185.jpg";
import websiteCraftImg from "../assets/images/service_website_craft_1796845838063.jpg";

type BillingCycle = "Monthly" | "Yearly";

const SERVICE_IMAGES: Record<StudioService["id"], { src: string; alt: string }> = {
  "social-media": {
    src: socialMediaImg,
    alt: "Art-directed social media identity and editorial layout cards on warm architectural stone",
  },
  software: {
    src: softwareSystemImg,
    alt: "Minimalist desktop display presenting structured business software and operational workflows",
  },
  website: {
    src: websiteCraftImg,
    alt: "Responsive desktop and mobile website design displayed in a serene architectural gallery space",
  },
};

export const ServicesSection: React.FC = () => {
  const [billing, setBilling] = useState<BillingCycle>("Yearly");
  const [activeService, setActiveService] = useState<StudioService | null>(null);

  const isYearly = billing === "Yearly";

  return (
    <section
      id="services"
      className="xr-section-veil py-20 sm:py-28 lg:py-32 px-5 sm:px-8 lg:px-12 border-t xr-divider scroll-mt-24"
    >
      <div className="max-w-[1280px] mx-auto">
        {/* Unified Editorial Services & Pricing Header with Billing Switch */}
        <ScrollReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16 sm:mb-20">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-[13px] font-medium text-[#0071e3] dark:text-[#2997ff] tracking-[0.04em] mb-3.5">
                Services &amp; Pricing
              </p>
              <h2 className="font-display font-medium text-ink tracking-[-0.028em] leading-[1.08] text-[clamp(1.9rem,4.2vw,3.25rem)] mb-4">
                Three focused disciplines, transparent plans.
              </h2>
              <p className="text-[15px] sm:text-base text-muted leading-relaxed">
                We dedicate our studio exclusively to Social Media, Software, and Website
                solutions—with straightforward Monthly and Yearly options built right in.
              </p>
            </div>

            {/* Minimal Segmented Billing Toggle */}
            <div className="flex flex-col items-start lg:items-end gap-2 shrink-0">
              <div
                role="radiogroup"
                aria-label="Billing period"
                className="inline-flex items-center p-1 rounded-full xr-liquid-tile"
              >
                {(["Monthly", "Yearly"] as BillingCycle[]).map((cycle) => {
                  const active = billing === cycle;
                  return (
                    <button
                      key={cycle}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setBilling(cycle)}
                      className={`relative px-6 py-2 min-h-[40px] rounded-full text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        active ? "text-ink" : "text-muted hover:text-ink"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="services-billing-pill"
                          transition={{ type: "spring", stiffness: 460, damping: 36 }}
                          className="absolute inset-0 rounded-full bg-white/90 dark:bg-white/15 shadow-sm border border-white/80 dark:border-white/20"
                        />
                      )}
                      <span className="relative z-10">{cycle}</span>
                    </button>
                  );
                })}
              </div>
              <span className="text-xs text-muted px-1">
                Switch between Monthly &amp; Yearly billing
              </span>
            </div>
          </div>
        </ScrollReveal>

        {/* Alternating Editorial Service + Integrated Pricing Rows */}
        <div className="divide-y xr-divider">
          {STUDIO_SERVICES.map((service, index) => {
            const media = SERVICE_IMAGES[service.id];
            const isReversed = index % 2 === 1;
            const currentPrice = isYearly ? service.annualPrice : service.monthlyPrice;
            const currentUnit = isYearly ? "/ year" : "/ month";
            const alternatePrice = isYearly
              ? `Monthly: ${service.monthlyPrice} / month`
              : `Yearly: ${service.annualPrice} / year`;

            const selectHref = `/contact?service=${encodeURIComponent(
              service.category
            )}&package=${encodeURIComponent(billing)}`;

            return (
              <ScrollReveal key={service.id} y={24}>
                <article
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center ${
                    index === 0 ? "pb-16 sm:pb-24" : "py-16 sm:py-24"
                  } ${index === STUDIO_SERVICES.length - 1 ? "pb-0" : ""}`}
                >
                  {/* Visual Column — Liquid Glass Framed Tile */}
                  <div className={`lg:col-span-7 ${isReversed ? "lg:order-2" : "lg:order-1"}`}>
                    <div className="group relative overflow-hidden rounded-[24px] sm:rounded-[28px] xr-liquid-tile p-1.5 sm:p-2">
                      <div className="aspect-[4/3] w-full overflow-hidden rounded-[18px] sm:rounded-[20px]">
                        <img
                          src={media.src}
                          alt={media.alt}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                        />
                      </div>

                      {/* Selective Frosted Glass Index + Live Price Caption */}
                      <div className="absolute bottom-4 inset-x-4 flex items-center justify-between gap-3">
                        <div className="xr-glass-caption rounded-full px-3.5 py-1.5 text-xs font-medium flex items-center gap-2">
                          <span className="font-mono tabular-nums opacity-70">{service.num}</span>
                          <span aria-hidden="true" className="opacity-35">
                            ·
                          </span>
                          <span>{service.title}</span>
                        </div>

                        <div className="xr-glass-caption rounded-full px-3.5 py-1.5 text-xs font-medium tabular-nums">
                          {currentPrice} {currentUnit}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Editorial Narrative + Integrated Pricing Column */}
                  <div className={`lg:col-span-5 ${isReversed ? "lg:order-1" : "lg:order-2"}`}>
                    <p className="text-xs font-mono text-muted tabular-nums mb-2.5">
                      {service.num} · Service &amp; Plan
                    </p>

                    <h3 className="font-display font-medium text-ink tracking-[-0.025em] text-2xl sm:text-3xl lg:text-[2.2rem] mb-4">
                      {service.title}
                    </h3>

                    {/* Integrated Animated Price Display */}
                    <div className="mb-5 pb-5 border-b xr-divider">
                      <div className="min-h-[48px] flex items-baseline gap-2 overflow-hidden">
                        <AnimatePresence mode="wait" initial={false}>
                          <motion.div
                            key={`${service.id}-${billing}`}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                            className="flex items-baseline gap-2"
                          >
                            <span className="font-display font-medium text-3xl sm:text-[2.45rem] tracking-[-0.03em] text-ink tabular-nums">
                              {currentPrice}
                            </span>
                            <span className="text-sm text-muted">{currentUnit}</span>
                          </motion.div>
                        </AnimatePresence>
                      </div>
                      <p className="text-xs text-muted mt-1 tabular-nums">{alternatePrice}</p>
                      {service.note && (
                        <p className="text-xs font-medium text-ink/85 mt-2">{service.note}</p>
                      )}
                    </div>

                    <p className="text-[15px] sm:text-base text-muted leading-relaxed mb-6">
                      {service.shortDesc}
                    </p>

                    {/* Clean Unboxed Deliverables List */}
                    <ul className="space-y-2.5 mb-8">
                      {service.deliverables.slice(0, 3).map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-ink/90">
                          <Check className="w-4 h-4 text-[#0071e3] dark:text-[#2997ff] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Actions */}
                    <div className="flex flex-wrap items-center gap-3">
                      <Link to={selectHref} className="xr-btn-primary min-h-[44px] px-6 text-sm">
                        <span>Get Started</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => setActiveService(service)}
                        className="xr-btn-secondary min-h-[44px] px-5 text-sm"
                      >
                        Learn More
                      </button>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>

      {/* Selective Liquid Glass Service Detail Modal */}
      <AnimatePresence>
        {activeService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveService(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/50 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-detail-heading"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg xr-glass-surface rounded-[26px] p-6 sm:p-8 relative"
            >
              <button
                type="button"
                onClick={() => setActiveService(null)}
                aria-label="Close service details"
                className="absolute top-5 right-5 w-9 h-9 rounded-full flex items-center justify-center hover:bg-black/[0.06] dark:hover:bg-white/[0.1] text-ink transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <p className="text-xs font-mono text-muted mb-2">
                {activeService.num} · Service &amp; Pricing
              </p>
              <h3
                id="service-detail-heading"
                className="font-display font-medium text-2xl sm:text-3xl text-ink mb-3 pr-8"
              >
                {activeService.title}
              </h3>
              <p className="text-sm sm:text-[15px] text-muted leading-relaxed mb-5">
                {activeService.description}
              </p>

              {/* Both Monthly & Yearly Rates */}
              <div className="grid grid-cols-2 gap-3 pb-5 mb-5 border-b xr-divider">
                <div className="rounded-2xl p-3.5 bg-black/[0.03] dark:bg-white/[0.04] border xr-divider">
                  <p className="text-xs text-muted mb-1">Monthly</p>
                  <p className="font-display font-medium text-lg text-ink tabular-nums">
                    {activeService.monthlyPrice}
                    <span className="text-xs text-muted font-normal"> / month</span>
                  </p>
                </div>
                <div className="rounded-2xl p-3.5 bg-black/[0.03] dark:bg-white/[0.04] border xr-divider">
                  <p className="text-xs text-muted mb-1">Yearly</p>
                  <p className="font-display font-medium text-lg text-ink tabular-nums">
                    {activeService.annualPrice}
                    <span className="text-xs text-muted font-normal"> / year</span>
                  </p>
                </div>
              </div>

              <div className="pb-6 border-b xr-divider mb-6">
                <p className="text-xs font-medium text-muted mb-3">Key deliverables</p>
                <ul className="space-y-2.5">
                  {activeService.deliverables.slice(0, 3).map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-ink">
                      <Check className="w-4 h-4 text-[#0071e3] dark:text-[#2997ff] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                {activeService.note && (
                  <p className="mt-4 text-xs font-medium text-ink/85">{activeService.note}</p>
                )}
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <Link
                  to={`/contact?service=${encodeURIComponent(
                    activeService.category
                  )}&package=${encodeURIComponent(billing)}`}
                  onClick={() => setActiveService(null)}
                  className="xr-btn-primary flex-1 min-h-[46px]"
                >
                  <span>Select {activeService.title}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => setActiveService(null)}
                  className="xr-btn-secondary min-h-[46px]"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ServicesSection;
