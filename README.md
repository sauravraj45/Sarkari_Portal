# Sarkari Portal - Government Jobs & Exam Portal

A modern, professional government job portal built with Next.js 15, inspired by Sarkari Result and FastJob. Features clean UI, information-dense layout, and SEO optimization.

## 🎯 Features

- ✅ **Modern Sarkari Result UI** - Clean, professional, information-focused design
- ✅ **Next.js 15 App Router** - Latest Next.js with Server Components
- ✅ **TypeScript** - Fully typed for better development experience
- ✅ **Tailwind CSS** - Utility-first styling with custom design system
- ✅ **SEO Optimized** - Dynamic metadata, sitemap, robots.txt
- ✅ **Mobile Responsive** - Works perfectly on all devices
- ✅ **State-wise Jobs** - Dedicated pages for each Indian state
- ✅ **Multiple Sections** - Jobs, Results, Admit Cards, Answer Keys, Syllabus, Admission
- ✅ **Detail Pages** - Complete information with tables, dates, eligibility
- ✅ **Search Functionality** - Search across all content
- ✅ **Category Filters** - Engineering, Banking, Railway, Defence, etc.

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Extract the project** (if you received a ZIP file)

2. **Install dependencies**
```bash
npm install
# or
yarn install
```

3. **Run development server**
```bash
npm run dev
# or
yarn dev
```

4. **Open browser**
```
http://localhost:3000
```

## 📁 Project Structure

```
sarkari-portal/
├── app/                          # Next.js App Router
│   ├── layout.tsx               # Root layout with navbar/footer
│   ├── page.tsx                 # Homepage
│   ├── jobs/[slug]/page.tsx     # Job detail pages
│   ├── results/[slug]/page.tsx  # Result detail pages
│   ├── admit-card/[slug]/       # Admit card pages
│   ├── answer-key/[slug]/       # Answer key pages
│   ├── states/[state]/page.tsx  # State-specific pages
│   ├── sitemap.ts               # Dynamic sitemap
│   └── robots.ts                # SEO robots.txt
├── components/                   # Reusable components
│   ├── TopStrip.tsx             # Top ticker strip
│   ├── MainNavbar.tsx           # Main navigation
│   ├── SearchSection.tsx        # Search bar with state dropdown
│   ├── CategoryButtons.tsx      # Category filter pills
│   ├── ImportantLinksCard.tsx   # Quick access cards
│   ├── SectionCard.tsx          # Vertical link list (Sarkari Result style)
│   ├── Breadcrumb.tsx           # Navigation breadcrumb
│   ├── ImportantLinksTable.tsx  # Action buttons table
│   └── Footer.tsx               # Site footer
├── lib/                         # Utilities and data
│   ├── data.ts                  # Mock data (jobs, results, etc.)
│   └── utils.ts                 # Helper functions
├── public/                      # Static assets
├── tailwind.config.ts           # Tailwind configuration
├── next.config.ts               # Next.js configuration
└── package.json                 # Dependencies
```

## 🎨 Design System

### Colors
- **Primary Blue**: `#2563EB` - Main actions, links
- **Dark Navy**: `#0F172A` - Headings, text
- **Teal Accent**: `#14B8A6` - Highlights, badges
- **Background**: `#F8FAFC` - Page background
- **Success/New**: `#16A34A` - NEW badges
- **Warning/Hot**: `#DC2626` - HOT badges

### Typography
- **Font Family**: Inter (Google Fonts)
- **Headings**: Bold, uppercase for sections
- **Links**: Blue with hover underline
- **Body**: 13-14px for readability

## 📄 Pages Overview

### Homepage (`/`)
- Top ticker strip with latest updates
- Search section with state dropdown
- Category filter buttons
- Important links quick-access cards
- Six main sections (Jobs, Results, Admit Cards, Answer Keys, Syllabus, Admission)
- Classic Sarkari Result vertical link layout

### Job Detail Page (`/jobs/[slug]`)
- Complete job information
- Important dates table
- Application fee table
- Age limit table
- Vacancy details table
- Eligibility criteria
- How to apply steps
- Important links (Apply, Notification, Website)

### Result Detail Page (`/results/[slug]`)
- Result information
- How to check result steps
- Download links

### Admit Card Detail Page (`/admit-card/[slug]`)
- Exam information
- How to download steps
- Important links

### State Pages (`/states/[state]`)
- State-specific jobs, results, admit cards
- Same layout as homepage but filtered by state
- Popular searches for that state

## 🔧 Configuration

### Update Site Metadata
Edit `app/layout.tsx`:
```typescript
export const metadata: Metadata = {
  title: "Your Site Title",
  description: "Your description",
  metadataBase: new URL("https://yourdomain.com"),
};
```

### Add More Jobs/Results
Edit `lib/data.ts` and add entries to:
- `JOBS` array
- `RESULTS` array
- `ADMIT_CARDS` array
- `ANSWER_KEYS` array

### Customize Colors
Edit `tailwind.config.ts`:
```typescript
colors: {
  primary: { ... },
  accent: { ... },
}
```

## 🌐 Deployment

### Vercel (Recommended)
```bash
npm run build
# Deploy to Vercel
```

### Other Platforms
```bash
npm run build
npm start
```

## 📱 Mobile Optimization

- Sticky navbar with hamburger menu
- Responsive grid layouts
- Touch-friendly buttons
- Horizontal scrolling for category pills
- Collapsible sections on mobile

## 🔍 SEO Features

- ✅ Dynamic metadata per page
- ✅ Automatic sitemap generation
- ✅ robots.txt configuration
- ✅ Semantic HTML structure
- ✅ Breadcrumb navigation
- ✅ Canonical URLs
- ✅ Open Graph tags

## 🛠️ Tech Stack

- **Framework**: Next.js 15
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Deployment**: Vercel (recommended)

## 📝 License

This is a reference implementation. Customize as needed for your project.

## 🤝 Support

For issues or questions, refer to the Next.js documentation:
- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)

## ⚠️ Disclaimer

This portal template is for educational and reference purposes. Not affiliated with any government organization. Always verify information from official sources.

---

**Built with ❤️ using Next.js 15 and Tailwind CSS**
