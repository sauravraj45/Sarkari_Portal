import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Breadcrumb from "@/components/Breadcrumb";
import ImportantLinksTable from "@/components/ImportantLinksTable";
import { getResultBySlug, formatDate } from "@/lib/data";
import { Calendar, CheckCircle } from "lucide-react";

interface PageProps {
  params: { slug: string };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const result = getResultBySlug(params.slug);
  if (!result) return { title: "Result Not Found" };
  return {
    title: result.metaTitle,
    description: result.metaDescription,
    alternates: { canonical: `/results/${params.slug}` },
  };
}

export default function ResultDetailPage({ params }: PageProps) {
  const result = getResultBySlug(params.slug);
  if (!result) notFound();

  return (
    <div className="max-w-5xl mx-auto px-3 sm:px-4 py-4">
      <div className="mb-3">
        <Breadcrumb items={[{ label: "Results", href: "/results" }, { label: result.title }]} />
      </div>

      {/* Title card */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-card p-4 mb-4">
        <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">{result.title}</h1>
        <div className="flex flex-wrap items-center gap-2 text-xs text-gray-500 mb-3">
          <span className="flex items-center gap-1">
            <Calendar size={12} />
            Result Date: {formatDate(result.resultDate)}
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="text-xs font-semibold text-white px-2.5 py-1 rounded" style={{ background: "#16A34A" }}>
            {result.org}
          </span>
          <span className="text-xs font-semibold text-white px-2.5 py-1 rounded" style={{ background: "#2563EB" }}>
            {result.category}
          </span>
          {result.isNew && (
            <span className="text-xs font-semibold text-white px-2.5 py-1 rounded" style={{ background: "#16A34A" }}>
              NEW
            </span>
          )}
        </div>
      </div>

      {/* Description */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-card p-4 mb-4">
        <h2 className="font-bold text-sm uppercase tracking-wide text-gray-900 mb-3 border-l-4 border-green-600 pl-3">
          📊 Result Information
        </h2>
        <p className="text-sm text-gray-700 leading-relaxed">{result.description}</p>
      </div>

      {/* How to Check */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-card p-4 mb-4">
        <h2 className="font-bold text-sm uppercase tracking-wide text-gray-900 mb-3 border-l-4 border-blue-600 pl-3">
          ✅ How to Check Result
        </h2>
        <ol className="space-y-2">
          {result.howToCheck.map((step, i) => (
            <li key={i} className="flex gap-2.5 text-sm text-gray-700">
              <span className="flex-shrink-0 font-bold text-blue-600 bg-blue-50 rounded-full w-5 h-5 flex items-center justify-center text-xs">
                {i + 1}
              </span>
              <span className="flex-1">{step}</span>
            </li>
          ))}
        </ol>
      </div>

      {/* Important Links */}
      <div className="mb-4">
        <ImportantLinksTable links={result.importantLinks} />
      </div>

      {/* Official Website */}
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-center mb-4">
        <p className="text-xs text-gray-600 mb-1">Official Website</p>
        <a
          href={result.officialWebsite}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-semibold text-blue-600 hover:underline"
        >
          {result.officialWebsite}
        </a>
      </div>
    </div>
  );
}
