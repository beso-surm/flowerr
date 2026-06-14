"use client";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const reviews = [
  {
    name: "ნინო ბერიძე",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&q=80",
    rating: 5,
    date: "2 კვირა წინ",
    text: "საოცარი კაფე! ყავა ნამდვილად პრემიუმ ხარისხის, ინტერიერი ძალიან ლამაზია. ყოველ ჯერზე მოდი და სიამოვნება მიღებ. ახალი საყვარელი ადგილი გახდა!",
    source: "Google",
  },
  {
    name: "გიორგი კვარაცხელია",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&q=80",
    rating: 5,
    date: "1 თვე წინ",
    text: "ყველაზე გემრიელი კაპუჩინო, რაც ოდესმე გამისინჯავს! პერსონალი ძალიან მეგობრულია. ხაჭაპური — ეს საერთოდ სხვა დონეა. რეკომენდაციას ვუწევ ყველას!",
    source: "Google",
  },
  {
    name: "მარიამ ჯოხაძე",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&q=80",
    rating: 5,
    date: "3 კვირა წინ",
    text: "სოციალური ქსელიდან მოვედი და ნანობ რომ ადრე არ ვიცოდი. ბელგიური ვაფელი ნუტელათი — ეს სრულყოფილებაა! ავტომობილი ეზოში დგება, ახლოს ავტობუსი.",
    source: "Facebook",
  },
  {
    name: "დავით შენგელია",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&q=80",
    rating: 5,
    date: "2 თვე წინ",
    text: "ოჯახთან ერთად ვსტუმრობთ ყოველ კვირა. ბავშვები ძალიან უყვართ ნაყინი ყავა, ჩვენ კი ყავა ხაჭაპურით. ფასები გონივრული, ხარისხი — სუპერ!",
    source: "Google",
  },
];

export default function Testimonials() {
  const [idx, setIdx] = useState(0);
  const [dir, setDir] = useState(1);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const go = (newIdx: number, newDir: number) => {
    setDir(newDir);
    setIdx(newIdx);
  };

  useEffect(() => {
    timer.current = setTimeout(() => go((idx + 1) % reviews.length, 1), 6000);
    return () => clearTimeout(timer.current);
  }, [idx]);

  const variants = {
    enter: (d: number) => ({ x: d > 0 ? 100 : -100, opacity: 0, scale: 0.95 }),
    center: { x: 0, opacity: 1, scale: 1 },
    exit:  (d: number) => ({ x: d > 0 ? -100 : 100, opacity: 0, scale: 0.95 }),
  };

  return (
    <section id="reviews" className="py-24 lg:py-32 overflow-hidden" style={{ background: "var(--primary)" }}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <ScrollReveal className="text-center mb-14">
          <p className="text-sm uppercase tracking-widest font-semibold mb-3" style={{ color: "var(--accent-light)" }}>
            Customer Love
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            ჩვენი სტუმრები ამბობენ
          </h2>
        </ScrollReveal>

        {/* Carousel */}
        <div className="relative">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={idx}
              custom={dir}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 sm:p-12 border border-white/20"
            >
              <div className="flex flex-col sm:flex-row sm:items-start gap-6">
                {/* Quote icon */}
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center" style={{ backgroundColor: "var(--accent)" }}>
                    <Quote size={26} className="text-white" />
                  </div>
                </div>
                <div className="flex-1">
                  {/* Stars */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(reviews[idx].rating)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: i * 0.07 }}
                      >
                        <Star size={18} fill="var(--accent-light)" className="text-[var(--accent-light)]" />
                      </motion.div>
                    ))}
                  </div>
                  <p className="text-white/90 text-base sm:text-lg leading-relaxed mb-6 italic">
                    &ldquo;{reviews[idx].text}&rdquo;
                  </p>
                  <div className="flex items-center gap-3">
                    <img
                      src={reviews[idx].avatar}
                      alt={reviews[idx].name}
                      className="w-11 h-11 rounded-full object-cover border-2 border-white/30"
                    />
                    <div>
                      <p className="text-white font-semibold">{reviews[idx].name}</p>
                      <p className="text-white/50 text-sm">{reviews[idx].source} · {reviews[idx].date}</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center justify-between mt-8">
            <div className="flex gap-2">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => go(i, i > idx ? 1 : -1)}
                  className="rounded-full transition-all duration-300"
                  style={{
                    background: i === idx ? "var(--accent)" : "rgba(255,255,255,0.25)",
                    width: i === idx ? 32 : 8,
                    height: 8,
                  }}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <motion.button
                whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                onClick={() => go((idx - 1 + reviews.length) % reviews.length, -1)}
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
              >
                <ChevronLeft size={20} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                onClick={() => go((idx + 1) % reviews.length, 1)}
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
              >
                <ChevronRight size={20} />
              </motion.button>
            </div>
          </div>
        </div>

        {/* Google badge */}
        <ScrollReveal delay={0.2} className="mt-12 text-center">
          <a
            href="#"
            className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 border border-white/20 rounded-full px-5 py-2.5 text-white text-sm font-medium transition-colors"
          >
            <Star size={14} fill="var(--accent-light)" className="text-[var(--accent-light)]" />
            4.9 · 200+ შეფასება Google-ზე
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
}
