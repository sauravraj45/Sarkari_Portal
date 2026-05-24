import { ExternalLink, Download, Globe, FileText, CheckCircle, BookOpen } from "lucide-react";
import { ImportantLink } from "@/lib/data";

const LINK_CONFIG: Record<string, { label: string; icon: React.ElementType; bg: string; text: string }> = {
  apply: { label: "Apply Online", icon: ExternalLink, bg: "#2563EB", text: "white" },
  notification: { label: "Download Notification", icon: Download, bg: "#0F172A", text: "white" },
  website: { label: "Official Website", icon: Globe, bg: "#475569", text: "white" },
  admit: { label: "Download Admit Card", icon: Download, bg: "#0891B2", text: "white" },
  result: { label: "View Result", icon: CheckCircle, bg: "#16A34A", text: "white" },
  syllabus: { label: "Download Syllabus", icon: BookOpen, bg: "#7C3AED", text: "white" },
  answerKey: { label: "View Answer Key", icon: FileText, bg: "#D97706", text: "white" },
};

interface ImportantLinksTableProps {
  links: ImportantLink[];
}

export default function ImportantLinksTable({ links }: ImportantLinksTableProps) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      <div
        className="px-4 py-2.5 font-bold text-sm uppercase tracking-wide text-gray-900"
        style={{ borderLeft: "4px solid #2563EB", borderBottom: "1px solid #E2E8F0" }}
      >
        📎 Important Links
      </div>
      <div className="overflow-x-auto">
        <table className="detail-table">
          <thead>
            <tr>
              <th style={{ width: "50%" }}>Link</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {links.map((link, i) => {
              const config = LINK_CONFIG[link.type];
              if (!config) return null;
              const Icon = config.icon;
              return (
                <tr key={i}>
                  <td className="font-medium text-gray-700">{config.label}</td>
                  <td>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-white rounded px-3 py-1.5 transition-opacity hover:opacity-90"
                      style={{ background: config.bg }}
                    >
                      <Icon size={12} />
                      {link.label}
                    </a>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
