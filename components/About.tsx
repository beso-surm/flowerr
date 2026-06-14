"use client";
import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Coffee, Heart, Star, Award } from "lucide-react";
import { config } from "@/config/business";
import ScrollReveal from "./ScrollReveal";

const iconMap: Record<string, React.ReactNode> = {
  coffee: <Coffee size={22} />,
  heart:  <Heart size={22} />,
  star:   <Star size={22} />,
  award:  <Award size={22} />,
};

function CountUp({ end, suffix = "" }: { end: number; suffix?: string }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = end / 60;
    const timer = setInterval(() => {
      start += step;
      if (start >= end) { setVal(end); clearInterval(timer); }
      else setVal(Math.floor(start));
    }, 20);
    return () => clearInterval(timer);
  }, [inView, end]);

  return <span ref={ref}>{val}{suffix}</span>;
}

const stats = [
  { end: 2000, suffix: "+", label: "სტუმარი" },
  { end: 8,    suffix: "",  label: "წელი გამოცდილება" },
  { end: 50,   suffix: "+", label: "მენიუს პოზიცია" },
  { end: 99,   suffix: "%", label: "კმაყოფილება" },
];

export default function About() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Top grid */}
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">

          {/* Image column */}
          <ScrollReveal direction="left">
            <div className="relative">
              {/* Main image */}
              <div className="relative rounded-[2rem] overflow-hidden shadow-2xl aspect-[4/3]">
                <img src={config.about.image} alt="about" className="w-full h-full object-cover" />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent" />
              </div>

              {/* Floating badge — rating */}
              <motion.div
                initial={{ scale: 0, rotate: -12 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, type: "spring", stiffness: 200 }}
                className="absolute -bottom-5 -right-4 sm:-right-6 bg-white rounded-2xl shadow-2xl p-4 flex items-center gap-3"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-white flex-shrink-0"
                  style={{ background: "linear-gradient(135deg, var(--accent), #B8860B)" }}
                >
                  <Star size={20} fill="white" />
                </div>
                <div>
                  <p className="text-2xl font-bold leading-none" style={{ color: "var(--primary)" }}>4.9</p>
                  <p className="text-xs text-gray-400 mt-0.5">Google Reviews</p>
                </div>
              </motion.div>

              {/* Floating badge — years */}
              <motion.div
                initial={{ scale: 0, rotate: 12 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6, type: "spring", stiffness: 200 }}
                className="absolute -top-5 -left-4 sm:-left-6 bg-white rounded-2xl shadow-2xl p-4 text-center"
              >
                <p className="text-3xl font-bold" style={{ color: "var(--primary)" }}>8</p>
                <p className="text-xs text-gray-400">წელი ბაზარზე</p>
              </motion.div>

              {/* Decorative dots */}
              <div className="absolute -z-10 -bottom-8 -left-8 w-40 h-40 opacity-30"
                style={{ backgroundImage: "radial-gradient(var(--primary-light) 1.5px, transparent 1.5px)", backgroundSize: "16px 16px" }}
              />
            </div>
          </ScrollReveal>

          {/* Text column */}
          <div>
            <ScrollReveal delay={0.1}>
              <p className="text-sm uppercase tracking-widest font-semibold mb-3" style={{ color: "var(--accent)" }}>
                {config.about.titleEn}
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 leading-tight" style={{ color: "var(--text)" }}>
                {config.about.title}
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.3}>
              <p className="text-gray-500 text-base sm:text-lg leading-relaxed mb-8">
                {config.about.body}
              </p>
            </ScrollReveal>

            {/* Highlights */}
            <div className="grid grid-cols-3 gap-3">
              {config.about.highlights.map((h, i) => (
                <ScrollReveal key={h.label} delay={0.4 + i * 0.1}>
                  <motion.div
                    whileHover={{ y: -4, boxShadow: "0 12px 32px rgba(0,0,0,0.08)" }}
                    transition={{ type: "spring", stiffness: 400 }}
                    className="flex flex-col items-center text-center p-4 rounded-2xl border cursor-default"
                    style={{ background: "var(--bg)", borderColor: "var(--border)" }}
                  >
                    <div className="mb-2" style={{ color: "var(--primary)" }}>
                      {iconMap[h.icon] ?? <Star size={22} />}
                    </div>
                    <p className="text-xs sm:text-sm font-medium text-gray-700">{h.label}</p>
                  </motion.div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <ScrollReveal delay={0.1} className="mt-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px rounded-3xl overflow-hidden border" style={{ borderColor: "var(--border)" }}>
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                whileHover={{ backgroundColor: "var(--primary-pale)" }}
                transition={{ duration: 0.2 }}
                className="flex flex-col items-center justify-center py-8 px-4 bg-white text-center"
              >
                <p className="text-3xl sm:text-4xl font-bold mb-1" style={{ color: "var(--primary)" }}>
                  <CountUp end={s.end} suffix={s.suffix} />
                </p>
                <p className="text-gray-500 text-xs sm:text-sm">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
