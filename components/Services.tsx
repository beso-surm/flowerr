import { config } from "@/config/business";

export default function Services() {
  return (
    <section id="services" className="py-20 lg:py-28" style={{ backgroundColor: "var(--background, #FAFAF7)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <p
            className="text-sm uppercase tracking-widest font-semibold mb-3"
            style={{ color: "var(--accent)" }}
          >
            {config.services.subtitleEn}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            {config.services.title}
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">{config.services.subtitle}</p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {config.services.items.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {item.badge && (
                  <span
                    className="absolute top-3 left-3 text-xs font-bold text-white px-3 py-1 rounded-full"
                    style={{ backgroundColor: "var(--accent)" }}
                  >
                    {item.badge}
                  </span>
                )}
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="text-lg font-bold text-gray-900">{item.name}</h3>
                  <span
                    className="text-lg font-bold whitespace-nowrap"
                    style={{ color: "var(--primary)" }}
                  >
                    {item.price}
                  </span>
                </div>
                <p className="text-gray-500 text-sm leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-white font-semibold shadow-lg hover:opacity-90 transition-opacity"
            style={{ backgroundColor: "var(--primary)" }}
          >
            დაგვიკავშირდით &rarr;
          </a>
        </div>
      </div>
    </section>
  );
}
