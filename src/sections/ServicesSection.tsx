import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES, type ServiceSlug } from '../data/content';
import { ResilientImage } from '../components/ResilientImage';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
  onOpenServicesPage?: () => void;
  onOpenServiceDetail?: (slug: ServiceSlug) => void;
}

const BENTO_SPAN: Record<string, string> = {
  'ui-ux': 'lg:col-span-7',
  'website-dev': 'lg:col-span-5',
  'video-editing': 'lg:col-span-5',
  'custom-software': 'lg:col-span-7',
};

const OBJECT_POSITION: Record<string, string> = {
  'ui-ux': 'object-center',
  'website-dev': 'object-center',
  'video-editing': 'object-[42%_center]',
  'custom-software': 'object-center',
};

/**
 * Minimal full-bleed asymmetric bento showcase for the 4 core studio services & packages.
 * Unboxed typographic metadata over obsidian industrial studio photography.
 */
export function ServicesSection({
  onSelectService,
  onOpenServicesPage,
  onOpenServiceDetail,
}: ServicesSectionProps) {
  return (
    <section id="services" className="relative bg-[var(--bg)] py-14 sm:py-24 lg:py-28">
      <div className="site-container">
        {/* Clean Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-2.5 sm:gap-4 mb-7 sm:mb-12"
        >
          <div>
            <p className="apple-eyebrow text-[var(--text-muted)] mb-1.5 sm:mb-2">Core Services</p>
            <h2 className="apple-section-title text-[var(--text)]">
              Four focused crafts.
            </h2>
          </div>
          <div className="flex flex-col items-start md:items-end gap-1.5 sm:gap-2">
            <p className="text-[13.5px] sm:text-[15px] text-[var(--text-muted)] md:text-right max-w-xs">
              Tailored scope built around your goals. No fixed tiers.
            </p>
            {onOpenServicesPage && (
              <button
                type="button"
                onClick={onOpenServicesPage}
                className="inline-flex items-center gap-1 text-[13px] sm:text-sm font-medium text-[var(--accent)] hover:underline underline-offset-4 whitespace-nowrap py-1 cursor-pointer"
              >
                <span>Open Services showcase</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </motion.div>

        {/* Asymmetric 12-Column Minimal Photographic Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-3 sm:gap-5 items-stretch">
          {SERVICES.map((service, idx) => {
            const isWide = service.id === 'ui-ux' || service.id === 'custom-software';
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileTap={{ scale: 0.99 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                onClick={() => {
                  if (onOpenServiceDetail) {
                    onOpenServiceDetail(service.slug);
                  } else {
                    onSelectService(service.title);
                  }
                }}
                role="link"
                tabIndex={0}
                aria-label={`${service.title} — Explore service details`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    if (onOpenServiceDetail) {
                      onOpenServiceDetail(service.slug);
                    } else {
                      onSelectService(service.title);
                    }
                  }
                }}
                className={`${BENTO_SPAN[service.id] ?? 'lg:col-span-6'} group relative isolate overflow-hidden rounded-[20px] sm:rounded-[30px] border border-white/15 dark:border-white/15 bg-[#08080A]/90 min-h-[228px] sm:min-h-[390px] lg:min-h-[430px] p-5 sm:p-8 flex flex-col justify-between text-left cursor-pointer shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_12px_32px_rgba(0,0,0,0.16)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_18px_48px_rgba(0,0,0,0.55)] transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-white/30 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_24px_60px_rgba(0,0,0,0.28)] dark:hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.24),0_28px_72px_rgba(0,0,0,0.72)] focus-visible:outline-2 focus-visible:outline-[#0071E3] focus-visible:outline-offset-3`}
              >
                {/* Full-Bleed Frosted & Blurred Studio Photograph (overscaled to prevent blur edge bleed) */}
                <div className="pointer-events-none absolute inset-0 -z-20 overflow-hidden bg-[#08080A]">
                  <div className="w-full h-full scale-[1.14] blur-[14px] sm:blur-[18px] saturate-[1.2] transition-[transform,filter] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.18] group-hover:blur-[10px]">
                    <ResilientImage
                      src={service.image.url}
                      fallbackSrc={service.image.fallback}
                      alt={service.image.alt}
                      fallbackGradient="linear-gradient(145deg, #18181D 0%, #0A0A0D 60%, #050507 100%)"
                      containerClassName="w-full h-full bg-[#08080A]"
                      className={`w-full h-full object-cover ${OBJECT_POSITION[service.id] ?? 'object-center'}`}
                    />
                  </div>
                </div>

                {/* Frosted Smoked-Glass Scrim & Soft Specular Highlights */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -z-10 backdrop-blur-md bg-gradient-to-b from-black/40 via-black/28 to-black/76"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(95%_65%_at_18%_0%,rgba(255,255,255,0.16)_0%,transparent_55%)]"
                />
                {/* Crisp Top Specular Hairline */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/45 to-transparent"
                />

                {/* Top Minimal Metadata Row */}
                <div className="relative z-10 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5 sm:gap-2 text-xs text-white/80 tracking-[0.01em] min-w-0">
                    <span className="font-mono text-white/60 tabular-nums shrink-0">
                      {service.number}
                    </span>
                    <span aria-hidden="true" className="text-white/35">
                      ·
                    </span>
                    <span className="font-medium truncate">{service.eyebrow}</span>
                  </div>

                  <span
                    aria-hidden="true"
                    className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-white/20 bg-black/30 backdrop-blur-md text-white/95 flex items-center justify-center shrink-0 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:bg-white group-hover:border-white group-hover:text-[#0A0A0C]"
                  >
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>

                {/* Bottom Anchored Typography & Unboxed Package Scope */}
                <div className="relative z-10 mt-auto pt-10 sm:pt-20">
                  <h3
                    className={`font-display font-semibold tracking-[-0.028em] leading-[1.08] text-white ${
                      isWide
                        ? 'text-[22px] sm:text-[34px] lg:text-[40px]'
                        : 'text-[21px] sm:text-[30px] lg:text-[32px]'
                    }`}
                  >
                    {service.title}
                  </h3>

                  <p className="mt-1.5 sm:mt-2.5 text-[13px] sm:text-[15px] text-white/80 leading-snug max-w-md line-clamp-2 sm:line-clamp-none">
                    {service.subline}
                  </p>

                  <div className="mt-3.5 sm:mt-5 pt-3 sm:pt-4 border-t border-white/15 flex items-center justify-between gap-2.5">
                    <p className="text-[11.5px] sm:text-xs text-white/70 leading-snug truncate">
                      {service.deliverables.join(' · ')}
                    </p>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectService(service.title);
                      }}
                      className="text-xs sm:text-[13px] font-medium text-white hover:text-white whitespace-nowrap shrink-0 inline-flex items-center gap-1 min-h-[34px] transition-colors cursor-pointer"
                    >
                      <span>Get quote</span>
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-80 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Quiet Single-Line Package Assurance Strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mt-7 sm:mt-10 pt-5 border-t border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3 text-[12.5px] sm:text-[13px] text-[var(--text-muted)]"
        >
          <p>
            Every package includes full IP handover and a custom quote within 1 business day.
          </p>
          <button
            type="button"
            onClick={() => onSelectService('Multiple Services / General Enquiry')}
            className="self-start sm:self-auto inline-flex items-center gap-1.5 font-medium text-[var(--text)] hover:text-[var(--accent)] transition-colors sm:whitespace-nowrap shrink-0 py-1.5 cursor-pointer"
          >
            <span>Combine services for a custom package</span>
            <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
