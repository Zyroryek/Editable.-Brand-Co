import { BRAND, NAV_LINKS, PORTFOLIO, SERVICES } from '../data/content';
import { smoothScrollTo } from '../lib/scrollStore';
import { BrandIcon, BrandLogo } from '../components/BrandLogo';

interface FooterSectionProps {
  onOpenCredits: () => void;
  onNavigatePage: (page: 'home' | 'works' | 'about' | 'services', sectionHref?: string) => void;
}

/**
 * Quiet minimal multi-column directory footer with official Editable logo & icon.
 */
export function FooterSection({ onOpenCredits, onNavigatePage }: FooterSectionProps) {
  return (
    <footer className="relative bg-[var(--bg-subtle)] border-t border-[var(--border)] text-[var(--text-muted)]">
      <div className="site-container pt-10 pb-10">
        {/* Clean Brand Header */}
        <div className="pb-6 border-b border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <BrandLogo className="h-[20px] w-auto" />
          <p className="text-xs text-[var(--text-muted)]">{BRAND.tagline}</p>
        </div>

        {/* 4-Column Directory */}
        <div className="py-8 grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-8 sm:gap-8 text-xs">
          <div className="min-w-0">
            <h3 className="font-semibold text-[var(--text)] mb-3">Studio</h3>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigatePage(link.page, link.href);
                    }}
                    className="inline-block py-0.5 hover:text-[var(--text)] hover:underline underline-offset-2 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0">
            <h3 className="font-semibold text-[var(--text)] mb-3">Services</h3>
            <ul className="space-y-2">
              {SERVICES.map((srv) => (
                <li key={srv.id}>
                  <a
                    href="#/services"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigatePage('services');
                    }}
                    className="inline-block py-0.5 hover:text-[var(--text)] hover:underline underline-offset-2 transition-colors"
                  >
                    {srv.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0">
            <h3 className="font-semibold text-[var(--text)] mb-3">Work</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="#/works"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigatePage('works');
                  }}
                  className="inline-block py-0.5 font-medium text-[var(--accent)] hover:underline underline-offset-2 transition-colors"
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
                    className="inline-block py-0.5 hover:text-[var(--text)] hover:underline underline-offset-2 transition-colors"
                  >
                    {project.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0">
            <h3 className="font-semibold text-[var(--text)] mb-3">Enquiry</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href={`https://wa.me/${BRAND.phoneRaw}?text=${encodeURIComponent(
                    'Hello Editable Creative Studio, I would like to enquire about your services and pricing.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block py-0.5 font-medium text-[var(--text)] hover:underline underline-offset-2 transition-colors"
                >
                  WhatsApp Enquiry
                </a>
              </li>
              <li>
                <a
                  href={BRAND.phoneHref}
                  className="inline-block py-0.5 hover:text-[var(--text)] hover:underline underline-offset-2 transition-colors tabular-nums"
                >
                  {BRAND.phoneDisplay}
                  <span className="block text-[10px] opacity-65">Primary</span>
                </a>
              </li>
              <li>
                <a
                  href={BRAND.secondaryPhoneHref}
                  className="inline-block py-0.5 hover:text-[var(--text)] hover:underline underline-offset-2 transition-colors tabular-nums"
                >
                  {BRAND.secondaryPhoneDisplay}
                  <span className="block text-[10px] opacity-65">Secondary</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="inline-block py-0.5 break-all sm:break-normal hover:text-[var(--text)] hover:underline underline-offset-2 transition-colors"
                >
                  {BRAND.email}
                </a>
              </li>
              <li>
                <a
                  href={BRAND.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block py-0.5 break-all sm:break-normal hover:text-[var(--text)] hover:underline underline-offset-2 transition-colors"
                >
                  editablecompany.co.in
                </a>
              </li>
              <li>
                <a
                  href={BRAND.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block py-0.5 hover:text-[var(--text)] hover:underline underline-offset-2 transition-colors"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => smoothScrollTo(0)}
                  className="inline-block py-0.5 hover:text-[var(--text)] hover:underline underline-offset-2 transition-colors"
                >
                  Back to top
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-5 border-t border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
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
