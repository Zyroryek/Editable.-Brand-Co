import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, ChevronRight, Eye } from "lucide-react";
import { Link } from "react-router-dom";

interface Project {
  id: string;
  title: string;
  category: "logo" | "poster";
  categoryLabel: string;
  image: string;
  year: string;
  studio: string;
  description: string;
}

const PROJECTS: Project[] = [
  {
    id: "solstice",
    title: "Solstice Energy Identity",
    category: "logo",
    categoryLabel: "Brand Identity",
    image: "/solstice_logo.jpg",
    year: "2025",
    studio: "Strategic Tech Branding",
    description: "Geometric precision and solar vectors celebrating clean-tech scalability and renewable infrastructure."
  },
  {
    id: "echo",
    title: "ECHO Typographic Systems",
    category: "poster",
    categoryLabel: "Visual Design",
    image: "/echo_poster.jpg",
    year: "2025",
    studio: "Swiss Minimalist Study",
    description: "Mathematical alignment and high-contrast color planes engineered for clarity and communication."
  },
  {
    id: "helix",
    title: "Helix Geometric Interface",
    category: "logo",
    categoryLabel: "Brand Identity",
    image: "/helix_logo.jpg",
    year: "2024",
    studio: "Digital Systems",
    description: "Continuous helical loop reflecting algorithm precision, scalable vectors, and engineering flow."
  },
  {
    id: "serene",
    title: "Serene Spatial Horizon",
    category: "poster",
    categoryLabel: "Visual Design",
    image: "/serene_poster.jpg",
    year: "2025",
    studio: "Contemporary Design",
    description: "Balanced composition pairing natural tones and mineral forms with strict grid layouts."
  }
];

interface PortfolioCardProps {
  project: Project;
}

const PortfolioCard: React.FC<PortfolioCardProps> = ({ project }) => {
  const isBrand = project.category === "logo";

  return (
    <div className="group bg-white dark:bg-[#151924] border border-black/[0.06] dark:border-white/[0.08] hover:border-[#0071e3]/30 dark:hover:border-[#0071e3]/30 rounded-[20px] overflow-hidden hover:shadow-lg hover:scale-[1.01] transition-all duration-300 flex flex-col justify-between h-full">
      
      {/* Image Viewport - Sleeker aspect ratio for compact 2-in-a-line layout */}
      <div className="relative w-full aspect-[16/10] overflow-hidden bg-surface dark:bg-[#181d2a] border-b border-black/[0.04] dark:border-white/[0.06]">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          onError={(e) => {
            const target = e.currentTarget;
            target.src = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop";
          }}
        />
        <div className="absolute top-2.5 left-2.5">
          <span className={`text-[10px] font-medium backdrop-blur-md px-2.5 py-0.5 rounded-full border shadow-2xs ${
            isBrand
              ? "bg-blue-50/90 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 border-blue-200/60 dark:border-blue-800/40"
              : "bg-indigo-50/90 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 border-indigo-200/60 dark:border-indigo-800/40"
          }`}>
            {project.categoryLabel}
          </span>
        </div>
      </div>

      {/* Card Content - Compact & Refined */}
      <div className="p-4 sm:p-5 flex-grow flex flex-col justify-between space-y-2.5">
        <div>
          <div className="flex items-center justify-between gap-2 mb-1">
            <h3 className="text-sm sm:text-base font-semibold text-ink group-hover:text-[#0071e3] transition-colors leading-tight">
              {project.title}
            </h3>
            <span className="text-[11px] text-neutral-400 font-normal shrink-0">{project.year}</span>
          </div>
          <p className="text-xs text-muted line-clamp-2 leading-relaxed">
            {project.description}
          </p>
        </div>

        <div className="pt-3 border-t border-black/[0.04] dark:border-white/[0.06] flex items-center justify-between text-xs">
          <span className="text-[#0071e3] group-hover:underline flex items-center gap-1 font-normal text-xs">
            <span>Case Study</span>
            <ChevronRight size={13} />
          </span>
          <span className="text-[11px] text-neutral-400 font-normal">{project.studio}</span>
        </div>
      </div>

    </div>
  );
};

export default function Portfolio() {
  const [filter, setFilter] = useState<"all" | "logo" | "poster">("all");

  const filteredProjects = PROJECTS.filter((p) => {
    if (filter === "all") return true;
    return p.category === filter;
  });

  return (
    <section id="portfolio-section" className="py-16 w-full max-w-[1600px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16">
      {/* Top Header */}
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="theme-pill-azure mb-2">
            Selected Artifacts
          </span>
          <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-ink">
            Crafted with uncompromising precision.
          </h2>
        </div>

        {/* Apple Segmented Pill Switcher */}
        <div className="inline-flex items-center gap-1 p-1 bg-black/[0.05] dark:bg-white/[0.1] rounded-full self-start sm:self-auto">
          {([
            { id: "all", label: "All Works" },
            { id: "logo", label: "Brand Identity" },
            { id: "poster", label: "Visual Systems" }
          ] as const).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              className={`px-3.5 py-1 rounded-full text-xs font-normal transition-all cursor-pointer ${
                filter === tab.id
                  ? "bg-white dark:bg-[#1d1d1f] text-ink shadow-xs font-medium"
                  : "text-muted hover:text-ink"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid - 2 per line on desktop/tablet, compact styling */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25 }}
            >
              <PortfolioCard project={project} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Explore More Link */}
      <div className="mt-8 text-center sm:text-right w-full">
        <Link
          to="/packages"
          className="apple-link text-xs sm:text-sm font-normal"
        >
          <span>Explore all studio sprints and creative capabilities</span>
          <ChevronRight size={14} />
        </Link>
      </div>
    </section>
  );
}
