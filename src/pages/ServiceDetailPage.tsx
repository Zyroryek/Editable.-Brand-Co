import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { BRAND, PROCESS_STEPS, SERVICES, type ServicePackage, type ServiceSlug } from '../data/content';
import { ResilientImage } from '../components/ResilientImage';

interface ServiceDetailPageProps {
  service: ServicePackage;
  reducedMotion: boolean;
  onBackServices: () => void;
  onOpenService: (slug: ServiceSlug) => void;
  onOpenWorks: () => void;
  onRequestQuote: (serviceTitle: string) => void;
}

/**
 * Dedicated indexable service landing page preserving the studio's minimal editorial
 * design language, light/dark parity, and responsive mobile-compact rhythm.
 */
export function ServiceDetailPage({
  service,
  reducedMotion,
  onBackServices,
  onOpenService,
  onOpenWorks,
  onRequestQuote,
}: ServiceDetailPageProps) {
  const otherServices = SERVICES.filter((item) => item.id !== service.id);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] pt-[74px] sm:pt-28 pb-14 sm:pb-20">
      {/* Breadcrumb & Hero Intro */}
      <section className="site-container pb-8 sm:pb-14">
        <nav aria-label="Breadcrumb" className="mb-4 sm:mb-7">
          <ol className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs text-[var(--text-muted)]">
            <li>
              <a
                href="/services"
                onClick={(e) => {
                  e.preventDefault();
                  onBackServices();
                }}
                className="inline-flex items-center gap-1.5 font-medium hover:text-[var(--text)] transition-colors min-h-[38px]"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>All Services</span>
              </a>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-[var(--text)] font-medium">
              {service.title}
            </li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 items-end">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <p className="apple-eyebrow text-[var(--accent)] mb-2 sm:mb-2.5">
              {service.number} · {service.eyebrow}
            </p>
            <h1
              className="apple-hero-title text-[var(--text)]"
              style={{ fontSize: 'clamp(1.85rem, 6.2vw, 4.1rem)' }}
            >
              {service.title}
            </h1>
            <p className="mt-3 sm:mt-5 text-[14.5px] sm:text-lg text-[var(--text-muted)] leading-relaxed max-w-2xl">
              {service.overview}
            </p>

            <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={() => onRequestQuote(service.title)}
                className="apple-btn-primary cursor-pointer w-full sm:w-auto"
              >
                <span>Request Custom Quote</span>
                <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              </button>
              <a
                href="/works"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenWorks();
                }}
                className="apple-btn-secondary w-full sm:w-auto"
              >
                <span>Explore Works</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative aspect-[4/3] w-full rounded-[18px] sm:rounded-[28px] overflow-hidden border border-[var(--border)] bg-[#08080A] shadow-[0_14px_38px_rgba(0,0,0,0.12)] dark:shadow-[0_18px_48px_rgba(0,0,0,0.5)]">
              <ResilientImage
                src={service.image.url}
                fallbackSrc={service.image.fallback}
                alt={service.image.alt}
                priority
                fallbackGradient="linear-gradient(145deg, #18181D 0%, #0A0A0D 60%, #050507 100%)"
                containerClassName="w-full h-full bg-[#08080A]"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* What's Included */}
      <section className="site-container py-9 sm:py-16 border-t border-[var(--border)]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-4 mb-5 sm:mb-10">
          <div>
            <p className="apple-eyebrow text-[var(--text-muted)] mb-1.5 sm:mb-2">
              What&apos;s Included
            </p>
            <h2 className="apple-section-title text-[var(--text)]">
              Key deliverables &amp; scope.
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[var(--text-muted)] max-w-sm sm:text-right">
            Ideal for: {service.idealFor}
          </p>
        </div>

        <div className="grid grid-cols-1 min-[420px]:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 items-stretch">
          {service.deliverables.map((item, idx) => (
            <motion.div
              key={item}
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.42, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
              className="apple-tile-elevated p-4 sm:p-6 flex flex-col justify-between gap-4 sm:gap-7"
            >
              <span className="font-mono text-[10.5px] sm:text-xs text-[var(--text-muted)] tabular-nums">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <h3 className="font-display text-[15px] sm:text-lg font-semibold text-[var(--text)] tracking-[-0.02em]">
                {item}
              </h3>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Capabilities & Client Benefits */}
      <section className="site-container py-9 sm:py-16 border-t border-[var(--border)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-7">
            <p className="apple-eyebrow text-[var(--text-muted)] mb-1.5 sm:mb-2">
              Capabilities
            </p>
            <h2 className="apple-section-title text-[var(--text)] mb-5 sm:mb-8">
              How we approach {service.title.toLowerCase()}.
            </h2>

            <div className="border-t border-[var(--border)]">
              {service.capabilities.map((cap, idx) => (
                <div
                  key={cap.title}
                  className="py-4 sm:py-6 border-b border-[var(--border)] flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-6"
                >
                  <span className="font-mono text-[10.5px] sm:text-xs text-[var(--text-muted)] tabular-nums shrink-0 w-7">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-[15px] sm:text-lg font-semibold text-[var(--text)] tracking-[-0.02em]">
                      {cap.title}
                    </h3>
                    <p className="mt-1 sm:mt-1.5 text-[12.5px] sm:text-[15px] text-[var(--text-muted)] leading-relaxed">
                      {cap.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4 sm:space-y-6">
            <div className="apple-tile-elevated p-4 sm:p-8 space-y-4 sm:space-y-5">
              <div>
                <p className="apple-eyebrow text-[var(--accent)] mb-1.5">Client Benefits</p>
                <h2 className="font-display text-lg sm:text-2xl font-semibold tracking-[-0.024em] text-[var(--text)]">
                  Built for clarity and ownership.
                </h2>
              </div>

              <ul className="space-y-2.5 sm:space-y-3.5">
                {service.benefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-start gap-2.5 text-[12.5px] sm:text-sm text-[var(--text)] leading-relaxed"
                  >
                    <span className="mt-0.5 w-4.5 h-4.5 sm:w-5 sm:h-5 rounded-full bg-[#0071E3]/10 dark:bg-[#2997FF]/15 text-[var(--accent)] flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                    </span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="apple-tile-elevated p-4 sm:p-7">
              <p className="apple-eyebrow text-[var(--text-muted)] mb-3">Delivery Process</p>
              <ol className="space-y-2.5">
                {PROCESS_STEPS.map((step) => (
                  <li
                    key={step.number}
                    className="flex flex-col min-[380px]:flex-row min-[380px]:items-baseline justify-between gap-0.5 min-[380px]:gap-3 text-[12.5px] sm:text-[13px] pb-2.5 border-b border-[var(--border)] last:border-b-0 last:pb-0"
                  >
                    <span className="font-medium text-[var(--text)]">
                      <span className="font-mono text-[11px] text-[var(--text-muted)] mr-2 tabular-nums">
                        {step.number}
                      </span>
                      {step.title}
                    </span>
                    <span className="text-[var(--text-muted)] min-[380px]:text-right pl-6 min-[380px]:pl-0">{step.deliverable}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Related Core Services Internal Links */}
      <section className="site-container py-9 sm:py-16 border-t border-[var(--border)]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5 sm:mb-8">
          <div>
            <p className="apple-eyebrow text-[var(--text-muted)] mb-1.5">More Core Services</p>
            <h2 className="font-display text-xl sm:text-3xl font-semibold tracking-[-0.026em] text-[var(--text)]">
              Explore our other crafts.
            </h2>
          </div>
          <a
            href="/services"
            onClick={(e) => {
              e.preventDefault();
              onBackServices();
            }}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[var(--accent)] hover:underline underline-offset-4"
          >
            <span>View all services</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-4 items-stretch">
          {otherServices.map((other) => (
            <a
              key={other.id}
              href={other.path}
              onClick={(e) => {
                e.preventDefault();
                onOpenService(other.slug);
              }}
              className="group apple-tile-elevated p-4 sm:p-6 flex flex-col justify-between gap-4 sm:gap-6 hover:-translate-y-0.5 transition-transform duration-300"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10.5px] sm:text-xs text-[var(--text-muted)] tabular-nums">
                  {other.number} · {other.eyebrow}
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[var(--text-muted)] group-hover:text-[var(--accent)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
              <div>
                <h3 className="font-display text-[15px] sm:text-lg font-semibold text-[var(--text)] group-hover:text-[var(--accent)] transition-colors">
                  {other.title}
                </h3>
                <p className="mt-1 text-[11.5px] sm:text-xs text-[var(--text-muted)] leading-relaxed line-clamp-2">
                  {other.subline}
                </p>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Closing Quote CTA */}
      <section className="site-container mt-6 sm:mt-8">
        <div className="apple-pro-tile p-5 sm:p-12 lg:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-5 sm:gap-8 text-white">
          <div className="max-w-xl">
            <p className="apple-eyebrow text-[#2997FF] mb-1.5 sm:mb-2">Enquire Now</p>
            <h2 className="apple-section-title apple-titanium-text">
              Start your {service.title.toLowerCase()} project.
            </h2>
            <p className="mt-2.5 sm:mt-3 text-[13.5px] sm:text-base text-[#A1A1A6] leading-relaxed">
              {BRAND.responseNote} Share your brief and receive a tailored scope built around your goals.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-3 w-full lg:w-auto shrink-0">
            <a
              href="/services"
              onClick={(e) => {
                e.preventDefault();
                onBackServices();
              }}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 text-white hover:bg-white/10 text-[14px] sm:text-sm font-medium px-5 sm:px-6 min-h-[44px] sm:min-h-[46px] transition-colors w-full sm:w-auto"
            >
              <span>All Services</span>
            </a>
            <button
              type="button"
              onClick={() => onRequestQuote(service.title)}
              className="apple-btn-primary cursor-pointer w-full sm:w-auto"
            >
              <span>Get Custom Quote</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
