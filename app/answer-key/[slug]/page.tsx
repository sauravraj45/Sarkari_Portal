import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Breadcrumb from "@/components/Breadcrumb";
import ImportantLinksTable from "@/components/ImportantLinksTable";
import { getAnswerKeyBySlug, formatDate } from "@/lib/data";
import { FileText } from "lucide-react";

interface PageProps {
  params: { slug: string };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const ak = getAnswerKeyBySlug(params.slug);
  if (!ak) return { title: "Answer Key Not Found" };
  return {
    title: ak.metaTitle,
    description: ak.metaDescription,
    alternates: { canonical: `/answer-key/${params.slug}` },
  };
}

export default function AnswerKeyDetailPage({ params }: PageProps) {
  const ak = getAnswerKeyBySlug(params.slug);
  if (!ak) notFound();

  return (
    <div className="max-w-5xl mx-auto px-3 sm:px-4 py-4">
      <div className="mb-3">
        <Breadcrumb items={[{ label: "Answer Key", href: "/answer-key" }, { label: ak.title }]} />
      </div>

      <div className="bg-white rounded-lg border border-gray-200 shadow-card p-4 mb-4">
        <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">{ak.title}</h1>
        <div className="flex flex-wrap gap-2 mt-3">
          <span className="text-xs font-semibold text-white px-2.5 py-1 rounded" style={{ background: "#D97706" }}>
            {ak.org}
          </span>
          <span className="text-xs font-semibold text-white px-2.5 py-1 rounded" style={{ background: "#2563EB" }}>
            {ak.category}
          </span>
          {ak.isNew && (
            <span className="text-xs font-semibold text-white px-2.5 py-1 rounded" style={{ background: "#16A34A" }}>
              NEW
            </span>
          )}
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 shadow-card p-4 mb-4">
        <h2 className="font-bold text-sm uppercase tracking-wide text-gray-900 mb-3 border-l-4 border-amber-600 pl-3">
          📄 Answer Key Information
        </h2>
        <p className="text-sm text-gray-700 leading-relaxed">{ak.description}</p>
      </div>

      <div className="mb-4">
        <ImportantLinksTable links={ak.importantLinks} />
      </div>

      <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-center mb-4">
        <p className="text-xs text-gray-600 mb-1">Official Website</p>
        <a
          href={ak.officialWebsite}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-semibold text-blue-600 hover:underline"
        >
          {ak.officialWebsite}
        </a>
      </div>
    </div>
  );
}
