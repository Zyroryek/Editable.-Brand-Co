import { BRAND, NAV_LINKS, PORTFOLIO, SERVICES, type ServiceSlug } from '../data/content';
import { smoothScrollTo } from '../lib/scrollStore';
import { BrandIcon, BrandLogo } from '../components/BrandLogo';

interface FooterSectionProps {
  onOpenCredits: () => void;
  onNavigatePage: (page: 'home' | 'works' | 'about' | 'services', sectionHref?: string) => void;
  onOpenServiceDetail: (slug: ServiceSlug) => void;
}

/**
 * Quiet minimal multi-column directory footer with official Editable logo & icon.
 */
export function FooterSection({
  onOpenCredits,
  onNavigatePage,
  onOpenServiceDetail,
}: FooterSectionProps) {
  return (
    <footer className="relative bg-[var(--bg-subtle)] border-t border-[var(--border)] text-[var(--text-muted)]">
      <div className="site-container pt-9 pb-8 sm:pt-10 sm:pb-10">
        {/* Clean Brand Header */}
        <div className="pb-5 sm:pb-6 border-b border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-3">
          <BrandLogo className="h-[18px] sm:h-[20px] w-auto" />
          <p className="text-xs text-[var(--text-muted)]">{BRAND.tagline}</p>
        </div>

        {/* 4-Column Directory */}
        <div className="py-7 sm:py-8 grid grid-cols-2 sm:grid-cols-4 gap-x-5 gap-y-7 sm:gap-8 text-xs">
          <div className="min-w-0">
            <h3 className="font-semibold text-[var(--text)] mb-2.5 sm:mb-3">Studio</h3>
            <ul className="space-y-1 sm:space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigatePage(link.page, link.href);
                    }}
                    className="inline-flex items-center min-h-[34px] sm:min-h-0 sm:py-1 hover:text-[var(--text)] hover:underline underline-offset-2 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0">
            <h3 className="font-semibold text-[var(--text)] mb-2.5 sm:mb-3">Services</h3>
            <ul className="space-y-1 sm:space-y-2">
              {SERVICES.map((srv) => (
                <li key={srv.id}>
                  <a
                    href={srv.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenServiceDetail(srv.slug);
                    }}
                    className="inline-flex items-center min-h-[34px] sm:min-h-0 sm:py-1 leading-snug hover:text-[var(--text)] hover:underline underline-offset-2 transition-colors"
                  >
                    {srv.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 sm:col-span-1 min-w-0 pt-3 sm:pt-0 border-t border-[var(--border)] sm:border-t-0">
            <h3 className="font-semibold text-[var(--text)] mb-2 sm:mb-3">Work</h3>
            <ul className="grid grid-cols-2 sm:grid-cols-1 gap-x-5 gap-y-1.5 sm:gap-y-2">
              <li>
                <a
                  href="/works"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigatePage('works');
                  }}
                  className="inline-block py-0.5 sm:py-1 font-medium text-[var(--accent)] hover:underline underline-offset-2 transition-colors"
                >
                  All Works &amp; UI/UX
                </a>
              </li>
              {PORTFOLIO.map((project) => (
                <li key={project.id}>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block py-0.5 sm:py-1 hover:text-[var(--text)] hover:underline underline-offset-2 transition-colors"
                  >
                    {project.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 sm:col-span-1 min-w-0 pt-3 sm:pt-0 border-t border-[var(--border)] sm:border-t-0">
            <h3 className="font-semibold text-[var(--text)] mb-2 sm:mb-3">Enquiry</h3>
            <ul className="space-y-1.5 sm:space-y-2">
              <li>
                <a
                  href={`https://wa.me/${BRAND.phoneRaw}?text=${encodeURIComponent(
                    'Hello Editable Creative Studio, I would like to enquire about your services and pricing.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block py-1 font-medium text-[var(--text)] hover:underline underline-offset-2 transition-colors"
                >
                  WhatsApp Enquiry
                </a>
              </li>
              <li>
                <div className="flex flex-wrap gap-x-6 gap-y-2 sm:flex-col sm:gap-y-2">
                  <a
                    href={BRAND.phoneHref}
                    className="inline-block py-1 hover:text-[var(--text)] hover:underline underline-offset-2 transition-colors tabular-nums"
                  >
                    {BRAND.phoneDisplay}
                    <span className="block text-[10px] opacity-65">Primary</span>
                  </a>
                  <a
                    href={BRAND.secondaryPhoneHref}
                    className="inline-block py-1 hover:text-[var(--text)] hover:underline underline-offset-2 transition-colors tabular-nums"
                  >
                    {BRAND.secondaryPhoneDisplay}
                    <span className="block text-[10px] opacity-65">Secondary</span>
                  </a>
                </div>
              </li>
              <li>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="inline-block py-1.5 break-all sm:break-words hover:text-[var(--text)] hover:underline underline-offset-2 transition-colors"
                >
                  {BRAND.email}
                </a>
              </li>
              <li>
                <a
                  href={BRAND.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block py-1 hover:text-[var(--text)] hover:underline underline-offset-2 transition-colors"
                >
                  editablecompany.co.in
                </a>
              </li>
              <li className="flex items-center gap-5">
                <a
                  href={BRAND.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block py-1 hover:text-[var(--text)] hover:underline underline-offset-2 transition-colors"
                >
                  LinkedIn
                </a>
                <button
                  type="button"
                  onClick={() => smoothScrollTo(0)}
                  className="inline-block py-1 hover:text-[var(--text)] hover:underline underline-offset-2 transition-colors cursor-pointer"
                >
                  Back to top
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-4 sm:pt-5 border-t border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-3 text-[11px] sm:text-xs">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="inline-flex items-center gap-2 font-medium text-[var(--text)]">
              <BrandIcon size={16} />
              <span>{BRAND.copyright}</span>
            </span>
            <button
              type="button"
              onClick={onOpenCredits}
              className="py-1 hover:text-[var(--text)] hover:underline underline-offset-2 transition-colors"
            >
              Credits &amp; Licenses
            </button>
          </div>

          <p className="text-[var(--text-muted)]">
            {BRAND.locationShort} · Est. {BRAND.founded}
          </p>
        </div>
      </div>
    </footer>
  );
}
