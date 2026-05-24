"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense } from "react";

const CATEGORIES = [
  { label: "All", value: "all" },
  { label: "Engineering", value: "engineering" },
  { label: "Banking", value: "banking" },
  { label: "Railway", value: "railway" },
  { label: "Defence", value: "defence" },
  { label: "Teaching", value: "teaching" },
  { label: "Medical", value: "medical" },
  { label: "UPSC", value: "upsc" },
  { label: "SSC", value: "ssc" },
  { label: "State Jobs", value: "state" },
];

function CategoryButtonsInner() {
  const searchParams = useSearchParams();
  const activeCategory = searchParams.get("category") ?? "all";

  return (
    <div className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-3 sm:px-4">
        <div
          className="flex gap-2 py-2.5 overflow-x-auto"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {CATEGORIES.map((cat) => {
            const isActive = cat.value === activeCategory;
            return (
              <Link
                key={cat.value}
                href={cat.value === "all" ? "/jobs" : `/jobs?category=${cat.value}`}
                className={`flex-shrink-0 px-4 py-1.5 rounded-full text-[12.5px] font-medium border transition-colors whitespace-nowrap ${
                  isActive
                    ? "bg-[#2563EB] text-white border-[#2563EB]"
                    : "bg-white text-gray-600 border-gray-300 hover:border-[#2563EB] hover:text-[#2563EB]"
                }`}
              >
                {cat.label}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function CategoryButtons() {
  return (
    <Suspense fallback={<div className="h-11 bg-white border-b border-gray-200" />}>
      <CategoryButtonsInner />
    </Suspense>
  );
}
