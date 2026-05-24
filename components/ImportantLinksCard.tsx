import Link from "next/link";
import { IMPORTANT_LINKS_CARDS } from "@/lib/data";
import { ExternalLink } from "lucide-react";

export default function ImportantLinksCard() {
  return (
    <section className="bg-amber-50 border-y border-amber-200 py-3">
      <div className="max-w-7xl mx-auto px-3 sm:px-4">
        {/* Header */}
        <div className="flex items-center gap-2 mb-3">
          <div
            className="w-1 h-5 rounded-sm flex-shrink-0"
            style={{ background: "#F59E0B" }}
          />
          <h2 className="text-sm font-bold text-gray-800 uppercase tracking-wide">
            ⚡ Important Links
          </h2>
          <span className="text-xs text-gray-500 ml-1">
            — Quick access to latest updates
          </span>
        </div>

        {/* Grid of compact cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
          {IMPORTANT_LINKS_CARDS.map((item, i) => (
            <Link
              key={i}
              href={item.slug}
              className="group flex flex-col justify-between bg-white rounded-lg border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all p-2.5"
            >
              <div className="flex items-start gap-1 mb-2">
                {item.isNew && (
                  <span
                    className="flex-shrink-0 text-[8px] font-bold text-white rounded px-1 py-0.5 leading-none mt-0.5"
                    style={{ background: "#16A34A" }}
                  >
                    NEW
                  </span>
                )}
                <p className="text-[11px] font-medium text-gray-700 group-hover:text-[#2563EB] leading-tight line-clamp-3">
                  {item.title}
                </p>
              </div>
              <div>
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#2563EB] hover:underline">
                  View <ExternalLink size={9} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
