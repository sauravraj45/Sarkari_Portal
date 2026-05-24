import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Breadcrumb from "@/components/Breadcrumb";
import SectionCard from "@/components/SectionCard";
import {
  HOME_LATEST_JOBS,
  HOME_RESULTS,
  HOME_ADMIT_CARDS,
  HOME_ANSWER_KEYS,
  HOME_SYLLABUS,
  HOME_ADMISSION,
  STATES,
} from "@/lib/data";
import { MapPin } from "lucide-react";

interface PageProps {
  params: { state: string };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const state = STATES.find((s) => s.value === params.state);
  if (!state) return { title: "State Not Found" };
  
  return {
    title: `${state.label} Government Jobs, Results & Admit Cards 2026 | Sarkari Portal`,
    description: `Find latest ${state.label} government jobs, exam results, admit cards, answer keys. State PSC, Police, Teacher jobs 2026.`,
    alternates: { canonical: `/states/${params.state}` },
  };
}

export default function StatePage({ params }: PageProps) {
  const state = STATES.find((s) => s.value === params.state);
  if (!state || state.value === "all") notFound();

  // Filter items by state (in real app, you'd filter from database)
  const stateJobs = HOME_LATEST_JOBS.slice(0, 8);
  const stateResults = HOME_RESULTS.slice(0, 8);
  const stateAdmitCards = HOME_ADMIT_CARDS.slice(0, 6);
  const stateAnswerKeys = HOME_ANSWER_KEYS.slice(0, 6);

  return (
    <div>
      {/* State Hero */}
      <div className="bg-gradient-to-br from-[#1E3A5F] to-[#0F172A] py-8">
        <div className="max-w-7xl mx-auto px-3 sm:px-4">
          <div className="mb-3">
            <Breadcrumb
              items={[
                { label: "States", href: "/" },
                { label: state.label },
              ]}
            />
          </div>
          <div className="flex items-center gap-3 mb-2">
            <div
              className="flex items-center justify-center rounded-lg font-bold text-white"
              style={{ background: "#2563EB", width: 48, height: 48, fontSize: 20 }}
            >
              <MapPin size={24} />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white">
                {state.label} Sarkari Result
              </h1>
              <p className="text-gray-400 text-sm">
                Government Jobs, Results, Admit Cards & Syllabus
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 mt-4">
            {["All Jobs", "Results", "Admit Cards", "Answer Keys", "Syllabus"].map((tab) => (
              <button
                key={tab}
                className="px-4 py-2 rounded-lg text-sm font-medium bg-white/10 text-white border border-white/20 hover:bg-white/20 transition-colors"
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-3 sm:px-4 py-4">
        {/* Info banner */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg px-4 py-3 mb-4">
          <p className="text-sm text-blue-800">
            <span className="font-semibold">📍 {state.label} Jobs & Updates:</span> This page shows
            all government job notifications, exam results, admit cards, and syllabus specific to{" "}
            {state.label}. Bookmark this page for quick access.
          </p>
        </div>

        {/* Row 1: Latest Jobs + Results */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
          <SectionCard
            title={`${state.label} Latest Jobs`}
            color="#2563EB"
            items={stateJobs}
            viewAllHref={`/jobs?state=${params.state}`}
          />
          <SectionCard
            title={`${state.label} Results`}
            color="#16A34A"
            items={stateResults}
            viewAllHref={`/results?state=${params.state}`}
          />
        </div>

        {/* Row 2: Admit Cards + Answer Keys */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
          <SectionCard
            title={`${state.label} Admit Card`}
            color="#0891B2"
            items={stateAdmitCards}
            viewAllHref={`/admit-card?state=${params.state}`}
          />
          <SectionCard
            title={`${state.label} Answer Key`}
            color="#D97706"
            items={stateAnswerKeys}
            viewAllHref={`/answer-key?state=${params.state}`}
          />
        </div>

        {/* Popular searches for this state */}
        <div className="bg-white rounded-lg border border-gray-200 shadow-card p-4">
          <h2 className="font-bold text-sm text-gray-900 mb-3">
            🔍 Popular Searches in {state.label}
          </h2>
          <div className="flex flex-wrap gap-2">
            {[
              `${state.label} Police`,
              `${state.label} PSC`,
              `${state.label} Teacher Jobs`,
              `${state.label} Clerk Jobs`,
              `${state.label} 10th Pass Jobs`,
              `${state.label} 12th Pass Jobs`,
            ].map((term) => (
              <span
                key={term}
                className="px-3 py-1.5 bg-gray-100 hover:bg-blue-50 hover:text-blue-600 rounded-full text-xs font-medium text-gray-700 cursor-pointer transition-colors"
              >
                {term}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
