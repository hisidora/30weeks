"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SphereGallery } from "@/components/SphereGallery";
import { ProjectGrid } from "@/components/ProjectGrid";
import { Lightbox } from "@/components/Lightbox";
import { ProjectModal } from "@/components/ProjectModal";
import { mainImages, projects, type Project } from "@/data/gallery";

type ViewMode = "sphere" | "grid";

const ZoomButton = ({
  label,
  isActive,
  onClick
}: {
  label: string;
  isActive: boolean;
  onClick: () => void;
}) => (
  <button
    type="button"
    onClick={onClick}
    className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm uppercase tracking-[0.4em] text-white/80 backdrop-blur transition hover:border-white/40 hover:bg-white/20"
    aria-pressed={isActive}
  >
    {label}
  </button>
);

export default function HomePage() {
  const [viewMode, setViewMode] = useState<ViewMode>("sphere");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [projectIndex, setProjectIndex] = useState(0);

  const subtitle = useMemo(
    () =>
      viewMode === "sphere"
        ? "Rotate the constellation, tap any image to expand in a lightbox."
        : "Select a project to explore the complete photographic narrative.",
    [viewMode]
  );

  return (
    <main className="relative flex min-h-screen flex-col items-center overflow-hidden px-6 pb-16 pt-20 text-white">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_30%_20%,rgba(122,140,255,0.2),transparent_55%),radial-gradient(circle_at_70%_15%,rgba(255,110,179,0.15),transparent_50%)]" />

      <header className="flex w-full max-w-6xl flex-col items-center gap-6 text-center">
        <div className="flex items-center gap-6 text-xs uppercase tracking-[0.45em] text-white/50">
          <ZoomButton label="-" isActive={viewMode === "sphere"} onClick={() => setViewMode("sphere")} />
          <span className="text-white/60">Camilo Casanova</span>
          <ZoomButton label="+" isActive={viewMode === "grid"} onClick={() => setViewMode("grid")} />
        </div>
        <motion.h1
          className="text-4xl font-light uppercase tracking-[0.35em] text-white sm:text-5xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          Photography Portfolio
        </motion.h1>
        <AnimatePresence mode="wait">
          <motion.p
            key={viewMode}
            className="max-w-2xl text-sm text-white/70"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
          >
            {subtitle}
          </motion.p>
        </AnimatePresence>
      </header>

      <section className="mt-16 flex w-full flex-1 justify-center">
        <AnimatePresence mode="wait">
          {viewMode === "sphere" ? (
            <motion.div
              key="sphere-view"
              className="w-full"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <SphereGallery images={mainImages} onSelect={setSelectedImage} />
            </motion.div>
          ) : (
            <motion.div
              key="grid-view"
              className="w-full"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <ProjectGrid
                projects={projects}
                onSelect={(project) => {
                  setActiveProject(project);
                  setProjectIndex(0);
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      <Lightbox src={selectedImage} onClose={() => setSelectedImage(null)} />
      <ProjectModal
        project={activeProject}
        currentIndex={projectIndex}
        onClose={() => setActiveProject(null)}
        onStep={(direction) => setProjectIndex((index) => index + direction)}
      />
    </main>
  );
}
