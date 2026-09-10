import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";

export interface SEOProps {
  title?: string;
  description?: string;
  canonicalPath?: string;
  type?: string;
}

export const PAGE_SEO_REGISTRY: Record<string, { title: string; description: string; canonical: string }> = {
  "/": {
    title: "Editable Creative Studio | Digital Brand & High-Performance Web Sprints",
    description: "We build brands and digital experiences that people remember. Rapid 2–4 week sprints for ambitious startups and enterprises across brand identity, React codebases, and kinetic motion.",
    canonical: "https://editablecompany.co.in/"
  },
  "/internship": {
    title: "Creative Tech & Design Internship | Editable Creative Studio",
    description: "Apply for the Editable Creative Studio Internship. Live client sprints in modern React, TypeScript, UI/UX brand systems, motion design, and industry mentorship.",
    canonical: "https://editablecompany.co.in/internship"
  },
  "/packages": {
    title: "Studio Sprint Packages & Transparent Pricing | Editable Creative Studio",
    description: "Explore our fixed-price sprint packages: Startup Launch Kit, Brand Starter Sprint, Digital Web Launch, and Product UI/UX. 2–4 week delivery with 100% IP transfer.",
    canonical: "https://editablecompany.co.in/packages"
  },
  "/about": {
    title: "About Editable Creative Studio | Craft, Philosophy & Leadership",
    description: "Discover the craft and story behind Editable Creative Studio. Led by founder Bharanidharan, bridging modular design systems and production-grade code.",
    canonical: "https://editablecompany.co.in/about"
  },
  "/contact": {
    title: "Contact & Book Studio Kickoff | Editable Creative Studio",
    description: "Ready to launch an unforgettable digital brand? Connect with Editable Creative Studio to schedule your discovery call, request a custom sprint quote, or kickoff your project.",
    canonical: "https://editablecompany.co.in/contact"
  }
};

export default function SEO({ title, description, canonicalPath, type = "website" }: SEOProps) {
  const location = useLocation();
  const currentPath = location.pathname.toLowerCase().replace(/\/$/, "") || "/";
  
  const matched = PAGE_SEO_REGISTRY[currentPath] || PAGE_SEO_REGISTRY["/"];
  const finalTitle = title || matched.title;
  const finalDescription = description || matched.description;
  const finalCanonical = canonicalPath 
    ? (canonicalPath.startsWith("http") ? canonicalPath : `https://editablecompany.co.in${canonicalPath}`)
    : matched.canonical;

  useEffect(() => {
    // 1. Update Document Title
    document.title = finalTitle;

    // 2. Helper to set or create meta tags
    const setMeta = (nameAttr: "name" | "property", key: string, value: string) => {
      let el = document.querySelector(`meta[${nameAttr}="${key}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(nameAttr, key);
        document.head.appendChild(el);
      }
      el.setAttribute("content", value);
    };

    // 3. Update Standard & Search Meta
    setMeta("name", "description", finalDescription);
    setMeta("name", "robots", "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1");

    // 4. Update Canonical Link
    let canonicalEl = document.querySelector("link[rel='canonical']") as HTMLLinkElement | null;
    if (!canonicalEl) {
      canonicalEl = document.createElement("link");
      canonicalEl.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute("href", finalCanonical);

    // 5. Update OpenGraph Tags
    setMeta("property", "og:title", finalTitle);
    setMeta("property", "og:description", finalDescription);
    setMeta("property", "og:url", finalCanonical);
    setMeta("property", "og:image", "https://editablecompany.co.in/logo.png");
    setMeta("property", "og:type", type);
    setMeta("property", "og:site_name", "Editable Creative Studio");

    // 6. Update Twitter Card Tags
    setMeta("name", "twitter:title", finalTitle);
    setMeta("name", "twitter:description", finalDescription);
    setMeta("name", "twitter:image", "https://editablecompany.co.in/logo.png");
  }, [finalTitle, finalDescription, finalCanonical, type]);

  return null;
}
