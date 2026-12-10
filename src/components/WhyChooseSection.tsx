import React from "react";
import { WHY_CHOOSE_ITEMS } from "../data/studioData";
import ScrollReveal from "./ScrollReveal";

export const WhyChooseSection: React.FC = () => {
  return (
    <section
      id="why-choose-us"
      className="bg-transparent py-20 sm:py-28 lg:py-32 px-5 sm:px-8 lg:px-12 border-t xr-divider"
    >
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Sticky Editorial Lead Column */}
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <ScrollReveal>
            <p className="text-xs sm:text-[13px] font-medium text-[#0071e3] dark:text-[#2997ff] tracking-[0.04em] mb-3.5">
              Why Choose Us
            </p>
            <h2 className="font-display font-medium text-ink tracking-[-0.028em] leading-[1.08] text-[clamp(1.9rem,4vw,3.1rem)] mb-5">
              Built around clarity, restraint, and lasting utility.
            </h2>
            <p className="text-[15px] sm:text-base text-muted leading-relaxed max-w-[44ch]">
              Businesses work with Editable Creative Studio when they want design and engineering
              that feel considered, work dependably, and represent their brand with confidence.
            </p>
          </ScrollReveal>
        </div>

        {/* Clean Editorial Principles List with Subtle Hairline Dividers (Zero repetitive cards) */}
        <div className="lg:col-span-7 divide-y xr-divider border-t xr-divider lg:border-t-0">
          {WHY_CHOOSE_ITEMS.map((item, idx) => (
            <ScrollReveal key={item.num} delay={idx * 0.05} y={16}>
              <div className="py-7 sm:py-8 first:pt-7 lg:first:pt-0 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline">
                <span className="sm:col-span-2 text-xs font-mono text-muted tabular-nums">
                  {item.num}
                </span>
                <div className="sm:col-span-10 space-y-2">
                  <h3 className="font-display font-medium text-xl sm:text-[1.35rem] text-ink">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-muted leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;
