import { BRAND, SERVICES, type ServicePackage } from '../data/content';

export interface RouteSeoConfig {
  title: string;
  description: string;
  canonicalPath: string;
  ogType?: 'website' | 'article';
  jsonLd?: Record<string, unknown> | null;
}

const SITE_ORIGIN = 'https://editablecompany.co.in';

function upsertMeta(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(url: string): void {
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

function upsertDynamicJsonLd(payload: Record<string, unknown> | null): void {
  const existing = document.getElementById('page-structured-data');
  if (!payload) {
    if (existing) existing.remove();
    return;
  }
  let script = existing as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'page-structured-data';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(payload);
}

export function buildServiceJsonLd(service: ServicePackage): Record<string, unknown> {
  const canonicalUrl = `${SITE_ORIGIN}${service.path}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${canonicalUrl}#service`,
        name: service.title,
        serviceType: service.title,
        description: service.seoDescription,
        url: canonicalUrl,
        provider: {
          '@type': 'Organization',
          '@id': `${SITE_ORIGIN}/#organization`,
          name: BRAND.name,
          url: `${SITE_ORIGIN}/`,
        },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: `${service.title} Capabilities`,
          itemListElement: service.deliverables.map((item) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: item,
            },
          })),
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_ORIGIN}/services` },
          { '@type': 'ListItem', position: 3, name: service.title, item: canonicalUrl },
        ],
      },
    ],
  };
}

export const ROUTE_SEO = {
  home: {
    title:
      'Editable Creative Studio | UI/UX Design, Website Development, Video Editing & Custom Software',
    description:
      'Editable Creative Studio delivers intuitive UI/UX design, responsive website development, professional video editing and custom software solutions for businesses. Bringing Purpose to Pixels.',
    canonicalPath: '/',
    ogType: 'website' as const,
    jsonLd: null,
  },
  services: {
    title: 'Services | Editable Creative Studio',
    description:
      'Explore Editable Creative Studio core services: UI/UX Design, Website Development, Video Editing, and Custom Software Development. Bringing Purpose to Pixels.',
    canonicalPath: '/services',
    ogType: 'website' as const,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CollectionPage',
          '@id': `${SITE_ORIGIN}/services#webpage`,
          url: `${SITE_ORIGIN}/services`,
          name: 'Services — Editable Creative Studio',
          description:
            'Core services offered by Editable Creative Studio: UI/UX Design, Website Development, Video Editing, and Custom Software Development.',
          isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
        },
        {
          '@type': 'OfferCatalog',
          name: 'Editable Creative Studio Core Services',
          itemListElement: SERVICES.map((service) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: service.title,
              url: `${SITE_ORIGIN}${service.path}`,
              description: service.subline,
            },
          })),
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
            { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_ORIGIN}/services` },
          ],
        },
      ],
    },
  },
  works: {
    title: 'Works & Portfolio | Editable Creative Studio',
    description:
      'Browse shipped websites, billing software, and UI/UX concept studies by Editable Creative Studio. Bringing Purpose to Pixels.',
    canonicalPath: '/works',
    ogType: 'website' as const,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CollectionPage',
          '@id': `${SITE_ORIGIN}/works#webpage`,
          url: `${SITE_ORIGIN}/works`,
          name: 'Works & Portfolio — Editable Creative Studio',
          description:
            'Selected websites, software builds, and UI/UX concept studies from Editable Creative Studio.',
          isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
            { '@type': 'ListItem', position: 2, name: 'Works', item: `${SITE_ORIGIN}/works` },
          ],
        },
      ],
    },
  },
  about: {
    title: 'About Editable Creative Studio | Founder Bharani Dharan T',
    description:
      'Meet Editable Creative Studio and founder Bharani Dharan T in Kanchipuram, Tamil Nadu, India. Design and engineering across UI/UX, websites, video editing and custom software.',
    canonicalPath: '/about',
    ogType: 'website' as const,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'AboutPage',
          '@id': `${SITE_ORIGIN}/about#webpage`,
          url: `${SITE_ORIGIN}/about`,
          name: 'About Editable Creative Studio',
          description:
            'Story of Editable Creative Studio and founder Bharani Dharan T.',
          isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
            { '@type': 'ListItem', position: 2, name: 'About', item: `${SITE_ORIGIN}/about` },
          ],
        },
      ],
    },
  },
};

export function applyRouteSeo(config: RouteSeoConfig): void {
  if (typeof document === 'undefined') return;
  const canonicalUrl = `${SITE_ORIGIN}${config.canonicalPath}`;

  document.title = config.title;
  upsertMeta('name', 'description', config.description);
  upsertMeta('name', 'robots', 'index, follow, max-image-preview:large');
  upsertCanonical(canonicalUrl);

  upsertMeta('property', 'og:type', config.ogType ?? 'website');
  upsertMeta('property', 'og:url', canonicalUrl);
  upsertMeta('property', 'og:site_name', BRAND.name);
  upsertMeta('property', 'og:title', config.title);
  upsertMeta('property', 'og:description', config.description);
  upsertMeta('property', 'og:image', BRAND.ogImageUrl);

  upsertMeta('name', 'twitter:card', 'summary_large_image');
  upsertMeta('name', 'twitter:title', config.title);
  upsertMeta('name', 'twitter:description', config.description);
  upsertMeta('name', 'twitter:image', BRAND.ogImageUrl);

  upsertDynamicJsonLd(config.jsonLd ?? null);
}
