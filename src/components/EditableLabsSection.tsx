import React from "react";
import { LABS_PROJECTS, LabProject } from "../data/studioData";
import { FlaskConical, Sparkles, ArrowRight, ExternalLink } from "lucide-react";
import { ScrollSection, ScrollTypography, ScrollStaggerGroup } from "./ScrollReveal";
import { Link } from "react-router-dom";

export default function EditableLabsSection() {
  return (
    <ScrollSection className="my-16 p-6 sm:p-10 rounded-[28px] bg-surface/70 border border-black/[0.06] dark:border-white/[0.08] backdrop-blur-xl" yOffset={24}>
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="theme-pill-amber">
              <FlaskConical size={12} className="text-amber-600 dark:text-amber-400" />
              <span>Editable Labs</span>
            </span>
            <span className="text-[11px] font-mono text-muted tracking-wide">
              EXPERIMENTAL R&amp;D
            </span>
          </div>
          <ScrollTypography
            as="h2"
            text="Internal Tooling & Experiments"
            className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink"
          />
          <p className="text-xs sm:text-sm text-muted mt-1 max-w-xl font-normal">
            When we are not building production client software, we invent internal creative software, design token engines, and starter architectures.
          </p>
        </div>

        <Link
          to="/contact?pkg=custom"
          className="text-xs font-normal text-[#ff5500] hover:underline flex items-center gap-1 self-start sm:self-auto"
        >
          <span>Partner on an R&amp;D Project</span>
          <ArrowRight size={13} />
        </Link>
      </div>

      <ScrollStaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-4" staggerDelay={0.06}>
        {LABS_PROJECTS.map((project: LabProject) => (
          <div
            key={project.id}
            className="p-5 sm:p-6 rounded-[22px] bg-white dark:bg-[#151924] border border-black/[0.05] dark:border-white/[0.07] hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-medium text-muted uppercase tracking-wider">
                  {project.category}
                </span>
                <span className="theme-pill-azure text-[10px] py-0.5 px-2">
                  {project.status}
                </span>
              </div>

              <div>
                <h3 className="text-sm sm:text-base font-semibold text-ink leading-snug">
                  {project.title}
                </h3>
                <p className="text-xs text-muted leading-relaxed mt-2 font-normal">
                  {project.tagline}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-2">
                {project.tags.map((t, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-0.5 rounded-[8px] bg-black/[0.03] dark:bg-white/[0.04] text-[10px] text-muted font-normal"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-5 pt-3.5 border-t border-black/[0.05] dark:border-white/[0.05] flex items-center justify-between text-xs">
              <span className="text-muted text-[11px]">Lab Prototype</span>
              <Link
                to="/contact?pkg=custom"
                className="text-[#ff5500] font-normal hover:underline flex items-center gap-1"
              >
                <span>Request Early Access</span>
                <ExternalLink size={11} />
              </Link>
            </div>
          </div>
        ))}
      </ScrollStaggerGroup>
    </ScrollSection>
  );
}
