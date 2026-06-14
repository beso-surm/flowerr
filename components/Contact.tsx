"use client";
import { motion } from "framer-motion";
import { Phone, Mail, MessageCircle } from "lucide-react";
import { config } from "@/config/business";
import ScrollReveal from "./ScrollReveal";

const channels = [
  {
    label: "ტელეფონი",
    sub: "ყოველდღე 09:00–23:00",
    value: config.contact.phone,
    href: `tel:${config.contact.phoneRaw}`,
    icon: <Phone size={26} />,
    gradient: "linear-gradient(135deg, #1B4332, #2D6A4F)",
  },
  {
    label: "WhatsApp",
    sub: "სწრაფი პასუხი",
    value: "WhatsApp-ზე დაწერა",
    href: `https://wa.me/${config.contact.whatsapp}`,
    icon: <MessageCircle size={26} />,
    gradient: "linear-gradient(135deg, #075E54, #25D366)",
  },
  {
    label: "Email",
    sub: "24 საათის განმავლობაში",
    value: config.contact.email,
    href: `mailto:${config.contact.email}`,
    icon: <Mail size={26} />,
    gradient: "linear-gradient(135deg, #C5221F, #EA4335)",
  },
];

export default function Contact() {
  const { social } = config;

  return (
    <section id="contact" className="py-24 lg:py-32 bg-white overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-14">
          <ScrollReveal>
            <p className="text-sm uppercase tracking-widest font-semibold mb-3" style={{ color: "var(--accent)" }}>
              Get In Touch
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">კონტაქტი</h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-gray-500 max-w-xl mx-auto">
              გვიკავშირდით ნებისმიერ საკითხზე — ყოველთვის მზად ვართ დასახმარებლად.
            </p>
          </ScrollReveal>
        </div>

        {/* Channel cards */}
        <div className="grid sm:grid-cols-3 gap-5 mb-14">
          {channels.map((ch, i) => (
            <ScrollReveal key={ch.label} delay={i * 0.1}>
              <motion.a
                href={ch.href}
                target={ch.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                whileHover={{ y: -6, boxShadow: "0 24px 48px rgba(0,0,0,0.10)" }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 350, damping: 25 }}
                className="flex flex-col items-center text-center p-8 rounded-3xl border bg-white block"
                style={{ borderColor: "var(--border)" }}
              >
                <motion.div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-white mb-5 shadow-lg"
                  style={{ background: ch.gradient }}
                  whileHover={{ rotate: [0, -8, 8, 0] }}
                  transition={{ duration: 0.4 }}
                >
                  {ch.icon}
                </motion.div>
                <p className="font-bold text-gray-900 text-lg mb-1">{ch.label}</p>
                <p className="text-xs text-gray-400 mb-2">{ch.sub}</p>
                <p className="text-sm font-medium" style={{ color: "var(--primary)" }}>{ch.value}</p>
              </motion.a>
            </ScrollReveal>
          ))}
        </div>

        {/* Social & divider */}
        <ScrollReveal delay={0.1}>
          <div className="text-center">
            <div className="flex items-center gap-4 mb-6">
              <div className="flex-1 h-px" style={{ background: "var(--border)" }} />
              <p className="text-xs uppercase tracking-widest text-gray-400">გამოგვყევით</p>
              <div className="flex-1 h-px" style={{ background: "var(--border)" }} />
            </div>

            <div className="flex justify-center gap-4">
              {social.facebook && (
                <motion.a
                  href={social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -4, scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-lg"
                  style={{ background: "linear-gradient(135deg, #1565C0, #1877F2)" }}
                  aria-label="Facebook"
                >
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                    <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                  </svg>
                </motion.a>
              )}
              {social.instagram && (
                <motion.a
                  href={social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -4, scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-lg"
                  style={{ background: "linear-gradient(135deg, #F09433, #E6683C, #DC2743, #CC2366, #BC1888)" }}
                  aria-label="Instagram"
                >
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                    <circle cx="12" cy="12" r="4"/>
                    <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
                  </svg>
                </motion.a>
              )}
              {social.tiktok && (
                <motion.a
                  href={social.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -4, scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-lg bg-black"
                  aria-label="TikTok"
                >
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.34 6.34 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V9.43a8.16 8.16 0 004.78 1.52V7.5a4.85 4.85 0 01-1.01-.81z"/>
                  </svg>
                </motion.a>
              )}
            </div>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
