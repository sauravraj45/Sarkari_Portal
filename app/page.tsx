import type { Metadata } from "next";
import SearchSection from "@/components/SearchSection";
import CategoryButtons from "@/components/CategoryButtons";
import ImportantLinksCard from "@/components/ImportantLinksCard";
import SectionCard from "@/components/SectionCard";
import {
  HOME_LATEST_JOBS,
  HOME_RESULTS,
  HOME_ADMIT_CARDS,
  HOME_ANSWER_KEYS,
  HOME_SYLLABUS,
  HOME_ADMISSION,
} from "@/lib/data";

export const metadata: Metadata = {
  title: "Sarkari Portal – Government Jobs, Results & Admit Cards 2026",
  description:
    "Find latest government jobs 2026, exam results, admit cards, answer keys, syllabus. SSC, UPSC, Railway, Banking, State PSC, Defence jobs.",
  alternates: { canonical: "https://sarkarportal.in" },
};

export default function HomePage() {
  return (
    <>
      {/* Search section */}
      <SearchSection />

      {/* Category pills */}
      <CategoryButtons />

      {/* Important Links quick-access */}
      <ImportantLinksCard />

      {/* Main content – Sarkari Result style two-column sections */}
      <div className="max-w-7xl mx-auto px-3 sm:px-4 py-4">
        {/* Row 1: Latest Jobs + Results */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
          <SectionCard
            title="Latest Jobs"
            color="#2563EB"
            items={HOME_LATEST_JOBS}
            viewAllHref="/jobs"
          />
          <SectionCard
            title="Results"
            color="#16A34A"
            items={HOME_RESULTS}
            viewAllHref="/results"
          />
        </div>

        {/* Row 2: Admit Cards + Answer Keys */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
          <SectionCard
            title="Admit Card"
            color="#0891B2"
            items={HOME_ADMIT_CARDS}
            viewAllHref="/admit-card"
          />
          <SectionCard
            title="Answer Key"
            color="#D97706"
            items={HOME_ANSWER_KEYS}
            viewAllHref="/answer-key"
          />
        </div>

        {/* Row 3: Syllabus + Admission */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
          <SectionCard
            title="Syllabus"
            color="#7C3AED"
            items={HOME_SYLLABUS}
            viewAllHref="/syllabus"
          />
          <SectionCard
            title="Admission"
            color="#DC2626"
            items={HOME_ADMISSION}
            viewAllHref="/admission"
          />
        </div>

        {/* Info bar */}
        <div className="mt-4 bg-blue-50 border border-blue-200 rounded-lg px-4 py-3">
          <p className="text-xs text-blue-700">
            <span className="font-semibold">⚠️ Disclaimer:</span> This website is not affiliated with
            any government agency. All information is provided for informational purposes only. Always
            verify details from the official government website before applying.
          </p>
        </div>
      </div>
    </>
  );
}
