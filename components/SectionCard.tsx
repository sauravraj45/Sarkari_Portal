import Link from "next/link";
import { ChevronRight, ArrowRight } from "lucide-react";
import { SectionLink } from "@/lib/data";
import { getLinkHref } from "@/lib/utils";

interface SectionCardProps {
  title: string;
  color: string;
  items: SectionLink[];
  viewAllHref: string;
  maxItems?: number;
}

export default function SectionCard({
  title,
  color,
  items,
  viewAllHref,
  maxItems = 12,
}: SectionCardProps) {
  const displayItems = items.slice(0, maxItems);

  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-card overflow-hidden">
      {/* Header */}
      <div
        className="flex items-center justify-between px-3 py-2.5"
        style={{ borderLeft: `4px solid ${color}`, borderBottom: "1px solid #E2E8F0" }}
      >
        <h2 className="font-bold text-sm text-gray-900 uppercase tracking-wide">
          {title}
        </h2>
        <Link
          href={viewAllHref}
          className="text-[11px] font-semibold flex items-center gap-0.5 hover:underline"
          style={{ color }}
        >
          View All <ArrowRight size={11} />
        </Link>
      </div>

      {/* Links list */}
      <div className="p-1">
        {displayItems.map((item, index) => {
          const href = getLinkHref(item.type, item.slug);
          return (
            <Link
              key={index}
              href={href}
              className="section-link group"
            >
              <ChevronRight
                size={12}
                className="flex-shrink-0 mt-0.5 text-gray-400 group-hover:text-blue-600"
              />
              <span className="link-text flex-1 min-w-0">
                {item.title}
              </span>
              <div className="flex items-center gap-1 flex-shrink-0 ml-1">
                {item.isNew && (
                  <span
                    className="text-[8px] font-bold text-white rounded px-1 py-0.5 leading-none"
                    style={{ background: "#16A34A" }}
                  >
                    NEW
                  </span>
                )}
                {item.isHot && (
                  <span
                    className="text-[8px] font-bold text-white rounded px-1 py-0.5 leading-none"
                    style={{ background: "#DC2626" }}
                  >
                    HOT
                  </span>
                )}
              </div>
            </Link>
          );
        })}
      </div>

      {/* Footer */}
      <div
        className="flex items-center justify-center py-2 border-t border-gray-100"
        style={{ background: "#F8FAFC" }}
      >
        <Link
          href={viewAllHref}
          className="text-xs font-semibold flex items-center gap-1 transition-colors hover:underline"
          style={{ color }}
        >
          More {title} <ArrowRight size={12} />
        </Link>
      </div>
    </div>
  );
}
