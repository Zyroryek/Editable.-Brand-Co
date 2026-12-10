import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, X, ArrowRight, ExternalLink } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { PRICING_PLANS, PORTFOLIO_PROJECTS, STUDIO_SERVICES } from "../data/studioData";

interface QuickSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function QuickSearchModal({ isOpen, onClose }: QuickSearchModalProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const q = searchQuery.toLowerCase().trim();

  const matchedPlans = PRICING_PLANS.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.monthlyPrice.toLowerCase().includes(q) ||
      p.annualPrice.toLowerCase().includes(q)
  );

  const matchedServices = STUDIO_SERVICES.filter(
    (s) => s.title.toLowerCase().includes(q) || s.shortDesc.toLowerCase().includes(q)
  );

  const matchedProjects = PORTFOLIO_PROJECTS.filter(
    (proj) =>
      proj.name.toLowerCase().includes(q) ||
      proj.category.toLowerCase().includes(q) ||
      proj.description.toLowerCase().includes(q)
  );

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[200] flex items-start justify-center pt-20 px-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/50 dark:bg-black/70 backdrop-blur-md"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: -10 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-xl rounded-[26px] liquid-glass overflow-hidden z-10"
        >
          {/* Search Input */}
          <div className="p-4 border-b border-black/[0.07] dark:border-white/[0.1] flex items-center gap-3">
            <Search size={18} className="text-muted shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search plans, services, or featured works..."
              autoFocus
              className="w-full bg-transparent text-ink text-sm outline-none placeholder:text-muted"
            />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close search"
              className="p-1.5 rounded-full text-muted hover:text-ink hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
            >
              <X size={16} />
            </button>
          </div>

          {/* Results */}
          <div className="max-h-[420px] overflow-y-auto p-3 space-y-2">
            {/* Official Pricing Plans */}
            {matchedPlans.length > 0 && (
              <div>
                <div className="px-3 py-1.5 text-[11px] font-mono text-muted uppercase tracking-[0.18em]">
                  Pricing Plans
                </div>
                {matchedPlans.map((plan) => (
                  <button
                    key={plan.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      navigate(
                        `/contact?service=${encodeURIComponent(plan.serviceName)}&package=Yearly`
                      );
                    }}
                    className="w-full p-3 rounded-xl hover:bg-black/[0.05] dark:hover:bg-white/[0.07] text-left transition-colors flex items-center justify-between group cursor-pointer"
                  >
                    <div className="min-w-0 pr-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-semibold text-ink group-hover:text-[#0066ff] dark:group-hover:text-[#6ba8ff] transition-colors">
                          {plan.name}
                        </span>
                        <span className="text-[11px] text-muted font-mono tabular-nums">
                          {plan.annualPrice}/yr · {plan.monthlyPrice}/mo
                        </span>
                      </div>
                      <p className="text-xs text-muted line-clamp-1 mt-0.5">{plan.description}</p>
                    </div>
                    <ArrowRight
                      size={14}
                      className="text-muted group-hover:text-[#0066ff] dark:group-hover:text-[#6ba8ff] group-hover:translate-x-0.5 transition-all shrink-0"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Services */}
            {matchedServices.length > 0 && q && (
              <div className="pt-2 border-t border-black/[0.06] dark:border-white/[0.08]">
                <div className="px-3 py-1.5 text-[11px] font-mono text-muted uppercase tracking-[0.18em]">
                  Services
                </div>
                {matchedServices.slice(0, 4).map((svc) => (
                  <button
                    key={svc.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      navigate(`/contact?service=${encodeURIComponent(svc.category)}`);
                    }}
                    className="w-full p-3 rounded-xl hover:bg-black/[0.05] dark:hover:bg-white/[0.07] text-left transition-colors flex items-center justify-between group cursor-pointer"
                  >
                    <div className="min-w-0 pr-3">
                      <p className="text-sm font-semibold text-ink group-hover:text-[#0066ff] dark:group-hover:text-[#6ba8ff] transition-colors">
                        {svc.title}
                      </p>
                      <p className="text-xs text-muted line-clamp-1">{svc.shortDesc}</p>
                    </div>
                    <ArrowRight size={14} className="text-muted shrink-0" />
                  </button>
                ))}
              </div>
            )}

            {/* Featured Projects */}
            {matchedProjects.length > 0 && (
              <div className="pt-2 border-t border-black/[0.06] dark:border-white/[0.08]">
                <div className="px-3 py-1.5 text-[11px] font-mono text-muted uppercase tracking-[0.18em]">
                  Our Works
                </div>
                {matchedProjects.slice(0, 5).map((proj) => (
                  <a
                    key={proj.id}
                    href={proj.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={onClose}
                    className="w-full p-2.5 rounded-xl hover:bg-black/[0.05] dark:hover:bg-white/[0.07] text-left transition-colors flex items-center justify-between group"
                  >
                    <div className="min-w-0 pr-3">
                      <p className="text-xs font-semibold text-ink group-hover:text-[#0066ff] dark:group-hover:text-[#6ba8ff] transition-colors truncate">
                        {proj.name}
                      </p>
                      <p className="text-[11px] text-muted truncate">{proj.category}</p>
                    </div>
                    <ExternalLink size={13} className="text-muted shrink-0" />
                  </a>
                ))}
              </div>
            )}

            {/* Studio Pages */}
            {!q && (
              <div className="pt-2 border-t border-black/[0.06] dark:border-white/[0.08]">
                <div className="px-3 py-1.5 text-[11px] font-mono text-muted uppercase tracking-[0.18em]">
                  Pages
                </div>
                {[
                  { to: "/packages", label: "Pricing", desc: "Social Media, Software & Website plans" },
                  { to: "/about", label: "About Us", desc: "Editable Creative Studio story & process" },
                  { to: "/contact", label: "Contact", desc: "Start a project inquiry" },
                ].map((page) => (
                  <Link
                    key={page.to}
                    to={page.to}
                    onClick={onClose}
                    className="w-full p-2.5 rounded-xl hover:bg-black/[0.05] dark:hover:bg-white/[0.07] text-left transition-colors flex items-center justify-between group"
                  >
                    <div>
                      <span className="text-xs font-semibold text-ink group-hover:text-[#0066ff] dark:group-hover:text-[#6ba8ff] transition-colors">
                        {page.label}
                      </span>
                      <p className="text-[11px] text-muted">{page.desc}</p>
                    </div>
                    <ArrowRight size={13} className="text-muted shrink-0" />
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="px-4 py-2.5 bg-black/[0.03] dark:bg-white/[0.03] border-t border-black/[0.06] dark:border-white/[0.08] flex items-center justify-between text-[11px] text-muted font-mono">
            <span>Press ESC to close</span>
            <span className="text-[#0066ff] dark:text-[#6ba8ff]">Editable Creative Studio</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
