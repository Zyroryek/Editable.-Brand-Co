import { useEffect, useState, type CSSProperties } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Pause,
  Play,
  X,
} from 'lucide-react';
import {
  BRAND,
  PROCESS_STEPS,
  SERVICES,
  type ServicePackage,
} from '../data/content';
import { ResilientImage } from '../components/ResilientImage';
import { InteractiveTiltCard } from '../components/InteractiveTiltCard';

interface ServicesPageProps {
  reducedMotion: boolean;
  isMobile: boolean;
  onBackHome: () => void;
  onOpenWorks: () => void;
  onSelectService: (serviceTitle: string) => void;
}

type ServicesFilter = 'all' | 'design-web' | 'video-software';

const SERVICE_FILTERS: { id: ServicesFilter; label: string }[] = [
  { id: 'all', label: 'All Services' },
  { id: 'design-web', label: 'Design & Web' },
  { id: 'video-software', label: 'Video & Software' },
];

interface DeliverableChipItem {
  key: string;
  label: string;
  parent: ServicePackage;
  index: string;
}

function buildDeliverableItems(services: ServicePackage[]): DeliverableChipItem[] {
  let count = 0;
  return services.flatMap((service) =>
    service.deliverables.map((label) => {
      count += 1;
      return {
        key: `${service.id}-${label}`,
        label,
        parent: service,
        index: String(count).padStart(2, '0'),
      };
    })
  );
}

