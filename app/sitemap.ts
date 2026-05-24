import { MetadataRoute } from "next";
import { JOBS, RESULTS, ADMIT_CARDS, ANSWER_KEYS, STATES } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://sarkarportal.in";

  // Static pages
  const staticPages = [
    "",
    "/jobs",
    "/results",
    "/admit-card",
    "/answer-key",
    "/syllabus",
    "/admission",
    "/contact",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "daily" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  // Job pages
  const jobPages = JOBS.map((job) => ({
    url: `${baseUrl}/jobs/${job.slug}`,
    lastModified: new Date(job.postDate),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  // Result pages
  const resultPages = RESULTS.map((result) => ({
    url: `${baseUrl}/results/${result.slug}`,
    lastModified: new Date(result.resultDate),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  // Admit card pages
  const admitCardPages = ADMIT_CARDS.map((ac) => ({
    url: `${baseUrl}/admit-card/${ac.slug}`,
    lastModified: new Date(ac.postDate),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  // Answer key pages
  const answerKeyPages = ANSWER_KEYS.map((ak) => ({
    url: `${baseUrl}/answer-key/${ak.slug}`,
    lastModified: new Date(ak.postDate),
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  // State pages
  const statePages = STATES.filter((s) => s.value !== "all").map((state) => ({
    url: `${baseUrl}/states/${state.value}`,
    lastModified: new Date(),
    changeFrequency: "daily" as const,
    priority: 0.8,
  }));

  return [
    ...staticPages,
    ...jobPages,
    ...resultPages,
    ...admitCardPages,
    ...answerKeyPages,
    ...statePages,
  ];
}
