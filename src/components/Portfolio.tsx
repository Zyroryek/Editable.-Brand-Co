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
  return (
    <div className="group bg-white dark:bg-[#1c1c1c] border border-neutral-200 dark:border-neutral-800 rounded-[2px] overflow-hidden hover:shadow-md hover:border-neutral-300 dark:hover:border-neutral-700 transition-all flex flex-col justify-between h-full">
      
      {/* Image Viewport */}
      <div className="relative w-full aspect-[4/3] overflow-hidden bg-neutral-100 dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-800">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          onError={(e) => {
            const target = e.currentTarget;
            target.src = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop";
          }}
        />
        <div className="absolute top-2.5 left-2.5">
          <span className="text-[11px] font-semibold bg-white/95 dark:bg-black/90 text-neutral-800 dark:text-neutral-200 px-2 py-0.5 rounded-[2px] border border-neutral-200/50 dark:border-neutral-700/50 shadow-xs">
            {project.categoryLabel}
          </span>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-5 flex-grow flex flex-col justify-between space-y-3">
        <div>
          <div className="flex items-center justify-between gap-2 mb-1">
            <h3 className="text-sm font-semibold text-neutral-900 dark:text-white group-hover:text-accent transition-colors">
              {project.title}
            </h3>
            <span className="text-xs text-neutral-400 font-normal">{project.year}</span>
          </div>
          <p className="text-xs text-neutral-500 dark:text-neutral-400 line-clamp-2 leading-relaxed">
            {project.description}
          </p>
        </div>

        <div className="pt-3 border-t border-neutral-100 dark:border-neutral-800/80 flex items-center justify-between text-xs font-semibold text-accent">
          <span className="hover:underline flex items-center gap-1">
            <span>View case study</span>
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
    <section id="portfolio-section" className="py-16 md:py-20 max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
      {/* Top Header */}
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-semibold text-accent uppercase tracking-wider block mb-1">
            Portfolio Showcase
          </span>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white">
            Selected Work &amp; Case Studies
          </h2>
        </div>

        {/* Microsoft-Style Tab Switcher */}
        <div className="inline-flex items-center gap-1 p-1 bg-neutral-100 dark:bg-neutral-800 rounded-[2px] border border-neutral-200 dark:border-neutral-700 self-start sm:self-auto">
          {([
            { id: "all", label: "All Projects" },
            { id: "logo", label: "Brand Identity" },
            { id: "poster", label: "Visual Design" }
          ] as const).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              className={`px-3 py-1.5 rounded-[2px] text-xs font-semibold transition-all cursor-pointer ${
                filter === tab.id
                  ? "bg-white dark:bg-[#1a1a1a] text-neutral-900 dark:text-white shadow-xs"
                  : "text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <PortfolioCard project={project} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Explore More Link */}
      <div className="mt-8 text-center sm:text-right">
        <Link
          to="/packages"
          className="text-xs font-semibold text-accent hover:underline inline-flex items-center gap-1"
        >
          <span>Need custom work like this? Explore engagements</span>
          <ChevronRight size={14} />
        </Link>
      </div>
    </section>
  );
}
