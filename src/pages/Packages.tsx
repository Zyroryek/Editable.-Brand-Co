import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PageTransition from "../components/PageTransition";
import ServicesSection from "../components/ServicesSection";
import FAQ from "../components/FAQ";

export default function Packages() {
  return (
    <PageTransition>
      <div className="pt-20 sm:pt-24">
        {/* Unified Services & Pricing Showcase */}
        <ServicesSection />

        {/* Editorial FAQ */}
        <section className="bg-bg border-t xr-divider py-16 sm:py-24 px-5 sm:px-8 lg:px-12">
          <div className="max-w-[960px] mx-auto">
            <FAQ />
          </div>
        </section>

        {/* Quiet Contact Band */}
        <section className="bg-[var(--color-bg-warm)] border-t xr-divider py-16 sm:py-24 px-5 sm:px-8 lg:px-12">
          <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <p className="text-xs text-muted mb-2">Questions about scope?</p>
              <h2 className="font-display font-medium text-2xl sm:text-3xl text-ink mb-2">
                Share your requirements and we will guide you clearly.
              </h2>
            </div>
            <Link to="/contact" className="xr-btn-primary min-h-[48px] px-7 text-sm">
              <span>Contact Studio</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
