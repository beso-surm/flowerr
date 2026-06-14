"use client";
import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { config } from "@/config/business";
import ScrollReveal from "./ScrollReveal";

export default function Gallery() {
  const images = config.gallery.images;
  const [lightbox, setLightbox] = useState<number | null>(null);

  const prev = useCallback(() => setLightbox((i) => i != null ? (i - 1 + images.length) % images.length : null), [images.length]);
  const next = useCallback(() => setLightbox((i) => i != null ? (i + 1) % images.length : null), [images.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (lightbox === null) return;
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, prev, next]);

  return (
    <section id="gallery" className="py-24 lg:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-14">
          <ScrollReveal>
            <p className="text-sm uppercase tracking-widest font-semibold mb-3" style={{ color: "var(--accent)" }}>
              Gallery
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">{config.gallery.title}</h2>
          </ScrollReveal>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
          {images.map((img, idx) => (
            <ScrollReveal key={idx} delay={idx * 0.05} className={idx === 0 ? "md:col-span-2 md:row-span-2" : ""}>
              <motion.button
                onClick={() => setLightbox(idx)}
                whileHover="hovered"
                className="relative w-full h-full overflow-hidden rounded-2xl sm:rounded-3xl cursor-pointer block group"
                style={{ aspectRatio: idx === 0 ? "4/3" : "1/1" }}
              >
                <motion.img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover"
                  variants={{ hovered: { scale: 1.08 } }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                />
                <motion.div
                  className="absolute inset-0 flex items-center justify-center"
                  style={{ background: "linear-gradient(to top, rgba(27,67,50,0.7) 0%, rgba(0,0,0,0.1) 100%)" }}
                  variants={{ hovered: { opacity: 1 } }}
                  initial={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <motion.div
                    className="bg-white/20 backdrop-blur-sm rounded-full p-3"
                    variants={{ hovered: { scale: 1, opacity: 1 } }}
                    initial={{ scale: 0.5, opacity: 0 }}
                  >
                    <ZoomIn size={22} className="text-white" />
                  </motion.div>
                </motion.div>
                <motion.p
                  className="absolute bottom-3 left-3 text-white text-xs font-medium bg-black/30 backdrop-blur-sm px-2 py-1 rounded-lg"
                  variants={{ hovered: { opacity: 1, y: 0 } }}
                  initial={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.2 }}
                >
                  {img.alt}
                </motion.p>
              </motion.button>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            {/* Close */}
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute top-5 right-5 bg-white/10 hover:bg-white/20 text-white rounded-full p-2 transition-colors z-10"
              onClick={() => setLightbox(null)}
            >
              <X size={22} />
            </motion.button>

            {/* Prev */}
            <motion.button
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white rounded-full p-3 transition-colors z-10"
              onClick={(e) => { e.stopPropagation(); prev(); }}
            >
              <ChevronLeft size={26} />
            </motion.button>

            {/* Image */}
            <AnimatePresence mode="wait">
              <motion.img
                key={lightbox}
                src={images[lightbox].src}
                alt={images[lightbox].alt}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.25 }}
                className="max-w-full max-h-[85vh] rounded-2xl object-contain shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              />
            </AnimatePresence>

            {/* Next */}
            <motion.button
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white rounded-full p-3 transition-colors z-10"
              onClick={(e) => { e.stopPropagation(); next(); }}
            >
              <ChevronRight size={26} />
            </motion.button>

            {/* Dots */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
              {images.map((_, i) => (
                <button
                  key={i}
                  onClick={(e) => { e.stopPropagation(); setLightbox(i); }}
                  className="w-2 h-2 rounded-full transition-all duration-200"
                  style={{ background: i === lightbox ? "#fff" : "rgba(255,255,255,0.3)", width: i === lightbox ? 24 : 8 }}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
