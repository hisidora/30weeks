"use client";

import { useCallback, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Project } from "@/data/gallery";

type ProjectModalProps = {
  project: Project | null;
  currentIndex: number;
  onClose: () => void;
  onStep: (direction: 1 | -1) => void;
};

export const ProjectModal = ({ project, currentIndex, onClose, onStep }: ProjectModalProps) => {
  const safeIndex = project ? ((currentIndex % project.images.length) + project.images.length) % project.images.length : 0;
  const activeImage = project ? project.images[safeIndex] : null;

  const handleKey = useCallback(
    (event: KeyboardEvent) => {
      if (!project) return;
      if (event.key === "ArrowRight") {
        onStep(1);
      }
      if (event.key === "ArrowLeft") {
        onStep(-1);
      }
      if (event.key === "Escape") {
        onClose();
      }
    },
    [project, onClose, onStep]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [handleKey]);

  return (
    <AnimatePresence>
      {project && activeImage ? (
        <motion.div
          className="fixed inset-0 z-40 flex items-center justify-center bg-black/85 backdrop-blur"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="relative flex w-full max-w-6xl flex-col items-center gap-6 px-6 py-10"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ type: "spring", stiffness: 140, damping: 22 }}
          >
            <div className="flex w-full items-center justify-between text-xs uppercase tracking-[0.35em] text-white/60">
              <span>{project.title}</span>
              <span>
                {safeIndex + 1}/{project.images.length}
              </span>
            </div>
            <div className="relative w-full overflow-hidden rounded-3xl border border-white/10 bg-black/60 shadow-[0_40px_120px_rgba(0,0,0,0.55)]">
              <img src={activeImage} alt={`${project.title} image ${safeIndex + 1}`} className="w-full" />
            </div>
            <p className="max-w-3xl text-center text-sm leading-relaxed text-white/70">{project.summary}</p>
            <div className="flex items-center justify-between gap-6">
              <button
                type="button"
                onClick={() => onStep(-1)}
                className="rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm uppercase tracking-[0.4em] text-white/80 backdrop-blur transition hover:border-white/40 hover:bg-white/20"
              >
                Prev
              </button>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm uppercase tracking-[0.4em] text-white/70 backdrop-blur transition hover:border-white/40 hover:bg-white/15"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => onStep(1)}
                className="rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm uppercase tracking-[0.4em] text-white/80 backdrop-blur transition hover:border-white/40 hover:bg-white/20"
              >
                Next
              </button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
};
