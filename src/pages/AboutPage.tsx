import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowUpRight,
  Linkedin,
  Mail,
  MessageCircle,
} from 'lucide-react';
import {
  BRAND,
  DIFFERENTIATORS,
  FOUNDER,
  SERVICES,
  TARGET_AUDIENCE,
  TEAM_MEMBERS,
  type ServiceSlug,
} from '../data/content';
import { ResilientImage } from '../components/ResilientImage';
import { InteractiveTiltCard } from '../components/InteractiveTiltCard';

interface AboutPageProps {
  reducedMotion: boolean;
  isMobile: boolean;
  onBackHome: () => void;
  onOpenWorks: () => void;
  onOpenService: (slug: ServiceSlug) => void;
  onStartProject: (serviceLabel: string) => void;
}

const STUDIO_FACTS = [
  { value: BRAND.founded, label: 'Founded', detail: 'Kanchipuram, Tamil Nadu' },
  { value: '10+', label: 'Happy Customers', detail: 'Retail, SaaS & creative brands' },
  { value: String(SERVICES.length), label: 'Core Crafts', detail: 'UI/UX · Web · Video · Software' },
  { value: '100%', label: 'IP Handover', detail: 'Full ownership per scope' },
] as const;

const STUDIO_PILLARS = DIFFERENTIATORS.slice(0, 4);

/**
 * Dedicated About page telling the story of Editable Creative Studio
 * and spotlighting founder Bharani Dharan T with his gallery portrait.
 */
