import type { Metadata } from "next";
import "./globals.css";
import TopStrip from "@/components/TopStrip";
import MainNavbar from "@/components/MainNavbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "Sarkari Portal – Government Jobs, Results & Admit Cards 2026",
    template: "%s | Sarkari Portal",
  },
  description:
    "Find latest government jobs, exam results, admit cards, answer keys, and syllabus. SSC, UPSC, Railway, Banking, State Jobs 2026.",
  keywords: [
    "sarkari job",
    "government jobs 2026",
    "sarkari result",
    "admit card",
    "answer key",
    "SSC CGL 2026",
    "UPSC 2026",
    "Railway jobs",
    "Bihar police",
  ],
  metadataBase: new URL("https://sarkarportal.in"),
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://sarkarportal.in",
    siteName: "Sarkari Portal",
    title: "Sarkari Portal – Govt Jobs, Results & Admit Cards 2026",
    description: "Latest government jobs, results, admit cards & syllabus 2026.",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
  alternates: { canonical: "https://sarkarportal.in" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[#F8FAFC] text-gray-900 antialiased">
        <TopStrip />
        <MainNavbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
