"use client";
import { motion } from "framer-motion";
import { MapPin, Clock, ExternalLink, Phone } from "lucide-react";
import { config } from "@/config/business";
import ScrollReveal from "./ScrollReveal";

const days = [
  { day: "ორშ – პარ", time: config.hours.weekdays },
  { day: "შაბათი",   time: config.hours.weekend },
  { day: "კვირა",    time: config.hours.note ?? config.hours.weekend },
];

export default function MapSection() {
  return (
    <section id="map" className="py-24 lg:py-32 overflow-hidden" style={{ background: "var(--bg)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-14">
          <ScrollReveal>
            <p className="text-sm uppercase tracking-widest font-semibold mb-3" style={{ color: "var(--accent)" }}>
              Find Us
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">ადგილმდებარეობა</h2>
          </ScrollReveal>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 items-start">

          {/* Info panel */}
          <div className="lg:col-span-2 space-y-4">

            {/* Address card */}
            <ScrollReveal direction="left">
              <motion.div
                whileHover={{ y: -3 }}
                transition={{ type: "spring", stiffness: 400 }}
                className="bg-white rounded-3xl p-6 shadow-sm border"
                style={{ borderColor: "var(--border)" }}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center text-white mb-4"
                  style={{ background: "linear-gradient(135deg, var(--primary-mid), var(--primary))" }}
                >
                  <MapPin size={20} />
                </div>
                <h3 className="font-bold text-gray-900 mb-1">მისამართი</h3>
                <p className="text-gray-500 text-sm mb-3">{config.contact.address}</p>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(config.contact.addressEn)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold transition-opacity hover:opacity-70"
                  style={{ color: "var(--primary)" }}
                >
                  Google Maps-ში გახსნა <ExternalLink size={13} />
                </a>
              </motion.div>
            </ScrollReveal>

            {/* Hours card */}
            <ScrollReveal direction="left" delay={0.1}>
              <motion.div
                whileHover={{ y: -3 }}
                transition={{ type: "spring", stiffness: 400 }}
                className="bg-white rounded-3xl p-6 shadow-sm border"
                style={{ borderColor: "var(--border)" }}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center text-white mb-4"
                  style={{ background: "linear-gradient(135deg, var(--primary-mid), var(--primary))" }}
                >
                  <Clock size={20} />
                </div>
                <h3 className="font-bold text-gray-900 mb-4">სამუშაო საათები</h3>
                <div className="space-y-3">
                  {days.map((d, i) => (
                    <motion.div
                      key={d.day}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 + i * 0.08 }}
                      className="flex justify-between items-center py-2 border-b last:border-0"
                      style={{ borderColor: "var(--border)" }}
                    >
                      <span className="text-sm text-gray-500">{d.day}</span>
                      <span
                        className="text-sm font-semibold px-3 py-1 rounded-full"
                        style={{ background: "var(--primary-pale)", color: "var(--primary)" }}
                      >
                        {d.time}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </ScrollReveal>

            {/* Phone card */}
            <ScrollReveal direction="left" delay={0.2}>
              <motion.a
                href={`tel:${config.contact.phoneRaw}`}
                whileHover={{ y: -3, scale: 1.01 }}
                transition={{ type: "spring", stiffness: 400 }}
                className="bg-white rounded-3xl p-5 shadow-sm border flex items-center gap-4 group block"
                style={{ borderColor: "var(--border)" }}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center text-white flex-shrink-0 pulse-ring"
                  style={{ background: "linear-gradient(135deg, var(--primary-mid), var(--primary))" }}
                >
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-xs text-gray-400">დარეკეთ ახლა</p>
                  <p className="font-bold text-gray-900 group-hover:text-[var(--primary)] transition-colors">{config.contact.phone}</p>
                </div>
              </motion.a>
            </ScrollReveal>
          </div>

          {/* Map */}
          <ScrollReveal delay={0.15} className="lg:col-span-3">
            <div className="rounded-3xl overflow-hidden shadow-xl border" style={{ borderColor: "var(--border)" }}>
              <div className="aspect-video lg:aspect-auto lg:h-[420px]">
                <iframe
                  src={config.mapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Location map"
                />
              </div>
            </div>
          </ScrollReveal>

        </div>
      </div>
    </section>
  );
}
