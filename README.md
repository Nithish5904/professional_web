# InfyNest Real Estate

> Find Your Dream Property Across India — an enterprise-grade, AI-powered real estate platform for the Indian market.

Built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion** and **Recharts**.

## Features

- **Premium Hero + Search** — Buy/Rent/Sell tabs with City, Locality, Type, Budget, BHK filters and AI Recommendation CTA
- **20+ Indian Cities** — Hyderabad, Bangalore, Chennai, Mumbai, Delhi, Noida, Gurgaon, Pune, Kolkata, Ahmedabad, Surat, Jaipur, Lucknow, Vizag, Vijayawada, Coimbatore, Kochi, Chandigarh, Nagpur, Indore
- **31 Realistic Properties** — Backed by real Indian builders (Prestige, DLF, Lodha, Brigade, Sobha, Godrej, Tata, Embassy, Phoenix, Aparna, Hiranandani, Adani, ATS, Kolte-Patil and more) with RERA numbers, BHK 1–5 and prices ₹52L–₹12.5Cr
- **Advanced Listings** — Sticky filter sidebar, mobile drawer, sort by price/rating/AI score, grid + list views
- **Property Details** — Gallery + lightbox, 4-tab layout (Overview / Amenities / Location with Google Maps / AI Insights), Virtual Tour CTA, EMI calculator, loan eligibility, contact agent + schedule visit modals
- **AI Property Valuation** — Algorithmic valuation engine with appreciation forecast, rental yield, investment score, demand score and contextual insights
- **Investment Dashboard** — Recharts: 5Y price trends, YoY appreciation, rental yield AreaChart, demand RadarChart, top investment cities table
- **Authentication** — Email + Mobile-OTP login, Signup, Forgot Password, Google OAuth-ready, branded 2-column layout
- **User Dashboard** — Saved properties, recently viewed, alerts, AI recommendations, loan applications
- **Admin Panel** — Overview KPIs, Properties, Users, Cities, Analytics (visits/leads/channels), AI Reports, Revenue (MRR/ARPU/LTV)
- **Dark Mode** — Full light/dark theme via `next-themes`
- **SEO** — Per-page metadata, sitemap.xml, robots.txt, OpenGraph
- **Performance** — Static generation, Next/Image optimization, code splitting

## Color Palette

- **Primary (Navy):** `#0F172A`
- **Secondary (Brand Blue):** `#2563EB`
- **Accent (Green):** `#10B981`

## Tech Stack

| Layer | Tool |
|-------|------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS + custom palette |
| Animations | Framer Motion |
| Charts | Recharts |
| Icons | lucide-react |
| Theming | next-themes |

## Getting Started

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

## Production Build

```bash
npm run build
npm run start
```

## Routes

| Path | Description |
|------|-------------|
| `/` | Homepage with hero, stats, featured properties, cities, AI features |
| `/properties` | Listings with advanced filters and sort |
| `/properties/[slug]` | Property details with EMI, map, AI insights |
| `/ai-valuation` | AI Property Valuation tool |
| `/investment` | Investment dashboard with charts |
| `/auth/login` | Login (Email / Mobile OTP / Google) |
| `/auth/signup` | Signup |
| `/auth/forgot-password` | Password reset |
| `/dashboard` | User dashboard |
| `/admin` | Admin panel (Properties, Users, Cities, Analytics, AI Reports, Revenue) |
| `/about` `/contact` `/careers` `/blog` `/privacy` `/terms` | Marketing & legal |

## Project Structure

```
src/
├── app/                  # App Router pages
├── components/
│   ├── ai/              # AI valuation client
│   ├── admin/           # Admin panel sections
│   ├── dashboard/       # User dashboard
│   ├── home/            # Homepage sections
│   ├── investment/      # Investment dashboard
│   ├── layout/          # Navbar, Footer, Theme toggle
│   ├── marketing/       # Page shell
│   ├── property/        # Card, listing, details, gallery, EMI, modal
│   ├── providers/       # Theme provider
│   └── ui/              # Animated counter etc.
└── lib/
    ├── ai/              # Valuation algorithm
    ├── data/            # Cities + properties seed data
    ├── types.ts         # Shared TypeScript types
    └── utils.ts         # ₹ formatters, EMI computation, cn()
```

## License

Proprietary — © InfyNest Real Estate Private Limited.
