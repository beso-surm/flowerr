import { config } from "@/config/business";
import { Heart } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer style={{ backgroundColor: "#0F1F17" }} className="text-white/70 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-white text-lg font-bold">{config.name}</p>
            <p className="text-sm mt-1">{config.contact.address}</p>
          </div>
          <div className="text-sm text-center sm:text-right">
            <p>{config.contact.phone}</p>
            <p className="mt-1 flex items-center justify-center sm:justify-end gap-1">
              © {year} {config.nameEn} · Made with <Heart size={13} className="text-red-400 fill-red-400" />
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
