"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { config } from "@/config/business";

const links = [
  { href: "#about",    label: "ჩვენ შესახებ" },
  { href: "#services", label: "მენიუ" },
  { href: "#gallery",  label: "გალერეა" },
  { href: "#reviews",  label: "შეფასებები" },
  { href: "#contact",  label: "კონტაქტი" },
];

export default function Navbar() {
  const [open,    setOpen]    = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active,  setActive]  = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      const sections = links.map((l) => l.href.slice(1));
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY + 120 >= el.offsetTop) { setActive(id); break; }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navBg  = scrolled ? "bg-white/90 backdrop-blur-xl shadow-[0_1px_0_rgba(0,0,0,0.06)]" : "bg-transparent";
  const textCol = scrolled ? "#1A1A1A" : "#fff";

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${navBg}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 md:h-20">

        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <span
            className="text-xl md:text-2xl font-bold tracking-tight transition-colors"
            style={{ color: textCol }}
          >
            {config.name}
          </span>
          <span
            className="hidden sm:block text-xs font-medium uppercase tracking-widest transition-colors"
            style={{ color: scrolled ? "var(--primary-light)" : "rgba(255,255,255,0.6)" }}
          >
            {config.nameEn}
          </span>
        </a>

        {/* Desktop links */}
        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => {
            const isActive = active === l.href.slice(1);
            return (
              <a
                key={l.href}
                href={l.href}
                className="relative px-4 py-2 text-sm font-medium rounded-full transition-colors"
                style={{ color: scrolled ? (isActive ? "var(--primary)" : "#4B5563") : "rgba(255,255,255,0.85)" }}
              >
                {l.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-indicator"
                    className="absolute inset-0 rounded-full"
                    style={{ backgroundColor: scrolled ? "var(--primary-pale)" : "rgba(255,255,255,0.12)" }}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* CTA */}
        <motion.a
          href={`tel:${config.contact.phoneRaw}`}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          className="hidden md:flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white shadow-lg"
          style={{ background: "linear-gradient(135deg, var(--primary-mid), var(--primary))" }}
        >
          <Phone size={14} />
          {config.contact.phone}
        </motion.a>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 rounded-xl transition-colors"
          style={{ color: textCol }}
          aria-label="Toggle menu"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={open ? "x" : "menu"}
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              {open ? <X size={24} /> : <Menu size={24} />}
            </motion.div>
          </AnimatePresence>
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden bg-white/95 backdrop-blur-xl border-t border-gray-100 overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1">
              {links.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-center py-3 px-4 text-gray-700 font-medium rounded-xl hover:bg-gray-50 transition-colors"
                >
                  {l.label}
                </motion.a>
              ))}
              <a
                href={`tel:${config.contact.phoneRaw}`}
                className="mt-2 flex items-center justify-center gap-2 w-full py-3 rounded-xl text-white font-semibold"
                style={{ background: "linear-gradient(135deg, var(--primary-mid), var(--primary))" }}
              >
                <Phone size={16} />
                {config.contact.phone}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
