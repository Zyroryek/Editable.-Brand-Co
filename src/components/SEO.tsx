import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export interface SEOProps {
  title?: string;
  description?: string;
  canonicalPath?: string;
  type?: string;
}

export const PAGE_SEO_REGISTRY: Record<
  string,
  { title: string; description: string; canonical: string }
> = {
  "/": {
    title: "Editable Creative Studio — Digital Experiences That Move You Forward",
    description:
      "Creative thinking meets technology. Editable Creative Studio crafts modern websites, smart software, and creative social media solutions for ambitious businesses.",
    canonical: "https://www.editablecompany.co.in/",
  },
  "/packages": {
    title: "Pricing — Social Media, Software & Website | Editable Creative Studio",
    description:
      "Transparent Monthly and Yearly pricing across Social Media, Software, and Website solutions by Editable Creative Studio.",
    canonical: "https://www.editablecompany.co.in/packages",
  },
  "/about": {
    title: "About Us — We Make Ideas Real | Editable Creative Studio",
    description:
      "Editable Creative Studio is a creative technology company combining design, software, and modern digital experiences.",
    canonical: "https://www.editablecompany.co.in/about",
  },
  "/contact": {
    title: "Contact — Start a Project | Editable Creative Studio",
    description:
      "Connect with Editable Creative Studio to discuss your Social Media, Software, or Website project requirements.",
    canonical: "https://www.editablecompany.co.in/contact",
  },
  "/internship": {
    title: "Internships | Editable Creative Studio",
    description:
      "Apply for internships in digital design, web development, and creative technology at Editable Creative Studio.",
    canonical: "https://www.editablecompany.co.in/internship",
  },
};

export default function SEO({ title, description, canonicalPath, type = "website" }: SEOProps) {
  const location = useLocation();
  const currentPath = location.pathname.toLowerCase().replace(/\/$/, "") || "/";

  const matched = PAGE_SEO_REGISTRY[currentPath] || PAGE_SEO_REGISTRY["/"];
  const finalTitle = title || matched.title;
  const finalDescription = description || matched.description;
  const finalCanonical = canonicalPath
    ? canonicalPath.startsWith("http")
      ? canonicalPath
      : `https://www.editablecompany.co.in${canonicalPath}`
    : matched.canonical;

  useEffect(() => {
    document.title = finalTitle;

    const setMeta = (nameAttr: "name" | "property", key: string, value: string) => {
      let el = document.querySelector(`meta[${nameAttr}="${key}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(nameAttr, key);
        document.head.appendChild(el);
      }
      el.setAttribute("content", value);
    };

    setMeta("name", "description", finalDescription);
    setMeta(
      "name",
      "robots",
      "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
    );

    let canonicalEl = document.querySelector("link[rel='canonical']") as HTMLLinkElement | null;
    if (!canonicalEl) {
      canonicalEl = document.createElement("link");
      canonicalEl.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute("href", finalCanonical);

    setMeta("property", "og:title", finalTitle);
    setMeta("property", "og:description", finalDescription);
    setMeta("property", "og:url", finalCanonical);
    setMeta("property", "og:type", type);
    setMeta("property", "og:site_name", "Editable Creative Studio");

    setMeta("name", "twitter:title", finalTitle);
    setMeta("name", "twitter:description", finalDescription);
  }, [finalTitle, finalDescription, finalCanonical, type]);

  return null;
}
