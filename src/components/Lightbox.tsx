"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";

export type LightboxProps = {
  src: string | null;
  onClose: () => void;
  alt?: string;
  caption?: string;
};

export const Lightbox = ({ src, onClose, alt, caption }: LightboxProps) => {
  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  return (
    <AnimatePresence>
      {src ? (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md px-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.figure
            className="max-h-[90vh] max-w-5xl w-full"
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ type: "spring", stiffness: 120, damping: 20 }}
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={src}
              alt={alt ?? "Expanded portfolio image"}
              className="w-full max-h-[80vh] object-contain rounded-3xl border border-white/10 shadow-[0_20px_80px_rgba(0,0,0,0.6)]"
            />
            {caption ? (
              <figcaption className="mt-4 text-center text-sm text-white/70">{caption}</figcaption>
            ) : null}
          </motion.figure>
          <button
            type="button"
            onClick={onClose}
            className="absolute top-8 right-8 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm uppercase tracking-[0.3em] text-white/80 backdrop-blur"
          >
            Close
          </button>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
};
