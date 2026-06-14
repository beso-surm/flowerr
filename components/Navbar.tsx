"use client";
import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import { config } from "@/config/business";

const links = [
  { href: "#about",    label: "ჩვენ შესახებ" },
  { href: "#services", label: "მენიუ" },
  { href: "#gallery",  label: "გალერეა" },
  { href: "#map",      label: "ადგილმდებარეობა" },
  { href: "#contact",  label: "კონტაქტი" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/95 backdrop-blur-md shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 md:h-20">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2">
          <span
            className="text-xl md:text-2xl font-bold tracking-tight"
            style={{ color: scrolled ? "var(--primary)" : "#fff" }}
          >
            {config.name}
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`text-sm font-medium transition-colors hover:opacity-70 ${
                scrolled ? "text-gray-700" : "text-white/90"
              }`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <a
          href={`tel:${config.contact.phoneRaw}`}
          className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold text-white transition-opacity hover:opacity-90"
          style={{ backgroundColor: "var(--primary)" }}
        >
          <Phone size={15} />
          {config.contact.phone}
        </a>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className={`md:hidden p-2 rounded-lg transition-colors ${
            scrolled ? "text-gray-700" : "text-white"
          }`}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 pb-4 space-y-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block py-3 text-gray-700 font-medium border-b border-gray-50 last:border-0"
            >
              {l.label}
            </a>
          ))}
          <a
            href={`tel:${config.contact.phoneRaw}`}
            className="mt-3 flex items-center justify-center gap-2 w-full py-3 rounded-full text-white font-semibold"
            style={{ backgroundColor: "var(--primary)" }}
          >
            <Phone size={16} />
            {config.contact.phone}
          </a>
        </div>
      )}
    </header>
  );
}