function ServiceDetailModal({
  service,
  onClose,
  onRequestQuote,
}: {
  service: ServicePackage;
  onClose: () => void;
  onRequestQuote: (serviceTitle: string) => void;
}) {
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-detail-title"
      className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6 bg-black/72 backdrop-blur-lg overflow-y-auto"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 12 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-[28px] bg-[var(--bg)] text-[var(--text)] border border-[var(--border-strong)] shadow-[0_32px_90px_rgba(0,0,0,0.55)]"
      >
        <div className="relative aspect-[16/9] w-full bg-[#08080A] overflow-hidden">
          <ResilientImage
            src={service.image.url}
            fallbackSrc={service.image.fallback}
            alt={service.image.alt}
            fallbackGradient="linear-gradient(145deg, #18181D 0%, #0A0A0D 60%, #050507 100%)"
            containerClassName="w-full h-full"
            className="w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/35"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close service details"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/45 hover:bg-black/70 backdrop-blur-md border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
          <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8 text-white">
            <p className="text-xs text-white/75 mb-1.5">
              <span className="font-mono tabular-nums mr-1.5">{service.number}</span>
              {service.eyebrow}
            </p>
            <h3
              id="service-detail-title"
              className="font-display text-2xl sm:text-4xl font-semibold tracking-[-0.03em] leading-[1.08]"
            >
              {service.title}
            </h3>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <p className="text-base sm:text-lg text-[var(--text)] leading-relaxed">
            {service.subline}
          </p>

          <div className="pt-5 border-t border-[var(--border)]">
            <p className="text-xs font-semibold text-[var(--text-muted)] mb-3.5">
              Key Deliverables
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {service.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-sm text-[var(--text)]"
                >
                  <span className="w-5 h-5 rounded-full bg-[#0071E3]/10 dark:bg-[#2997FF]/15 text-[var(--accent)] flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-5 border-t border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs text-[var(--text-muted)]">
              {BRAND.responseNote} Full IP handover per agreed scope.
            </p>
            <button
              type="button"
              onClick={() => {
                onClose();
                onRequestQuote(service.title);
              }}
              className="apple-btn-primary shrink-0 cursor-pointer"
            >
              <span>Get Custom Quote</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function ServiceScrollTile({
  service,
  reducedMotion,
  isMobile,
  onInspect,
}: {
  service: ServicePackage;
  reducedMotion: boolean;
  isMobile: boolean;
  onInspect: () => void;
}) {
  return (
    <div className="w-[300px] sm:w-[390px] lg:w-[440px] shrink-0">
      <InteractiveTiltCard
        disabled={reducedMotion || isMobile}
        maxTilt={2.8}
        glareOpacity={0.14}
        className="h-full rounded-[28px]"
      >
        <article
          onClick={onInspect}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onInspect();
            }
          }}
          className="group relative isolate h-[340px] sm:h-[380px] rounded-[28px] overflow-hidden border border-black/10 dark:border-white/12 bg-[#08080A] p-6 sm:p-7 flex flex-col justify-between text-left cursor-pointer shadow-[0_14px_38px_rgba(0,0,0,0.16)] dark:shadow-[0_18px_48px_rgba(0,0,0,0.55)]"
        >
          <div className="pointer-events-none absolute inset-0 -z-20 overflow-hidden bg-[#08080A]">
            <ResilientImage
              src={service.image.url}
              fallbackSrc={service.image.fallback}
              alt={service.image.alt}
              fallbackGradient="linear-gradient(145deg, #18181D 0%, #0A0A0D 60%, #050507 100%)"
              containerClassName="w-full h-full bg-[#08080A]"
              className="w-full h-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
            />
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-black/55 via-black/15 to-black/92"
          />

          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-white/80 min-w-0">
              <span className="font-mono text-white/60 tabular-nums shrink-0">
                {service.number}
              </span>
              <span aria-hidden="true" className="text-white/30">
                ·
              </span>
              <span className="font-medium truncate">{service.eyebrow}</span>
            </div>

            <span
              aria-hidden="true"
              className="w-9 h-9 rounded-full border border-white/20 bg-black/25 backdrop-blur-md text-white flex items-center justify-center shrink-0 transition-all duration-300 group-hover:bg-white group-hover:border-white group-hover:text-[#0A0A0C]"
            >
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </div>

          <div className="space-y-2.5">
            <h3 className="font-display text-2xl sm:text-[28px] font-semibold tracking-[-0.028em] text-white leading-[1.1]">
              {service.title}
            </h3>
            <p className="text-xs sm:text-sm text-white/75 leading-relaxed line-clamp-2">
              {service.subline}
            </p>
            <div className="pt-3 border-t border-white/15 flex items-center justify-between gap-3 text-[11px] sm:text-xs text-white/65">
              <span className="truncate">{service.deliverables.join(' · ')}</span>
              <span className="text-white/95 font-medium whitespace-nowrap shrink-0">
                Explore
              </span>
            </div>
          </div>
        </article>
      </InteractiveTiltCard>
    </div>
  );
}

/**
 * Dedicated standalone Services page mirroring the Works page's opposing
 * automated tile-scroll rails, interactive filter & pause controls,
 * service detail modal, and scan-friendly scope directory.
 */
