import React from "react";
import { LABS_PROJECTS } from "../data/studioData";
import { Sparkles, Terminal, Code2, Layers, ChevronRight, Cpu } from "lucide-react";

export default function EditableLabsSection() {
  const LAB_ICONS = [Sparkles, Layers, Cpu];

  return (
    <section className="w-full my-12 py-10 px-6 sm:px-8 lg:px-10 rounded-[2px] border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#181818] shadow-xs">
      
      {/* Header Container */}
      <div className="max-w-3xl mx-auto text-center space-y-3 mb-8">
        <span className="text-xs font-semibold uppercase tracking-wider text-accent block">
          Internal Innovation
        </span>

        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white">
          Editable Labs &amp; Technology R&amp;D
        </h2>

        <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 max-w-xl mx-auto leading-relaxed">
          Open-source design toolkits, production design tokens, and web performance experiments crafted by our engineering team.
        </p>
      </div>

      {/* 3 Cards Grid */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {LABS_PROJECTS.map((project, idx) => {
          const Icon = LAB_ICONS[idx] || Code2;

          return (
            <article
              key={project.id}
              className="p-6 rounded-[2px] border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-[#1f1f1f] flex flex-col justify-between hover:border-accent dark:hover:border-accent hover:shadow-xs transition-all"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-8 h-8 rounded-[2px] bg-accent/10 flex items-center justify-center text-accent">
                    <Icon size={16} />
                  </div>
                  <span className="text-[11px] px-2 py-0.5 rounded-[2px] bg-neutral-200 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 font-medium">
                    {project.status}
                  </span>
                </div>

                <div>
                  <span className="text-[11px] font-semibold text-accent uppercase tracking-wider block">
                    {project.category}
                  </span>
                  <h3 className="text-base font-semibold text-neutral-900 dark:text-white leading-snug mt-0.5">
                    {project.title}
                  </h3>
                </div>

                <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed">
                  {project.tagline}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-neutral-200 dark:border-neutral-800 flex items-center justify-between">
                <div className="flex flex-wrap gap-1">
                  {project.tags.map((t, i) => (
                    <span key={i} className="text-[10px] px-1.5 py-0.5 rounded-[2px] bg-neutral-200/60 dark:bg-neutral-800 text-neutral-500 dark:text-neutral-400">
                      #{t}
                    </span>
                  ))}
                </div>
                <span className="text-xs text-accent font-semibold flex items-center gap-0.5">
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
