import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Breadcrumb from "@/components/Breadcrumb";
import ImportantLinksTable from "@/components/ImportantLinksTable";
import { getAdmitCardBySlug, formatDate } from "@/lib/data";
import { Calendar, CreditCard } from "lucide-react";

interface PageProps {
  params: { slug: string };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const ac = getAdmitCardBySlug(params.slug);
  if (!ac) return { title: "Admit Card Not Found" };
  return {
    title: ac.metaTitle,
    description: ac.metaDescription,
    alternates: { canonical: `/admit-card/${params.slug}` },
  };
}

export default function AdmitCardDetailPage({ params }: PageProps) {
  const ac = getAdmitCardBySlug(params.slug);
  if (!ac) notFound();

  return (
    <div className="max-w-5xl mx-auto px-3 sm:px-4 py-4">
      <div className="mb-3">
        <Breadcrumb items={[{ label: "Admit Card", href: "/admit-card" }, { label: ac.title }]} />
      </div>

      <div className="bg-white rounded-lg border border-gray-200 shadow-card p-4 mb-4">
        <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">{ac.title}</h1>
        <div className="flex flex-wrap items-center gap-2 text-xs text-gray-500 mb-3">
          <span className="flex items-center gap-1">
            <Calendar size={12} />
            Exam Date: {formatDate(ac.examDate)}
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="text-xs font-semibold text-white px-2.5 py-1 rounded" style={{ background: "#0891B2" }}>
            {ac.org}
          </span>
          <span className="text-xs font-semibold text-white px-2.5 py-1 rounded" style={{ background: "#2563EB" }}>
            {ac.category}
          </span>
          {ac.isNew && (
            <span className="text-xs font-semibold text-white px-2.5 py-1 rounded" style={{ background: "#16A34A" }}>
              NEW
            </span>
          )}
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 shadow-card p-4 mb-4">
        <h2 className="font-bold text-sm uppercase tracking-wide text-gray-900 mb-3 border-l-4 border-cyan-600 pl-3">
          🎟️ Admit Card Information
        </h2>
        <p className="text-sm text-gray-700 leading-relaxed">{ac.description}</p>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 shadow-card p-4 mb-4">
        <h2 className="font-bold text-sm uppercase tracking-wide text-gray-900 mb-3 border-l-4 border-blue-600 pl-3">
          📥 How to Download Admit Card
        </h2>
        <ol className="space-y-2">
          {ac.howToDownload.map((step, i) => (
            <li key={i} className="flex gap-2.5 text-sm text-gray-700">
              <span className="flex-shrink-0 font-bold text-blue-600 bg-blue-50 rounded-full w-5 h-5 flex items-center justify-center text-xs">
                {i + 1}
              </span>
              <span className="flex-1">{step}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="mb-4">
        <ImportantLinksTable links={ac.importantLinks} />
      </div>

      <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-center mb-4">
        <p className="text-xs text-gray-600 mb-1">Official Website</p>
        <a
          href={ac.officialWebsite}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-semibold text-blue-600 hover:underline"
        >
          {ac.officialWebsite}
        </a>
      </div>
    </div>
  );
}
