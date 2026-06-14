import { config } from "@/config/business";
import { MapPin, Clock, ExternalLink } from "lucide-react";

export default function MapSection() {
  return (
    <section id="map" className="py-20 lg:py-28" style={{ backgroundColor: "var(--background, #FAFAF7)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p
            className="text-sm uppercase tracking-widest font-semibold mb-3"
            style={{ color: "var(--accent)" }}
          >
            Find Us
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            ადგილმდებარეობა
          </h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 items-start">
          {/* Info cards */}
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                style={{ backgroundColor: "var(--primary)", color: "#fff" }}
              >
                <MapPin size={20} />
              </div>
              <h3 className="font-bold text-gray-900 mb-1">მისამართი</h3>
              <p className="text-gray-600 text-sm">{config.contact.address}</p>
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(config.contact.addressEn)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1 text-sm font-medium hover:opacity-70 transition-opacity"
                style={{ color: "var(--primary)" }}
              >
                Google Maps-ში გახსნა <ExternalLink size={13} />
              </a>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                style={{ backgroundColor: "var(--primary)", color: "#fff" }}
              >
                <Clock size={20} />
              </div>
              <h3 className="font-bold text-gray-900 mb-3">სამუშაო საათები</h3>
              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex justify-between">
                  <span>ორშ–პარ</span>
                  <span className="font-medium">{config.hours.weekdays}</span>
                </div>
                <div className="flex justify-between">
                  <span>შაბ–კვი</span>
                  <span className="font-medium">{config.hours.weekend}</span>
                </div>
                {config.hours.note && (
                  <p className="text-xs text-gray-400 pt-1">{config.hours.note}</p>
                )}
              </div>
            </div>
          </div>

          {/* Map embed */}
          <div className="lg:col-span-2 rounded-3xl overflow-hidden shadow-lg aspect-video lg:aspect-auto lg:h-96">
            <iframe
              src={config.mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Business location"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
