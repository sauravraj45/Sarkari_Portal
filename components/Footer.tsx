import Link from "next/link";

export default function Footer() {
  const sections = [
    {
      title: "Quick Links",
      links: [
        { label: "Latest Jobs", href: "/jobs" },
        { label: "Results", href: "/results" },
        { label: "Admit Card", href: "/admit-card" },
        { label: "Answer Key", href: "/answer-key" },
        { label: "Syllabus", href: "/syllabus" },
        { label: "Admission", href: "/admission" },
      ],
    },
    {
      title: "State Jobs",
      links: [
        { label: "Bihar Jobs", href: "/states/bihar" },
        { label: "UP Jobs", href: "/states/uttar-pradesh" },
        { label: "Rajasthan Jobs", href: "/states/rajasthan" },
        { label: "Delhi Jobs", href: "/states/delhi" },
        { label: "MP Jobs", href: "/states/madhya-pradesh" },
        { label: "Haryana Jobs", href: "/states/haryana" },
      ],
    },
    {
      title: "Exam Category",
      links: [
        { label: "UPSC Exams", href: "/jobs?category=upsc" },
        { label: "SSC Exams", href: "/jobs?category=ssc" },
        { label: "Railway Jobs", href: "/jobs?category=railway" },
        { label: "Banking Jobs", href: "/jobs?category=banking" },
        { label: "Defence Jobs", href: "/jobs?category=defence" },
        { label: "Teaching Jobs", href: "/jobs?category=teaching" },
      ],
    },
    {
      title: "Info",
      links: [
        { label: "About Us", href: "/about" },
        { label: "Contact Us", href: "/contact" },
        { label: "Privacy Policy", href: "/privacy" },
        { label: "Disclaimer", href: "/disclaimer" },
        { label: "Sitemap", href: "/sitemap.xml" },
      ],
    },
  ];

  return (
    <footer className="bg-[#0F172A] text-gray-300 mt-8">
      <div className="max-w-7xl mx-auto px-4 pt-10 pb-6">
        {/* Top section */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-6 pb-8 border-b border-gray-700">
          {sections.map((section) => (
            <div key={section.title}>
              <h3 className="font-bold text-white text-sm mb-3">{section.title}</h3>
              <ul className="space-y-1.5">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-xs text-gray-400 hover:text-white hover:underline transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div
              className="flex items-center justify-center rounded font-extrabold text-white text-xs"
              style={{ background: "linear-gradient(135deg,#2563EB,#14B8A6)", width: 28, height: 28 }}
            >
              SP
            </div>
            <div>
              <p className="text-sm font-bold text-white">Sarkari Portal</p>
              <p className="text-[10px] text-gray-500">Government Jobs & Exam Portal</p>
            </div>
          </div>
          <p className="text-[11px] text-gray-500 text-center">
            © {new Date().getFullYear()} Sarkari Portal. All rights reserved.
            <span className="mx-1">|</span>
            <span className="text-gray-600 italic text-[10px]">
              Not affiliated with any government body. For reference only.
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