export function ServicesPage({
  reducedMotion,
  isMobile,
  onBackHome,
  onOpenWorks,
  onSelectService,
}: ServicesPageProps) {
  const [filter, setFilter] = useState<ServicesFilter>('all');
  const [isPaused, setIsPaused] = useState(reducedMotion);
  const [activeService, setActiveService] = useState<ServicePackage | null>(null);

  useEffect(() => {
    setIsPaused(reducedMotion);
  }, [reducedMotion]);

  const filteredServices = SERVICES.filter((service) => {
    if (filter === 'all') return true;
    if (filter === 'design-web') {
      return service.id === 'ui-ux' || service.id === 'website-dev';
    }
    return service.id === 'video-editing' || service.id === 'custom-software';
  });

  // Duplicate adequately so wide viewports always maintain seamless infinite looping
  const primaryLoop =
    filteredServices.length <= 2
      ? [...filteredServices, ...filteredServices, ...filteredServices, ...filteredServices]
      : [...filteredServices, ...filteredServices];

  const deliverableItems = buildDeliverableItems(filteredServices);
  const deliverableLoop = [...deliverableItems, ...deliverableItems];

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] pt-24 sm:pt-28 pb-20">
      {/* Editorial Header */}
      <section className="site-container pb-10 sm:pb-14">
        <motion.button
          type="button"
          initial={reducedMotion ? false : { opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          onClick={onBackHome}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text)] transition-colors mb-7 cursor-pointer group"
        >
          <ArrowLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
          <span>Back to Home</span>
        </motion.button>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-7">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <p className="apple-eyebrow text-[var(--accent)] mb-2.5">
              Editable Creative Studio · Services
            </p>
            <h1
              className="apple-hero-title text-[var(--text)]"
              style={{ fontSize: 'clamp(2.35rem, 5vw, 4.1rem)' }}
            >
              Four crafts, tailored to you.
            </h1>
            <p className="mt-4 text-sm sm:text-base text-[var(--text-muted)] leading-relaxed max-w-xl">
              Custom UI/UX, responsive websites, commercial video editing, and bespoke software
              presented in continuous automated motion. Hover any rail to pause, or click a tile
              to inspect deliverables.
            </p>
          </motion.div>

          {/* Filter Tabs + Auto-Scroll Control */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-3 shrink-0"
          >
            <div
              role="tablist"
              aria-label="Filter studio services"
              className="inline-flex items-center p-1 rounded-full bg-black/[0.06] dark:bg-white/[0.08] border border-[var(--border)]"
            >
              {SERVICE_FILTERS.map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(tab.id)}
                    className={`relative px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-[13px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                      active
                        ? 'text-[var(--text)]'
                        : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="services-page-filter-pill"
                        transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                        className="absolute inset-0 rounded-full bg-[var(--bg)] shadow-sm border border-[var(--border)]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={isPaused ? 'Resume automated tile scroll' : 'Pause automated tile scroll'}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[var(--border-strong)] text-xs sm:text-[13px] font-medium text-[var(--text)] hover:bg-[var(--surface)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              <span>{isPaused ? 'Play Scroll' : 'Pause Scroll'}</span>
            </button>
          </motion.div>
        </div>
      </section>

      {/* Automated Opposing Tile Scroll Rails */}
      <section aria-label="Automated scrolling services gallery" className="space-y-9 sm:space-y-12 py-4 overflow-hidden">
        {/* Rail 1: Core Services gliding Left */}
        <div className="space-y-4">
          <div className="site-container flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 text-xs sm:text-[13px]">
              <span className="font-semibold text-[var(--text)]">Core Service Packages</span>
              <span className="text-[var(--text-muted)]">·</span>
              <span className="text-[var(--text-muted)] tabular-nums">
                {filteredServices.length} focused disciplines
              </span>
            </div>
            <span className="hidden sm:inline text-xs text-[var(--text-muted)]">
              Auto-scrolling · Hover to pause
            </span>
          </div>

          <div
            className="auto-scroll-viewport auto-scroll-mask w-full overflow-hidden py-3"
            data-paused={isPaused ? 'true' : 'false'}
            style={{ '--scroll-duration': '38s' } as CSSProperties}
          >
            <div className="auto-scroll-track-left gap-5 sm:gap-6 px-3">
              {primaryLoop.map((service, idx) => (
                <ServiceScrollTile
                  key={`srv-l-${service.id}-${idx}`}
                  service={service}
                  reducedMotion={reducedMotion}
                  isMobile={isMobile}
                  onInspect={() => setActiveService(service)}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Rail 2: Deliverables & Capabilities gliding Right */}
        <div className="space-y-4">
          <div className="site-container flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 text-xs sm:text-[13px]">
              <span className="font-semibold text-[var(--text)]">Deliverables &amp; Scope</span>
              <span className="text-[var(--text-muted)]">·</span>
              <span className="text-[var(--text-muted)] tabular-nums">
                {deliverableItems.length} modular outputs
              </span>
            </div>
            <span className="hidden sm:inline text-xs text-[var(--text-muted)]">
              Opposite glide · Click any output to enquire
            </span>
          </div>

          <div
            className="auto-scroll-viewport auto-scroll-mask w-full overflow-hidden py-2"
            data-paused={isPaused ? 'true' : 'false'}
            style={{ '--scroll-duration': '44s' } as CSSProperties}
          >
            <div className="auto-scroll-track-right gap-4 sm:gap-5 px-3">
              {deliverableLoop.map((item, idx) => (
                <button
                  key={`del-${item.key}-${idx}`}
                  type="button"
                  onClick={() => setActiveService(item.parent)}
                  className="group text-left w-[240px] sm:w-[270px] shrink-0 apple-tile-elevated p-5 flex flex-col justify-between gap-7 cursor-pointer hover:-translate-y-1 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums">
                      {item.index}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--accent)] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-semibold text-[var(--text)] tracking-[-0.02em]">
                      {item.label}
                    </h3>
                    <p className="text-xs text-[var(--text-muted)] mt-1 truncate">
                      {item.parent.title}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Clean Scan-Friendly Services Index */}
      <section className="site-container mt-16 sm:mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="apple-eyebrow text-[var(--text-muted)] mb-4">
              Service Scope Index
            </p>
            <div className="border-t border-[var(--border)]">
              {filteredServices.map((service) => (
                <div
                  key={service.id}
                  className="group py-5 border-b border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[var(--bg-subtle)] px-2 -mx-2 rounded-xl transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setActiveService(service)}
                    className="text-left min-w-0 flex items-baseline gap-4 flex-1 cursor-pointer"
                  >
                    <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums shrink-0">
                      {service.number}
                    </span>
                    <div className="min-w-0">
                      <p className="font-display text-lg font-semibold text-[var(--text)] group-hover:text-[var(--accent)] transition-colors">
                        {service.title}
                      </p>
                      <p className="text-xs sm:text-sm text-[var(--text-muted)] mt-1">
                        {service.deliverables.join(' · ')}
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="self-start sm:self-center inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)] hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Get quote</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <p className="apple-eyebrow text-[var(--text-muted)] mb-4">
              How We Deliver
            </p>
            <div className="border-t border-[var(--border)]">
              {PROCESS_STEPS.map((step) => (
                <div
                  key={step.number}
                  className="py-4 border-b border-[var(--border)] flex items-baseline justify-between gap-4"
                >
                  <div className="flex items-baseline gap-3.5">
                    <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums">
                      {step.number}
                    </span>
                    <span className="font-display text-base font-semibold text-[var(--text)]">
                      {step.title}
                    </span>
                  </div>
                  <span className="text-xs text-[var(--text-muted)] text-right">
                    {step.deliverable}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Closing CTA Tile */}
      <section className="site-container mt-16 sm:mt-24">
        <div className="apple-pro-tile p-8 sm:p-12 lg:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8 text-white">
          <div className="max-w-xl">
            <p className="apple-eyebrow text-[#2997FF] mb-2">Custom Packages</p>
            <h2 className="apple-section-title apple-titanium-text">
              Combine crafts around your goals.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#A1A1A6]">
              No rigid tiers. Tell us what you need and receive a tailored scope and quote within 1 business day.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenWorks}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 text-white hover:bg-white/10 text-sm font-medium px-6 min-h-[46px] transition-colors cursor-pointer"
            >
              <span>Explore Works</span>
            </button>
            <button
              type="button"
              onClick={() => onSelectService('Multiple Services / General Enquiry')}
              className="apple-btn-primary cursor-pointer"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Interactive Service Scope Modal */}
      <AnimatePresence>
        {activeService && (
          <ServiceDetailModal
            service={activeService}
            onClose={() => setActiveService(null)}
            onRequestQuote={onSelectService}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
