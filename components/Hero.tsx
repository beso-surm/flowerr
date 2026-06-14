"use client";
import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown, Star } from "lucide-react";
import { config } from "@/config/business";

const floatingBadges = [
  { text: "4.9 ★  Google", sub: "200+ შეფასება",  x: "8%",  y: "28%", delay: 0.8  },
  { text: "ყოველდღე ღია", sub: "09:00 – 23:00",  x: "78%", y: "22%", delay: 1.1  },
  { text: "🌿 ახალი პროდუქტი", sub: "Farm to Cup", x: "72%", y: "68%", delay: 1.4  },
];

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end start"] });
  const bgY   = useTransform(scrollYProgress, [0, 1], ["0%",   "30%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%",   "15%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const sentence  = config.tagline.split(" ");

  return (
    <section ref={containerRef} className="relative h-screen min-h-[640px] overflow-hidden flex items-center justify-center">
      {/* Parallax bg */}
      <motion.div
        className="absolute inset-0 scale-110"
        style={{ y: bgY }}
      >
        <img
          src={config.hero.image}
          alt="hero"
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Gradient layers */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/30 to-black/80" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-transparent" />

      {/* Floating badges */}
      {floatingBadges.map((b, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0.7, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: b.delay, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="absolute hidden lg:block float-anim z-10 cursor-default select-none"
          style={{ left: b.x, top: b.y, animationDelay: `${i * 0.8}s` }}
        >
          <div className="bg-white/15 backdrop-blur-md border border-white/25 rounded-2xl px-4 py-2.5 shadow-xl">
            <p className="text-white text-sm font-semibold">{b.text}</p>
            <p className="text-white/60 text-xs">{b.sub}</p>
          </div>
        </motion.div>
      ))}

      {/* Main content */}
      <motion.div
        style={{ y: textY, opacity }}
        className="relative z-10 text-center px-4 sm:px-6 max-w-5xl mx-auto"
      >
        {/* Label */}
        <motion.p
          initial={{ opacity: 0, letterSpacing: "0.05em" }}
          animate={{ opacity: 1, letterSpacing: "0.25em" }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-xs sm:text-sm uppercase text-white/60 mb-6 font-medium"
        >
          {config.nameEn} · {config.contact.address}
        </motion.p>

        {/* Animated headline */}
        <h1 className="text-5xl sm:text-7xl lg:text-8xl font-bold text-white mb-6 leading-[1.05]">
          {sentence.map((word, wi) => (
            <motion.span
              key={wi}
              initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ delay: 0.4 + wi * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="inline-block mr-4"
            >
              {word}
            </motion.span>
          ))}
        </h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.7 }}
          className="text-base sm:text-xl text-white/75 mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          {config.taglineEn}
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <motion.a
            href={config.hero.ctaLink}
            whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(45,106,79,0.5)" }}
            whileTap={{ scale: 0.97 }}
            className="px-8 py-4 rounded-full text-white font-semibold text-base sm:text-lg shadow-xl relative overflow-hidden group"
            style={{ background: "linear-gradient(135deg, var(--primary-mid), var(--primary))" }}
          >
            <span className="relative z-10">{config.hero.cta}</span>
            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </motion.a>
          <motion.a
            href={config.hero.secondaryCtaLink}
            whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.15)" }}
            whileTap={{ scale: 0.97 }}
            className="px-8 py-4 rounded-full font-semibold text-base sm:text-lg border-2 border-white/50 text-white backdrop-blur-sm transition-colors"
          >
            {config.hero.secondaryCta}
          </motion.a>
        </motion.div>

        {/* Mini stats row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.8 }}
          className="mt-14 flex items-center justify-center gap-8 sm:gap-16"
        >
          {[
            { val: "4.9", label: "Rating" },
            { val: "2K+", label: "ბედნიერი სტუმარი" },
            { val: "50+", label: "მენიუს პოზიცია" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-2xl sm:text-3xl font-bold text-white">{s.val}</p>
              <p className="text-white/50 text-xs sm:text-sm mt-0.5">{s.label}</p>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/40 hover:text-white/70 transition-colors z-10"
      >
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
          <ChevronDown size={20} />
        </motion.div>
      </motion.a>
    </section>
  );
}
