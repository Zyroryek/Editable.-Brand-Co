import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PageTransition from "../components/PageTransition";
import AboutSection from "../components/AboutSection";
import WhyChooseSection from "../components/WhyChooseSection";
import FAQ from "../components/FAQ";
import ScrollReveal from "../components/ScrollReveal";

export default function About() {
  return (
    <PageTransition>
      <div className="pt-20 sm:pt-24">
        {/* Main Editorial About Chapter */}
        <AboutSection isStandalonePage />

        {/* Genuine Studio Strengths */}
        <WhyChooseSection />

        {/* FAQ */}
        <section className="bg-[var(--color-bg-warm)] border-t xr-divider py-16 sm:py-24 px-5 sm:px-8 lg:px-12">
          <div className="max-w-[960px] mx-auto">
            <FAQ />
          </div>
        </section>

        {/* Quiet Closing CTA */}
        <section className="bg-bg border-t xr-divider py-16 sm:py-24 px-5 sm:px-8 lg:px-12">
          <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <ScrollReveal>
              <div>
                <p className="text-xs text-muted mb-2">Work With Editable Creative Studio</p>
                <h2 className="font-display font-medium text-2xl sm:text-3xl text-ink">
                  Let&apos;s build something meaningful together.
                </h2>
              </div>
            </ScrollReveal>
            <Link to="/contact" className="xr-btn-primary min-h-[48px] px-7 text-sm">
              <span>Start a Project</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
