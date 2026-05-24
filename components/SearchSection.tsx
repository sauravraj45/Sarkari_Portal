"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, MapPin, ChevronDown } from "lucide-react";
import { STATES } from "@/lib/data";

export default function SearchSection() {
  const [query, setQuery] = useState("");
  const [selectedState, setSelectedState] = useState("all");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedState !== "all") {
      router.push(`/states/${selectedState}${query ? `?q=${encodeURIComponent(query)}` : ""}`);
    } else if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  const handleStateChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    setSelectedState(val);
    if (val !== "all") {
      router.push(`/states/${val}`);
    }
  };

  return (
    <div className="bg-gradient-to-br from-[#1E3A5F] to-[#0F172A] py-8 sm:py-10">
      <div className="max-w-4xl mx-auto px-4 text-center">
        {/* Heading */}
        <h1 className="text-xl sm:text-2xl font-bold text-white mb-1">
          Government Jobs, Results & Admit Cards
        </h1>
        <p className="text-gray-400 text-sm mb-5">
          Search across 10,000+ govt jobs, results, admit cards, and syllabi
        </p>

        {/* Search form */}
        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-2 max-w-3xl mx-auto">
          {/* Search input */}
          <div className="relative flex-1">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search jobs, results, admit cards, syllabus..."
              className="w-full pl-9 pr-4 py-3 text-sm rounded-lg border border-transparent focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white text-gray-800 placeholder-gray-400"
            />
          </div>

          {/* State dropdown */}
          <div className="relative sm:w-48">
            <MapPin
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
            />
            <select
              value={selectedState}
              onChange={handleStateChange}
              className="w-full pl-8 pr-8 py-3 text-sm rounded-lg border border-transparent focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white text-gray-700 appearance-none cursor-pointer"
            >
              {STATES.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
            <ChevronDown
              size={14}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
            />
          </div>

          {/* Search button */}
          <button
            type="submit"
            className="px-6 py-3 text-sm font-semibold text-white rounded-lg transition-colors flex items-center justify-center gap-2 flex-shrink-0"
            style={{ background: "#2563EB" }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#1D4ED8")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "#2563EB")}
          >
            <Search size={15} />
            Search
          </button>
        </form>

        {/* Popular searches */}
        <div className="mt-4 flex flex-wrap gap-2 justify-center">
          <span className="text-gray-500 text-xs">Popular:</span>
          {[
            { label: "SSC CGL 2026", href: "/jobs/ssc-cgl-2026" },
            { label: "Bihar Police 2026", href: "/jobs/bihar-police-constable-2026" },
            { label: "Railway ALP 2026", href: "/jobs/railway-alp-2026" },
            { label: "UPSC IAS 2026", href: "/jobs/upsc-civil-services-2026" },
            { label: "10th Pass Jobs", href: "/jobs" },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-xs text-blue-300 hover:text-white hover:underline transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
