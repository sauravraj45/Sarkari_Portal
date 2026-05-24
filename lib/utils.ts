import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getLinkHref(type: string, slug: string): string {
  const map: Record<string, string> = {
    job: `/jobs/${slug}`,
    result: `/results/${slug}`,
    admitCard: `/admit-card/${slug}`,
    answerKey: `/answer-key/${slug}`,
    syllabus: `/jobs/${slug}`,
    admission: `/jobs/${slug}`,
  };
  return map[type] ?? `/jobs/${slug}`;
}

export function formatDate(dateString: string): string {
  try {
    return new Date(dateString).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  } catch {
    return dateString;
  }
}

export function slugToTitle(slug: string): string {
  return slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}
