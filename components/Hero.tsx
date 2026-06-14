import { config } from "@/config/business";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-105"
        style={{ backgroundImage: `url('${config.hero.image}')` }}
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto">
        <p className="text-sm sm:text-base uppercase tracking-[0.25em] text-white/70 mb-4 font-medium">
          {config.nameEn}
        </p>
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
          {config.name}
        </h1>
        <p className="text-lg sm:text-xl text-white/85 mb-10 max-w-2xl mx-auto leading-relaxed">
          {config.tagline}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={config.hero.ctaLink}
            className="px-8 py-4 rounded-full text-white font-semibold text-base sm:text-lg shadow-lg hover:opacity-90 transition-opacity"
            style={{ backgroundColor: "var(--primary)" }}
          >
            {config.hero.cta}
          </a>
          <a
            href={config.hero.secondaryCtaLink}
            className="px-8 py-4 rounded-full font-semibold text-base sm:text-lg border-2 border-white/80 text-white hover:bg-white/10 transition-colors"
          >
            {config.hero.secondaryCta}
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 hover:text-white transition-colors animate-bounce"
        aria-label="Scroll down"
      >
        <ChevronDown size={32} />
      </a>
    </section>
  );
}
