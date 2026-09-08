import React from "react";
import { motion } from "motion/react";
import { LABS_PROJECTS } from "../data/studioData";
import { Sparkles, Terminal, Code2, Layers, ArrowUpRight, Cpu } from "lucide-react";

export default function EditableLabsSection() {
  const LAB_ICONS = [Sparkles, Layers, Cpu];

  return (
    <section className="w-full my-20 sm:my-28 py-12 sm:py-16 px-6 sm:px-8 lg:px-12 rounded-3xl border border-ink/10 dark:border-white/10 bg-gradient-to-b from-surface/40 to-surface/10 dark:from-zinc-950/60 dark:to-zinc-900/30 backdrop-blur-xl relative overflow-hidden shadow-2xl">
      {/* Background cyber ambient grid */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-accent/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-10 -left-10 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header Container */}
      <div className="relative z-10 max-w-4xl mx-auto text-center space-y-4 mb-12 sm:mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-accent/20 bg-accent/5 backdrop-blur-md">
          <Terminal size={12} className="text-accent" />
          <span className="text-[10px] font-mono font-bold uppercase tracking-[0.25em] text-accent">
            INTERNAL RESEARCH &amp; DEVELOPMENT
          </span>
          <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
            In Active Development
          </span>
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-extrabold tracking-tight text-ink uppercase">
          Editable Labs <span className="text-ink/30 dark:text-white/30 font-light">//</span> The Future of Creative Tech
        </h2>

        <p className="text-sm sm:text-base md:text-lg text-ink/70 dark:text-white/70 font-light max-w-2xl mx-auto leading-relaxed">
          When we aren't engineering digital experiences for clients, we're building our own design systems, web utilities, and AI-assisted workflow engines.
        </p>
      </div>

      {/* 3 Micro-Cards Grid */}
      <div className="relative z-10 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {LABS_PROJECTS.map((project, idx) => {
          const Icon = LAB_ICONS[idx] || Code2;

          return (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              whileHover={{ y: -4 }}
              className="p-6 sm:p-7 rounded-2xl border border-ink/10 dark:border-white/10 bg-bg/80 dark:bg-zinc-900/60 backdrop-blur-xl flex flex-col justify-between group hover:border-accent/50 transition-all duration-300 shadow-md relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-accent/5 rounded-full blur-2xl pointer-events-none group-hover:bg-accent/15 transition-all" />

              <div className="space-y-4 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-ink/5 dark:bg-white/5 border border-ink/10 dark:border-white/10 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all">
                    <Icon size={18} />
                  </div>
                  <span className="text-[9px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-full bg-ink/5 dark:bg-white/5 text-ink/60 dark:text-white/60 font-bold border border-ink/5 dark:border-white/5">
                    {project.status}
                  </span>
                </div>

                <div>
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-accent font-bold block mb-1">
                    {project.category}
                  </span>
                  <h3 className="text-xl font-display font-bold text-ink dark:text-white group-hover:text-accent transition-colors leading-tight">
                    {project.title}
                  </h3>
                </div>

                <p className="text-xs text-ink/70 dark:text-white/70 font-light leading-relaxed">
                  {project.tagline}
                </p>
              </div>

              <div className="pt-6 mt-4 border-t border-ink/5 dark:border-white/5 flex items-center justify-between relative z-10">
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((t, i) => (
                    <span key={i} className="text-[9px] font-mono px-2 py-0.5 rounded-md bg-ink/5 dark:bg-white/5 text-ink/50 dark:text-white/50">
                      #{t}
                    </span>
                  ))}
                </div>
                <div className="w-7 h-7 rounded-full bg-ink/5 dark:bg-white/5 flex items-center justify-center text-ink/40 dark:text-white/40 group-hover:text-accent group-hover:bg-accent/10 transition-all">
                  <ArrowUpRight size={13} />
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Labs Footer Disclaimer */}
      <div className="relative z-10 max-w-5xl mx-auto mt-10 pt-6 border-t border-ink/10 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-ink/50 dark:text-white/50">
        <p>All internal tools are battle-tested on studio client engagements prior to public release.</p>
        <span className="text-accent font-bold">Editable R&amp;D Engine // 2026</span>
      </div>
    </section>
  );
}
