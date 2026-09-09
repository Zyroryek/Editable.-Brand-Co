import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, X, ArrowRight, Sparkles, Layers, ShieldCheck, Laptop, Palette, Zap } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { ALL_PACKAGES } from "../data/studioData";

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

  const filteredPackages = ALL_PACKAGES.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.target.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[200] flex items-start justify-center pt-20 px-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/40 dark:bg-black/60 backdrop-blur-md"
        />

        {/* Modal Window (Apple Spotlight / Microsoft Search Style) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: -10 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-xl rounded-[24px] bg-white/95 dark:bg-[#121622]/95 backdrop-blur-2xl border border-black/[0.08] dark:border-white/[0.1] shadow-2xl overflow-hidden z-10"
        >
          {/* Input Header */}
          <div className="p-4 border-b border-black/[0.06] dark:border-white/[0.08] flex items-center gap-3">
            <Search size={18} className="text-muted" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search studio sprints, services, or pages..."
              autoFocus
              className="w-full bg-transparent text-ink text-sm outline-none placeholder:text-muted"
            />
            <button
              onClick={onClose}
              className="p-1 rounded-full text-muted hover:text-ink hover:bg-black/5 dark:hover:bg-white/10"
            >
              <X size={16} />
            </button>
          </div>

          {/* Quick Links & Sprints List */}
          <div className="max-h-[380px] overflow-y-auto p-3 space-y-1">
            <div className="px-3 py-1.5 text-[11px] font-semibold text-muted uppercase tracking-wider">
              {searchQuery ? "Matching Results" : "Featured Sprints & Quick Actions"}
            </div>

            {filteredPackages.slice(0, 5).map((pkg) => (
              <button
                key={pkg.id}
                onClick={() => {
                  onClose();
                  navigate(`/contact?package=${pkg.ctaParam}`);
                }}
                className="w-full p-3 rounded-xl hover:bg-black/[0.04] dark:hover:bg-white/[0.06] text-left transition-colors flex items-center justify-between group cursor-pointer"
              >
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-ink group-hover:text-[#0071e3] transition-colors">
                      {pkg.name}
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-black/5 dark:bg-white/10 text-muted font-mono">
                      {pkg.price}
                    </span>
                  </div>
                  <p className="text-xs text-muted line-clamp-1">
                    {pkg.desc}
                  </p>
                </div>
                <ArrowRight size={14} className="text-muted group-hover:text-[#0071e3] group-hover:translate-x-1 transition-all shrink-0 ml-3" />
              </button>
            ))}

            {/* Quick Navigation Pages */}
            {!searchQuery && (
              <>
                <div className="px-3 pt-3 pb-1 text-[11px] font-semibold text-muted uppercase tracking-wider border-t border-black/[0.04] dark:border-white/[0.04] mt-2">
                  Studio Pages
                </div>
                {[
                  { to: "/packages", label: "All Packages & Sprints", desc: "Pricing, turnarounds and scope" },
                  { to: "/about", label: "Studio Philosophy & Team", desc: "Our craft and senior technologist values" },
                  { to: "/internship", label: "UI/UX & Growth Internship", desc: "Mentorship and career applications" },
                  { to: "/contact", label: "Schedule Studio Kickoff", desc: "Start a project or request a proposal" }
                ].map((p) => (
                  <Link
                    key={p.to}
                    to={p.to}
                    onClick={onClose}
                    className="w-full p-2.5 rounded-xl hover:bg-black/[0.04] dark:hover:bg-white/[0.06] text-left transition-colors flex items-center justify-between group block"
                  >
                    <div>
                      <span className="text-xs font-semibold text-ink group-hover:text-[#0071e3] transition-colors">
                        {p.label}
                      </span>
                      <p className="text-[11px] text-muted">{p.desc}</p>
                    </div>
                    <ArrowRight size={13} className="text-muted group-hover:text-[#0071e3] group-hover:translate-x-0.5 transition-all" />
                  </Link>
                ))}
              </>
            )}
          </div>

          {/* Footer Ribbon */}
          <div className="px-4 py-2 bg-black/[0.02] dark:bg-white/[0.02] border-t border-black/[0.04] dark:border-white/[0.06] flex items-center justify-between text-[11px] text-muted font-mono">
            <span>Press ESC to close</span>
            <span className="text-[#0071e3]">Direct Senior Studio</span>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
