"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Latest Jobs", href: "/jobs" },
  { label: "Result", href: "/results" },
  { label: "Admit Card", href: "/admit-card" },
  { label: "Answer Key", href: "/answer-key" },
  { label: "Syllabus", href: "/syllabus" },
  { label: "Admission", href: "/admission" },
  { label: "Contact Us", href: "/contact" },
];

export default function MainNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-3 sm:px-4">
        <div className="flex items-center h-12 gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0 mr-2">
            <div
              className="flex items-center justify-center rounded font-extrabold text-white"
              style={{
                background: "linear-gradient(135deg, #2563EB, #14B8A6)",
                width: 32,
                height: 32,
                fontSize: 14,
              }}
            >
              SP
            </div>
            <div>
              <div className="font-extrabold text-[#0F172A] text-sm leading-none">
                Sarkari Portal
              </div>
              <div className="text-[9px] text-gray-400 leading-none mt-0.5">
                Govt Jobs & Exams
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-0.5 flex-1">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 py-2 text-[13px] font-medium rounded transition-colors whitespace-nowrap ${
                  isActive(item.href)
                    ? "text-[#2563EB] bg-blue-50 font-semibold"
                    : "text-gray-700 hover:text-[#2563EB] hover:bg-blue-50"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right side */}
          <div className="hidden md:flex items-center gap-2 ml-auto flex-shrink-0">
            <a
              href="https://t.me/sarkarijobs"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-[12px] font-semibold text-white px-3 py-1.5 rounded"
              style={{ background: "#0088cc" }}
            >
              📢 Join Telegram
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden ml-auto p-2 text-gray-600 hover:text-gray-900"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white">
          <nav className="py-2 px-3">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`block px-3 py-2.5 text-[13px] font-medium rounded mb-0.5 ${
                  isActive(item.href)
                    ? "text-[#2563EB] bg-blue-50 font-semibold"
                    : "text-gray-700 hover:text-[#2563EB] hover:bg-gray-50"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <a
              href="https://t.me/sarkarijobs"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center mt-2 text-[12px] font-semibold text-white px-3 py-2 rounded"
              style={{ background: "#0088cc" }}
            >
              📢 Join Telegram
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
