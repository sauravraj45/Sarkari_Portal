"use client";

import Link from "next/link";

const TICKER_ITEMS = [
  "SSC CGL 2026 Notification Released – Apply Now!",
  "Bihar Police Constable 2026 – 21391 Posts – Last Date 30 June 2026",
  "UPSC IAS Prelims Exam on 25 May 2026 – Download Admit Card",
  "Railway ALP / Technician 18799 Posts – Apply Before 28 May 2026",
  "Bihar Board 10th Result 2026 Declared – Check Now",
  "Navy SSC IT Officer Form 2026 – Last Date 10 June 2026",
  "SSC CHSL Tier-I Answer Key 2026 Released – Challenge Before Deadline",
];

export default function TopStrip() {
  return (
    <div
      className="bg-[#0F172A] text-white"
      style={{ height: "20px", fontSize: "11px", lineHeight: "20px", overflow: "hidden" }}
    >
      <div className="max-w-7xl mx-auto px-3 h-full flex items-center gap-3">
        {/* Logo mark */}
        <Link
          href="/"
          className="flex-shrink-0 font-bold text-[#14B8A6] tracking-wide"
          style={{ fontSize: "10px", lineHeight: "20px", letterSpacing: "0.5px" }}
        >
          SARKARI PORTAL
        </Link>
        <span className="text-gray-600 flex-shrink-0">|</span>
        <span
          className="flex-shrink-0 bg-red-600 text-white font-bold rounded"
          style={{ fontSize: "9px", padding: "1px 5px", lineHeight: "14px" }}
        >
          LIVE
        </span>

        {/* Scrolling ticker */}
        <div className="ticker-wrap flex-1 overflow-hidden">
          <span className="ticker-content text-gray-300" style={{ fontSize: "11px" }}>
            {TICKER_ITEMS.join("   •   ")}
          </span>
        </div>
      </div>
    </div>
  );
}
