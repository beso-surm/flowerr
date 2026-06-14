"use client";
import { useState } from "react";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import { config } from "@/config/business";
import ScrollReveal from "./ScrollReveal";

const categories = ["ყველა", "სასმელი", "საჭმელი", "დესერტი"];
const catMap: Record<string, number[]> = {
  "ყველა":    [],
  "სასმელი":  [1, 2, 3],
  "საჭმელი":  [4],
  "დესერტი":  [5, 6],
};

export default function Services() {
  const [cat, setCat] = useState("ყველა");
  const filtered = cat === "ყველა"
    ? config.services.items
    : config.services.items.filter((item) => catMap[cat]?.includes(item.id));

  return (
    <section id="services" className="py-24 lg:py-32 overflow-hidden" style={{ background: "var(--bg)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-14">
          <ScrollReveal>
            <p className="text-sm uppercase tracking-widest font-semibold mb-3" style={{ color: "var(--accent)" }}>
              {config.services.subtitleEn}
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">{config.services.title}</h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-gray-500 max-w-xl mx-auto">{config.services.subtitle}</p>
          </ScrollReveal>
        </div>

        {/* Filter tabs */}
        <ScrollReveal delay={0.15}>
          <div className="flex justify-center gap-2 flex-wrap mb-12">
            <LayoutGroup id="tabs">
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => setCat(c)}
                  className="relative px-5 py-2 rounded-full text-sm font-medium transition-colors duration-200"
                  style={{ color: cat === c ? "#fff" : "var(--text-muted)" }}
                >
                  {cat === c && (
                    <motion.div
                      layoutId="tab-bg"
                      className="absolute inset-0 rounded-full"
                      style={{ background: "linear-gradient(135deg, var(--primary-mid), var(--primary))" }}
                      transition={{ type: "spring", stiffness: 380, damping: 28 }}
                    />
                  )}
                  <span className="relative z-10">{c}</span>
                </button>
              ))}
            </LayoutGroup>
          </div>
        </ScrollReveal>

        {/* Cards grid */}
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, i) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
              >
                <ServiceCard item={item} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom CTA */}
        <ScrollReveal delay={0.1} className="text-center mt-14">
          <motion.a
            href={`https://wa.me/${config.contact.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(45,106,79,0.35)" }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full text-white font-semibold text-lg shadow-xl"
            style={{ background: "linear-gradient(135deg, var(--primary-mid), var(--primary))" }}
          >
            <span>WhatsApp-ზე შეუკვეთე</span>
            <span className="text-xl">→</span>
          </motion.a>
        </ScrollReveal>
      </div>
    </section>
  );
}

function ServiceCard({ item }: { item: typeof config.services.items[number] }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 350, damping: 25 }}
      className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 group cursor-default"
    >
      {/* Image */}
      <div className="relative aspect-[16/10] overflow-hidden">
        <motion.img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover"
          animate={{ scale: hovered ? 1.08 : 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />
        {/* Image overlay on hover */}
        <motion.div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to top, rgba(27,67,50,0.6), transparent)" }}
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        />
        {item.badge && (
          <motion.span
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="absolute top-3 left-3 text-xs font-bold text-white px-3 py-1 rounded-full"
            style={{ background: "linear-gradient(135deg, var(--accent), #B8860B)" }}
          >
            {item.badge}
          </motion.span>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <div>
            <h3 className="text-lg font-bold text-gray-900">{item.name}</h3>
            <p className="text-xs text-gray-400 mt-0.5">{item.nameEn}</p>
          </div>
          <motion.span
            className="text-xl font-bold whitespace-nowrap"
            animate={{ color: hovered ? "var(--accent)" : "var(--primary)" }}
            transition={{ duration: 0.2 }}
          >
            {item.price}
          </motion.span>
        </div>
        <p className="text-gray-500 text-sm leading-relaxed">{item.description}</p>
      </div>
    </motion.div>
  );
}
