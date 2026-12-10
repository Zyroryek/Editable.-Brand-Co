import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PageTransition from "../components/PageTransition";
import EditorialHero from "../components/EditorialHero";
import ServicesSection from "../components/ServicesSection";
import PortfolioShowcase from "../components/PortfolioShowcase";
import WhyChooseSection from "../components/WhyChooseSection";
import TestimonialsSection from "../components/TestimonialsSection";
import AboutSection from "../components/AboutSection";
import ScrollReveal from "../components/ScrollReveal";

export default function Home() {
  return (
    <PageTransition>
      <div className="w-full">
        {/* 1. Editorial Hero & Studio Statement (Creativity Without Limits) */}
        <EditorialHero />

        {/* 2. Unified Services & Pricing (Social Media, Software, Website with Monthly/Yearly toggle) */}
        <ServicesSection />

        {/* 3. Our Works — Horizontal Sliding Tiles (One Work Per Tile) */}
        <PortfolioShowcase />

        {/* 4. Why Choose Us */}
        <WhyChooseSection />

        {/* 5. Customer Testimonials (What Our Clients Say) */}
        <TestimonialsSection />

        {/* 6. About Us (We Make Ideas Real) */}
        <AboutSection />

        {/* 7. Minimal Closing Call-to-Action in Liquid Glass */}
        <section className="xr-section-veil py-20 sm:py-28 px-5 sm:px-8 lg:px-12 border-t xr-divider">
          <div className="max-w-[920px] mx-auto">
            <ScrollReveal>
              <div className="xr-liquid-tile rounded-[28px] sm:rounded-[32px] px-6 py-12 sm:px-12 sm:py-16 text-center">
                <p className="text-xs sm:text-[13px] font-medium text-[#0071e3] dark:text-[#2997ff] tracking-[0.04em] mb-4">
                  Start a Conversation
                </p>
                <h2 className="font-display font-medium text-ink tracking-[-0.028em] leading-[1.08] text-[clamp(1.9rem,4.4vw,3.25rem)] mb-5">
                  Ready to bring your next project to life?
                </h2>
                <p className="text-[15px] sm:text-base text-muted leading-relaxed max-w-[52ch] mx-auto mb-8">
                  Tell us what you are building across Social Media, Software, or Web. We will review
                  your requirements and follow up with clear next steps.
                </p>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
                  <Link to="/contact" className="xr-btn-primary min-h-[48px] px-7 text-[15px]">
                    <span>Start a Project</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a href="#services" className="xr-btn-secondary min-h-[48px] px-7 text-[15px]">
                    Explore Services
                  </a>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
