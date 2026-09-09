import React from "react";
import { LABS_PROJECTS } from "../data/studioData";
import { Sparkles, Terminal, Code2, Layers, ChevronRight, Cpu } from "lucide-react";

export default function EditableLabsSection() {
  const LAB_ICONS = [Sparkles, Layers, Cpu];
  const LAB_THEMES = [
    { text: "text-indigo-600 dark:text-indigo-400", bg: "bg-indigo-500/10", border: "border-indigo-500/20" },
    { text: "text-[#0071e3] dark:text-[#2997ff]", bg: "bg-[#0071e3]/10", border: "border-[#0071e3]/20" },
    { text: "text-emerald-600 dark:text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/20" }
  ];

  return (
    <section className="w-full my-16 py-16 px-6 sm:px-10 rounded-[32px] border border-black/[0.06] dark:border-white/[0.08] bg-surface/70">
      
      {/* Header Container */}
      <div className="max-w-2xl mx-auto text-center space-y-3 mb-12">
        <span className="theme-pill-indigo">
          Internal Innovation
        </span>

        <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-ink">
          Editable Labs &amp; Technology R&amp;D
        </h2>

        <p className="text-sm text-muted max-w-xl mx-auto leading-relaxed">
          Open-source design toolkits, production design tokens, and web performance experiments crafted by our engineering team.
        </p>
      </div>

      {/* 3 Cards Grid */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {LABS_PROJECTS.map((project, idx) => {
          const Icon = LAB_ICONS[idx] || Code2;
          const theme = LAB_THEMES[idx] || LAB_THEMES[0];

          return (
            <article
              key={project.id}
              className="p-7 rounded-[24px] border border-black/[0.06] dark:border-white/[0.08] bg-white dark:bg-[#151924] flex flex-col justify-between hover:shadow-lg hover:scale-[1.01] transition-all duration-300"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className={`w-9 h-9 rounded-full ${theme.bg} flex items-center justify-center ${theme.text} border ${theme.border}`}>
                    <Icon size={18} />
                  </div>
                  <span className="text-[11px] px-3 py-1 rounded-full bg-black/5 dark:bg-white/10 text-muted font-medium">
                    {project.status}
                  </span>
                </div>

                <div>
                  <span className={`text-xs font-semibold ${theme.text} uppercase tracking-wider block`}>
                    {project.category}
                  </span>
                  <h3 className="text-lg font-semibold text-ink leading-snug mt-1">
                    {project.title}
                  </h3>
                </div>

                <p className="text-xs text-muted leading-relaxed">
                  {project.tagline}
                </p>
              </div>

              <div className="pt-5 mt-5 border-t border-black/[0.04] dark:border-white/[0.06] flex items-center justify-between">
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((t, i) => (
                    <span key={i} className="text-[10px] px-2 py-0.5 rounded-full bg-black/[0.04] dark:bg-white/[0.08] text-muted font-normal">
                      #{t}
                    </span>
                  ))}
                </div>
                <span className="text-xs text-[#0071e3] font-normal flex items-center gap-0.5 hover:underline cursor-pointer">
                  <span>Explore</span>
                  <ChevronRight size={13} />
                </span>
              </div>
            </article>
          );
        })}
      </div>

    </section>
  );
}
