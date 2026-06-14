import { config } from "@/config/business";
import { Coffee, Heart, Star } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  coffee: <Coffee size={28} />,
  heart:  <Heart size={28} />,
  star:   <Star size={28} />,
};

export default function About() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="relative">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
              <img
                src={config.about.image}
                alt={config.about.title}
                className="w-full h-full object-cover"
              />
            </div>
            {/* Floating badge */}
            <div
              className="absolute -bottom-6 -right-4 sm:-right-6 bg-white rounded-2xl shadow-xl px-6 py-4 flex items-center gap-3"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-white"
                style={{ backgroundColor: "var(--accent)" }}
              >
                <Star size={22} fill="white" />
              </div>
              <div>
                <p className="text-2xl font-bold" style={{ color: "var(--primary)" }}>4.9</p>
                <p className="text-xs text-gray-500 leading-tight">Google Reviews</p>
              </div>
            </div>
          </div>

          {/* Text */}
          <div className="lg:pl-4">
            <p
              className="text-sm uppercase tracking-widest font-semibold mb-3"
              style={{ color: "var(--accent)" }}
            >
              {config.about.titleEn}
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              {config.about.title}
            </h2>
            <p className="text-gray-600 text-base sm:text-lg leading-relaxed mb-10">
              {config.about.body}
            </p>

            {/* Highlights */}
            <div className="grid grid-cols-3 gap-4">
              {config.about.highlights.map((h) => (
                <div
                  key={h.label}
                  className="flex flex-col items-center text-center p-4 rounded-2xl"
                  style={{ backgroundColor: "var(--background, #FAFAF7)" }}
                >
                  <div
                    className="mb-2"
                    style={{ color: "var(--primary)" }}
                  >
                    {iconMap[h.icon] ?? <Star size={28} />}
                  </div>
                  <p className="text-xs sm:text-sm font-medium text-gray-700">{h.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
