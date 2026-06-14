import { config } from "@/config/business";
import { Phone, Mail, MessageCircle } from "lucide-react";

export default function Contact() {
  const { contact, social } = config;

  const channels = [
    {
      label: "ტელეფონი",
      labelEn: "Call us",
      value: contact.phone,
      href: `tel:${contact.phoneRaw}`,
      icon: <Phone size={24} />,
      color: "#2D6A4F",
    },
    {
      label: "WhatsApp",
      labelEn: "Message us",
      value: "WhatsApp-ზე დაწერა",
      href: `https://wa.me/${contact.whatsapp}`,
      icon: <MessageCircle size={24} />,
      color: "#25D366",
    },
    {
      label: "Email",
      labelEn: "Email us",
      value: contact.email,
      href: `mailto:${contact.email}`,
      icon: <Mail size={24} />,
      color: "#EA4335",
    },
  ];

  return (
    <section id="contact" className="py-20 lg:py-28 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <p
            className="text-sm uppercase tracking-widest font-semibold mb-3"
            style={{ color: "var(--accent)" }}
          >
            Get In Touch
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">კონტაქტი</h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            გვიკავშირდით ნებისმიერ საკითხზე — ყოველთვის მზად ვართ დასახმარებლად.
          </p>
        </div>

        {/* Channel cards */}
        <div className="grid sm:grid-cols-3 gap-5 mb-12">
          {channels.map((ch) => (
            <a
              key={ch.label}
              href={ch.href}
              target={ch.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="group flex flex-col items-center text-center p-8 rounded-3xl border border-gray-100 hover:border-transparent hover:shadow-xl transition-all duration-300"
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform"
                style={{ backgroundColor: ch.color }}
              >
                {ch.icon}
              </div>
              <p className="text-xs uppercase tracking-widest text-gray-400 mb-1">{ch.labelEn}</p>
              <p className="font-semibold text-gray-800 text-sm">{ch.value}</p>
            </a>
          ))}
        </div>

        {/* Social */}
        <div className="text-center">
          <p className="text-sm text-gray-400 mb-5 uppercase tracking-widest">გამოგვყევით</p>
          <div className="flex justify-center gap-4">
            {social.facebook && (
              <a
                href={social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-2xl bg-[#1877F2] flex items-center justify-center text-white hover:opacity-80 transition-opacity"
                aria-label="Facebook"
              >
                {/* Facebook icon */}
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                  <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                </svg>
              </a>
            )}
            {social.instagram && (
              <a
                href={social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-2xl flex items-center justify-center text-white hover:opacity-80 transition-opacity"
                style={{ background: "linear-gradient(135deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)" }}
                aria-label="Instagram"
              >
                {/* Instagram icon */}
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <circle cx="12" cy="12" r="4"/>
                  <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
                </svg>
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
