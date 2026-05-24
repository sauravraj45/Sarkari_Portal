import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Breadcrumb from "@/components/Breadcrumb";
import ImportantLinksTable from "@/components/ImportantLinksTable";
import { getJobBySlug, formatDate } from "@/lib/data";
import { Calendar, Users, Briefcase, MapPin, Clock } from "lucide-react";

interface PageProps {
  params: { slug: string };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const job = getJobBySlug(params.slug);
  if (!job) return { title: "Job Not Found" };
  return {
    title: job.metaTitle,
    description: job.metaDescription,
    alternates: { canonical: `/jobs/${params.slug}` },
  };
}

export default function JobDetailPage({ params }: PageProps) {
  const job = getJobBySlug(params.slug);
  if (!job) notFound();

  const badges = [
    { label: job.org.split(" ")[0], color: "#2563EB" },
    { label: job.status === "active" ? "Active" : "Closed", color: job.status === "active" ? "#16A34A" : "#DC2626" },
    { label: `${job.totalPosts.toLocaleString()} Posts`, color: "#0891B2" },
  ];

  return (
    <div className="max-w-5xl mx-auto px-3 sm:px-4 py-4">
      {/* Breadcrumb */}
      <div className="mb-3">
        <Breadcrumb items={[{ label: "Latest Jobs", href: "/jobs" }, { label: job.title }]} />
      </div>

      {/* Title card */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-card p-4 mb-4">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex-1">
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2 leading-tight">
              {job.title}
            </h1>
            <div className="flex flex-wrap items-center gap-2 text-xs text-gray-500 mb-3">
              <span className="flex items-center gap-1">
                <Calendar size={12} />
                Posted: {formatDate(job.postDate)}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Clock size={12} />
                Last Date: {formatDate(job.lastDate)}
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {badges.map((badge, i) => (
                <span
                  key={i}
                  className="text-xs font-semibold text-white px-2.5 py-1 rounded"
                  style={{ background: badge.color }}
                >
                  {badge.label}
                </span>
              ))}
              {job.isNew && (
                <span className="text-xs font-semibold text-white px-2.5 py-1 rounded" style={{ background: "#16A34A" }}>
                  NEW
                </span>
              )}
              {job.isHot && (
                <span className="text-xs font-semibold text-white px-2.5 py-1 rounded" style={{ background: "#DC2626" }}>
                  HOT
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Quick info grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-gray-100">
          {[
            { icon: Briefcase, label: "Organization", value: job.org.split(" ").slice(0, 2).join(" ") },
            { icon: Users, label: "Total Posts", value: job.totalPosts.toLocaleString() },
            { icon: MapPin, label: "Location", value: job.state || "All India" },
            { icon: Calendar, label: "Apply By", value: formatDate(job.lastDate) },
          ].map((item, i) => (
            <div key={i} className="bg-gray-50 rounded-lg p-2.5 border border-gray-100">
              <div className="flex items-center gap-1.5 mb-1">
                <item.icon size={13} className="text-gray-500" />
                <span className="text-[10px] text-gray-500 uppercase font-semibold tracking-wide">
                  {item.label}
                </span>
              </div>
              <p className="text-xs font-semibold text-gray-900">{item.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Short Information */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-card p-4 mb-4">
        <h2 className="font-bold text-sm uppercase tracking-wide text-gray-900 mb-3 border-l-4 border-blue-600 pl-3">
          📋 Short Information
        </h2>
        <p className="text-sm text-gray-700 leading-relaxed">{job.shortInfo}</p>
      </div>

      {/* Important Dates */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-card overflow-hidden mb-4">
        <div className="px-4 py-2.5 font-bold text-sm uppercase tracking-wide text-gray-900 border-l-4 border-orange-500">
          ⚠️ Important Dates
        </div>
        <div className="overflow-x-auto">
          <table className="detail-table">
            <thead>
              <tr>
                <th>Event</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {job.importantDates.map((row, i) => (
                <tr key={i}>
                  <td className="font-medium">{row.event}</td>
                  <td>{row.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Application Fee */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-card overflow-hidden mb-4">
        <div className="px-4 py-2.5 font-bold text-sm uppercase tracking-wide text-gray-900 border-l-4 border-green-600">
          💰 Application Fee
        </div>
        <div className="overflow-x-auto">
          <table className="detail-table">
            <thead>
              <tr>
                <th>Category</th>
                <th>Fee</th>
              </tr>
            </thead>
            <tbody>
              {job.applicationFee.map((row, i) => (
                <tr key={i}>
                  <td className="font-medium">{row.category}</td>
                  <td className="font-semibold text-green-700">{row.fee}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Age Limit */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-card overflow-hidden mb-4">
        <div className="px-4 py-2.5 font-bold text-sm uppercase tracking-wide text-gray-900 border-l-4 border-purple-600">
          🎂 Age Limit
        </div>
        <div className="overflow-x-auto">
          <table className="detail-table">
            <thead>
              <tr>
                <th>Category</th>
                <th>Age Limit</th>
              </tr>
            </thead>
            <tbody>
              {job.ageLimit.map((row, i) => (
                <tr key={i}>
                  <td className="font-medium">{row.category}</td>
                  <td>{row.age}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Vacancy Details */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-card overflow-hidden mb-4">
        <div className="px-4 py-2.5 font-bold text-sm uppercase tracking-wide text-gray-900 border-l-4 border-blue-600">
          📊 Vacancy Details
        </div>
        <div className="overflow-x-auto">
          <table className="detail-table">
            <thead>
              <tr>
                <th>Post Name</th>
                <th>Total</th>
                <th>GEN</th>
                <th>OBC</th>
                <th>SC</th>
                <th>ST</th>
                <th>EWS</th>
              </tr>
            </thead>
            <tbody>
              {job.vacancyDetails.map((row, i) => (
                <tr key={i}>
                  <td className="font-medium">{row.post}</td>
                  <td className="font-bold text-blue-700">{row.total}</td>
                  <td>{row.gen}</td>
                  <td>{row.obc}</td>
                  <td>{row.sc}</td>
                  <td>{row.st}</td>
                  <td>{row.ewsOrOther || 0}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Eligibility */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-card p-4 mb-4">
        <h2 className="font-bold text-sm uppercase tracking-wide text-gray-900 mb-3 border-l-4 border-teal-600 pl-3">
          ✅ Eligibility Criteria
        </h2>
        <ul className="space-y-2">
          {job.eligibility.map((item, i) => (
            <li key={i} className="flex gap-2 text-sm text-gray-700">
              <span className="text-teal-600 font-bold flex-shrink-0">•</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* How to Apply */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-card p-4 mb-4">
        <h2 className="font-bold text-sm uppercase tracking-wide text-gray-900 mb-3 border-l-4 border-indigo-600 pl-3">
          📝 How to Apply
        </h2>
        <ol className="space-y-2">
          {job.howToApply.map((step, i) => (
            <li key={i} className="flex gap-2.5 text-sm text-gray-700">
              <span className="flex-shrink-0 font-bold text-indigo-600 bg-indigo-50 rounded-full w-5 h-5 flex items-center justify-center text-xs">
                {i + 1}
              </span>
              <span className="flex-1">{step}</span>
            </li>
          ))}
        </ol>
      </div>

      {/* Important Links */}
      <div className="mb-4">
        <ImportantLinksTable links={job.importantLinks} />
      </div>

      {/* Official Website */}
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-center mb-4">
        <p className="text-xs text-gray-600 mb-1">Official Website</p>
        <a
          href={job.officialWebsite}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-semibold text-blue-600 hover:underline"
        >
          {job.officialWebsite}
        </a>
      </div>

      {/* Disclaimer */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg px-4 py-3">
        <p className="text-xs text-yellow-800">
          <span className="font-semibold">⚠️ Note:</span> This is a reference page. Always verify all
          details from the official notification before applying. We are not responsible for any errors.
        </p>
      </div>
    </div>
  );
}
