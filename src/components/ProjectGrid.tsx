"use client";

import { motion } from "framer-motion";
import { clsx } from "clsx";
import type { Project } from "@/data/gallery";

type ProjectGridProps = {
  projects: Project[];
  onSelect: (project: Project) => void;
};

export const ProjectGrid = ({ projects, onSelect }: ProjectGridProps) => {
  return (
    <div className="grid w-full max-w-6xl grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
      {projects.map((project, index) => (
        <motion.button
          type="button"
          key={project.slug}
          onClick={() => onSelect(project)}
          className={clsx(
            "group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] p-6 text-left transition",
            "hover:border-white/30 hover:bg-white/[0.06] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/60"
          )}
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05, duration: 0.5, ease: "easeOut" }}
        >
          <div className="pointer-events-none absolute inset-0">
            <motion.span
              className="absolute inset-0 block bg-gradient-to-br from-white/10 via-transparent to-transparent opacity-0 transition group-hover:opacity-100"
              aria-hidden
              layoutId={`glow-${project.slug}`}
            />
          </div>
          <div className="relative z-10 space-y-6">
            <motion.div
              className="relative h-48 w-full overflow-hidden rounded-2xl border border-white/10 bg-black/40"
              layoutId={`cover-${project.slug}`}
            >
              <img
                src={project.images[0]}
                alt={`${project.title} hero image`}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
            </motion.div>
            <div>
              <h3 className="text-xl font-semibold tracking-wide text-white">{project.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/70">{project.summary}</p>
            </div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.35em] text-white/50">
              <span>View Series</span>
              <span className="h-px flex-1 bg-white/10" aria-hidden />
            </div>
          </div>
        </motion.button>
      ))}
    </div>
  );
};
