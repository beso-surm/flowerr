"use client";
import { motion } from "framer-motion";
import { config } from "@/config/business";

const links = [
  { href: "#about",    label: "ჩვენ შესახებ" },
  { href: "#services", label: "მენიუ" },
  { href: "#gallery",  label: "გალერეა" },
  { href: "#reviews",  label: "შეფასებები" },
  { href: "#contact",  label: "კონტაქტი" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden" style={{ background: "#0A1A0F" }}>
      {/* Decorative circles */}
      <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full opacity-5" style={{ background: "var(--primary-light)" }} />
      <div className="absolute -bottom-16 -left-16 w-56 h-56 rounded-full opacity-5" style={{ background: "var(--accent)" }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 mb-12">

          {/* Brand */}
          <div>
            <p className="text-2xl font-bold text-white mb-2">{config.name}</p>
            <p className="text-white/40 text-sm mb-4">{config.nameEn}</p>
            <p className="text-white/60 text-sm leading-relaxed">{config.tagline}</p>
          </div>

          {/* Links */}
          <div>
            <p className="text-white/40 text-xs uppercase tracking-widest mb-4">გვერდები</p>
            <ul className="space-y-2">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-white/60 hover:text-white text-sm transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-white/40 text-xs uppercase tracking-widest mb-4">კონტაქტი</p>
            <ul className="space-y-2 text-sm text-white/60">
              <li>
                <a href={`tel:${config.contact.phoneRaw}`} className="hover:text-white transition-colors">
                  {config.contact.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${config.contact.email}`} className="hover:text-white transition-colors">
                  {config.contact.email}
                </a>
              </li>
              <li>{config.contact.address}</li>
            </ul>

            <div className="flex gap-3 mt-5">
              {config.social.facebook && (
                <motion.a
                  href={config.social.facebook} target="_blank" rel="noopener noreferrer"
                  whileHover={{ scale: 1.15, y: -2 }} whileTap={{ scale: 0.9 }}
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-white/70 hover:text-white border border-white/10 hover:border-white/30 transition-colors"
                  aria-label="Facebook"
                >
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                    <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                  </svg>
                </motion.a>
              )}
              {config.social.instagram && (
                <motion.a
                  href={config.social.instagram} target="_blank" rel="noopener noreferrer"
                  whileHover={{ scale: 1.15, y: -2 }} whileTap={{ scale: 0.9 }}
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-white/70 hover:text-white border border-white/10 hover:border-white/30 transition-colors"
                  aria-label="Instagram"
                >
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                    <circle cx="12" cy="12" r="4"/>
                    <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
                  </svg>
                </motion.a>
              )}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/30">
          <p>© {year} {config.name} · {config.nameEn}. ყველა უფლება დაცულია.</p>
          <p>Georgia 🇬🇪</p>
        </div>
      </div>
    </footer>
  );
}