export function AboutPage({
  reducedMotion,
  isMobile,
  onBackHome,
  onOpenWorks,
  onOpenService,
  onStartProject,
}: AboutPageProps) {
  const whatsappUrl = `https://wa.me/${BRAND.phoneRaw}?text=${encodeURIComponent(
    'Hello Bharani, I visited the About page of Editable Creative Studio and would like to connect about a project.'
  )}`;

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] pt-[74px] sm:pt-28 pb-14 sm:pb-20">
      {/* Editorial Hero Header */}
      <section className="site-container pb-7 sm:pb-14">
        <motion.button
          type="button"
          initial={reducedMotion ? false : { opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 sm:gap-2 text-[13px] sm:text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text)] transition-colors mb-4 sm:mb-7 cursor-pointer group min-h-[40px]"
        >
          <ArrowLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
          <span>Back to Home</span>
        </motion.button>

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <p className="apple-eyebrow text-[var(--accent)] mb-2 sm:mb-2.5">
            About {BRAND.name}
          </p>
          <h1
            className="apple-hero-title text-[var(--text)]"
            style={{ fontSize: 'clamp(1.8rem, 6.2vw, 4.2rem)' }}
          >
            Bringing purpose to every pixel.
          </h1>
          <p className="mt-3 sm:mt-4 text-[14.5px] sm:text-lg text-[var(--text-muted)] leading-relaxed max-w-2xl">
            An independent creative technology studio based in {BRAND.locationShort}, built
            around direct collaboration, calm minimalism, and craft that lasts beyond trends.
          </p>
        </motion.div>
      </section>

      {/* Founder Spotlight Split — Gallery Portrait & Story */}
      <section className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 sm:gap-7 items-stretch">
          {/* Founder Portrait */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <InteractiveTiltCard
              disabled={reducedMotion || isMobile}
              maxTilt={2.2}
              glareOpacity={0.09}
              className="h-full rounded-[18px] sm:rounded-[28px]"
            >
              <figure className="h-full apple-tile-elevated p-2 sm:p-3.5 flex flex-col gap-2 sm:gap-3">
                <div className="relative w-full aspect-[4/4.3] sm:aspect-[3/4] lg:aspect-auto lg:flex-1 lg:min-h-[500px] rounded-[13px] sm:rounded-[20px] overflow-hidden bg-[var(--bg-subtle)] border border-[var(--border)]">
                  <ResilientImage
                    src={FOUNDER.photo}
                    alt={FOUNDER.photoAlt}
                    fallbackGradient="linear-gradient(155deg, #27272A 0%, #111114 60%, #09090B 100%)"
                    containerClassName="w-full h-full"
                    className="w-full h-full object-cover object-[50%_28%]"
                    fallbackOverlay={
                      <div className="text-center px-6">
                        <div className="w-14 h-14 sm:w-16 sm:h-16 mx-auto rounded-full bg-white/10 border border-white/20 flex items-center justify-center font-display text-lg sm:text-xl font-semibold text-white">
                          {FOUNDER.initials}
                        </div>
                        <p className="font-display text-base sm:text-lg font-semibold text-white mt-3">
                          {FOUNDER.name}
                        </p>
                      </div>
                    }
                  />
                </div>
                <figcaption className="px-1.5 pb-1 sm:px-2 sm:pb-1 flex flex-wrap items-center justify-between gap-2 text-[11.5px] sm:text-xs text-[var(--text-muted)]">
                  <span className="font-medium text-[var(--text)]">{FOUNDER.name}</span>
                  <span>Gallery portrait · {BRAND.founded}</span>
                </figcaption>
              </figure>
            </InteractiveTiltCard>
          </motion.div>

          {/* Founder Editorial Story */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 apple-tile-elevated p-5 sm:p-10 lg:p-12 flex flex-col justify-between gap-6 sm:gap-8"
          >
            <div className="space-y-4 sm:space-y-6">
              <div>
                <p className="text-xs font-semibold text-[var(--accent)] mb-1.5 sm:mb-2">
                  Meet the Founder
                </p>
                <h2 className="font-display text-[26px] sm:text-4xl lg:text-[2.65rem] font-semibold tracking-[-0.032em] text-[var(--text)] leading-[1.08]">
                  {FOUNDER.name}
                </h2>
                <p className="mt-1.5 sm:mt-2 text-[13px] sm:text-sm text-[var(--text-muted)]">
                  {FOUNDER.role} · {FOUNDER.discipline}
                </p>
              </div>

              <div className="space-y-3.5 sm:space-y-4 text-[14.5px] sm:text-base text-[var(--text)] leading-[1.65] sm:leading-[1.7] max-w-[62ch]">
                {FOUNDER.bio.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <blockquote className="pt-5 sm:pt-6 border-t border-[var(--border)]">
                <p className="font-display text-[19px] sm:text-2xl font-semibold tracking-[-0.024em] text-[var(--text)] leading-[1.3]">
                  &ldquo;{FOUNDER.quote}&rdquo;
                </p>
                <footer className="mt-2.5 sm:mt-3 text-xs text-[var(--text-muted)]">
                  {FOUNDER.name} · {FOUNDER.location}
                </footer>
              </blockquote>
            </div>

            <div className="pt-4 sm:pt-6 border-t border-[var(--border)] flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2 sm:gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="apple-btn-primary w-full sm:w-auto"
              >
                <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                <span>Message on WhatsApp</span>
              </a>
              <a
                href={`mailto:${BRAND.email}`}
                className="apple-btn-secondary w-full sm:w-auto"
              >
                <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                <span>Email Studio</span>
              </a>
              <a
                href={BRAND.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Editable Creative Studio on LinkedIn"
                className="inline-flex items-center justify-center sm:justify-start gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text)] transition-colors min-h-[38px] sm:min-h-[44px]"
              >
                <Linkedin className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Studio Facts Row */}
        <div className="mt-3.5 sm:mt-6 grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-5 items-stretch">
          {STUDIO_FACTS.map((fact, idx) => (
            <motion.div
              key={fact.label}
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={reducedMotion ? undefined : { y: -3 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.42, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
              className="apple-tile-elevated p-4 sm:p-7 flex flex-col justify-between gap-3 sm:gap-4"
            >
              <span className="font-display text-2xl sm:text-4xl font-semibold tracking-[-0.04em] apple-dark-ink-gradient tabular-nums">
                {fact.value}
              </span>
              <div>
                <p className="font-display text-[14px] sm:text-base font-semibold text-[var(--text)]">
                  {fact.label}
                </p>
                <p className="text-[11.5px] sm:text-xs text-[var(--text-muted)] mt-0.5 leading-snug">{fact.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* About the Studio & Principles */}
      <section className="site-container mt-10 sm:mt-24 pt-9 sm:pt-20 border-t border-[var(--border)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-14 items-start">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-3.5 sm:space-y-5"
          >
            <p className="apple-eyebrow text-[var(--text-muted)]">The Studio</p>
            <h2 className="apple-section-title text-[var(--text)]">
              Design and engineering under one roof.
            </h2>
            <p className="text-[13.5px] sm:text-base text-[var(--text-muted)] leading-[1.6] sm:leading-[1.7]">
              {BRAND.name} partners with founders, retail businesses, educators, and software
              teams to turn clear ideas into polished digital work—without layers of account
              management or unnecessary complexity.
            </p>
            <p className="text-[13.5px] sm:text-base text-[var(--text-muted)] leading-[1.6] sm:leading-[1.7]">
              From interface systems and responsive websites to commercial video edits and
              custom web applications, every release is tailored to the client&apos;s exact goals
              and delivered with complete IP ownership.
            </p>

            <div className="pt-2 sm:pt-3 text-[11px] sm:text-xs text-[var(--text-muted)]">
              <span className="font-semibold text-[var(--text)]">Built for: </span>
              {TARGET_AUDIENCE.join(' · ')}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11.5px] sm:text-xs">
              {SERVICES.map((srv) => (
                <a
                  key={srv.id}
                  href={srv.path}
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenService(srv.slug);
                  }}
                  className="font-medium text-[var(--accent)] hover:underline underline-offset-4"
                >
                  {srv.title}
                </a>
              ))}
            </div>
          </motion.div>

          <div className="lg:col-span-7 border-t border-[var(--border)]">
            {STUDIO_PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.number}
                initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.42, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="py-4 sm:py-7 border-b border-[var(--border)] flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-8"
              >
                <span className="font-mono text-[10.5px] sm:text-xs text-[var(--text-muted)] tabular-nums shrink-0 w-8">
                  {pillar.number}
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-[15.5px] sm:text-xl font-semibold text-[var(--text)] tracking-[-0.02em]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1 sm:mt-1.5 text-[12.5px] sm:text-[15px] text-[var(--text-muted)] leading-relaxed">
                    {pillar.subline}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Studio Team Roster */}
      <section className="site-container mt-10 sm:mt-24 pt-9 sm:pt-20 border-t border-[var(--border)]">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-2.5 sm:gap-4 mb-6 sm:mb-9"
        >
          <div>
            <p className="apple-eyebrow text-[var(--text-muted)] mb-1.5 sm:mb-2">Studio Team</p>
            <h2 className="apple-section-title text-[var(--text)]">
              The people behind the craft.
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[var(--text-muted)]">
            Small, focused, and hands-on.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 min-[440px]:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 items-stretch">
          {TEAM_MEMBERS.map((member, idx) => (
            <motion.article
              key={member.name}
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={reducedMotion ? undefined : { y: -4 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.42, delay: idx * 0.045, ease: [0.16, 1, 0.3, 1] }}
              className="apple-tile-elevated p-3.5 sm:p-6 flex flex-row min-[440px]:flex-col sm:flex-row items-center min-[440px]:items-start sm:items-center gap-3 sm:gap-4 h-full"
            >
              <div
                aria-hidden="true"
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#1D1D1F] dark:bg-[#F5F5F7] text-[#F5F5F7] dark:text-[#1D1D1F] flex items-center justify-center font-display font-semibold text-xs sm:text-sm tracking-[-0.02em] shrink-0"
              >
                {member.initials}
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="font-display text-[14.5px] sm:text-base font-semibold text-[var(--text)] leading-snug">
                  {member.name}
                </h3>
                <p className="text-[12px] sm:text-xs text-[var(--text-muted)] mt-0.5 leading-snug">
                  {member.label}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Quiet Closing CTA Tile */}
      <section className="site-container mt-12 sm:mt-24">
        <div className="apple-pro-tile p-5 sm:p-12 lg:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-5 sm:gap-8 text-white">
          <div className="max-w-xl">
            <p className="apple-eyebrow text-[#2997FF] mb-1.5 sm:mb-2">Start a Conversation</p>
            <h2 className="apple-section-title apple-titanium-text">
              Work directly with our studio.
            </h2>
            <p className="mt-2.5 sm:mt-3 text-[13.5px] sm:text-base text-[#A1A1A6] leading-relaxed">
              Explore our shipped releases or send your project brief for a custom quote within 1 business day.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-3 w-full lg:w-auto shrink-0">
            <button
              type="button"
              onClick={onOpenWorks}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 text-white hover:bg-white/10 text-[14px] sm:text-sm font-medium px-5 sm:px-6 min-h-[44px] sm:min-h-[46px] transition-colors cursor-pointer w-full sm:w-auto"
            >
              <span>Explore Works</span>
            </button>
            <button
              type="button"
              onClick={() => onStartProject('Website Development')}
              className="apple-btn-primary cursor-pointer w-full sm:w-auto"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
