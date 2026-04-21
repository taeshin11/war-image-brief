# War Image Brief — PRD

> Short Title: Visual conflict briefing — daily image-and-text digests of major war developments
> Last Updated: 2026-04-14

---

## Overview

War Image Brief is a daily visual news digest focused on active armed conflicts. Each brief pairs a headline image with structured key points and verified source links, giving readers a fast, scannable summary of the day's most significant conflict developments. The format prioritises visual clarity over long-form prose, making it accessible to readers who want situational awareness without investing time in full articles.

The site is fully static (SSG), internationalised across 8 languages, and monetised via Adsterra and Google AdSense. Content is stored as JSON and can be updated by pushing a new data file and redeploying to Vercel.

**Live URL:** https://war-image-brief.vercel.app

---

## Target Users & Pain Points

| User Type | Pain Point | How This Solves It |
|---|---|---|
| News-aware general public | Too busy to read full articles; wants conflict updates in under 2 minutes | Visual brief format: one image, 5–7 bullet points, source links |
| Students / researchers | Need a quick reference for recent conflict events | Structured JSON data, filterable by conflict name and date |
| Non-English readers | Major conflict coverage is English-first | 8-language i18n via next-intl |
| Mobile users | Long news articles are hard to scan on phones | Card-based layout, image-first design optimised for small screens |
| Journalists / fact-checkers | Need primary source links alongside summaries | Each brief links to 2–5 original sources |

---

## Tech Stack

- Framework: Next.js 15 (App Router, SSG)
- Styling: Tailwind CSS
- i18n: next-intl (8 languages: en / ko / ja / zh / es / fr / de / pt)
- Data: JSON files in /public/data/ (briefs.json)
- Ads: Adsterra + Google AdSense ca-pub-7098271335538021
- Deployment: Vercel free tier
- Repo: GitHub (public)
- Images: External CDN URLs stored in briefs.json (no local image hosting)

---

## Pages & Routes

```
app/
├── [locale]/
│   ├── layout.tsx          # Locale provider, site header, footer, ad slots
│   ├── page.tsx            # Home: latest briefs feed, hero card
│   └── [slug]/
│       └── page.tsx        # Individual brief detail page (SSG from briefs.json)
├── api/
│   └── briefs/
│       └── route.ts        # GET /api/briefs — returns full briefs array (JSON)
└── layout.tsx              # Root layout (fonts, metadata, AdSense script)
```

### Page Descriptions

**Home (`/[locale]/`)**
- Hero card: most recent brief with full-width headline image
- Feed: reverse-chronological grid/list of brief cards
- Each card: image thumbnail, headline, conflict tag, date, "Read brief" link
- Sidebar (desktop): Adsterra ad unit + top-conflict filter chips

**Brief Detail (`/[locale]/[slug]/`)**
- Full headline image (16:9, lazy-loaded)
- Title, conflict name, date, estimated read time
- Key Points section: 5–7 bullet points
- Source Links section: numbered list of clickable primary sources
- Tags: conflict name, region, event type
- In-content Adsterra ad unit
- "Back to feed" + "Next brief" navigation

**API (`/api/briefs`)**
- Returns full briefs.json array
- Supports `?conflict=` and `?limit=` query params
- Used by internal SSG pages at build time

---

## Data Model (JSON schema)

File: `public/data/briefs.json`

```json
[
  {
    "id": "string (slug-safe, e.g. 'ukraine-drone-strike-2026-04-12')",
    "conflict": "string (e.g. 'Ukraine-Russia', 'Gaza', 'Sudan')",
    "headline": "string (max 120 chars)",
    "date": "string (ISO 8601, e.g. '2026-04-12')",
    "imageUrl": "string (absolute URL to headline image)",
    "imageAlt": "string (descriptive alt text for accessibility)",
    "imageCredit": "string (photographer / agency, e.g. 'Reuters')",
    "keyPoints": [
      "string (concise factual statement, max 160 chars each)"
    ],
    "sources": [
      {
        "label": "string (publication name)",
        "url": "string (absolute URL)"
      }
    ],
    "tags": ["string"],
    "region": "string (e.g. 'Eastern Europe', 'Middle East', 'Africa')",
    "severity": "low | medium | high | critical",
    "slug": "string (URL-safe identifier, matches id)"
  }
]
```

### Field Notes
- `keyPoints`: array of 5–7 strings; each should be a standalone factual claim
- `sources`: minimum 2, maximum 6 per brief
- `severity`: used for visual severity badge colour (low=grey, medium=yellow, high=orange, critical=red)
- `slug`: must be unique across all briefs; used for SSG route generation
- `imageUrl`: should be a stable CDN URL; hotlinking major news sites is not permitted — use Wikimedia Commons, AP, Reuters licensed images, or user-uploaded CDN

---

## Milestones & Git Push Points

### M0 — Project Scaffold
- Next.js 15 project init with App Router
- Tailwind CSS configured
- next-intl installed; locale routing set up for all 8 languages
- Empty `public/data/briefs.json` (array with 1 placeholder entry)
- Vercel project linked; first deploy succeeds
- Git push: `chore: init project scaffold with i18n and Vercel`

### M1 — Data Layer & API Route
- `briefs.json` populated with 10 real briefs across 3+ conflicts
- `/api/briefs` route implemented with conflict and limit filtering
- TypeScript types defined for Brief schema
- Unit test for API route (conflict filter returns correct subset)
- Git push: `feat: add briefs data layer and API route`

### M2 — Home Page Feed
- Home page renders brief cards from briefs.json via SSG
- Card component: thumbnail, headline, conflict tag, date, severity badge
- Conflict filter chips working (client-side filter)
- Responsive layout: 1 col mobile, 2 col tablet, 3 col desktop
- Git push: `feat: home page feed with conflict filter`

### M3 — Brief Detail Pages
- SSG: `generateStaticParams` from briefs.json slugs
- Detail page renders all fields including key points, sources, image credit
- Metadata: per-page og:image, og:title, description from brief data
- Git push: `feat: brief detail pages SSG`

### M4 — i18n Content & Ad Integration
- All UI strings extracted to locale message files (en baseline)
- Machine-translated copies for ko/ja/zh/es/fr/de/pt (human-reviewed en)
- Adsterra ad units placed in layout sidebar and brief detail in-content slot
- Google AdSense script added to root layout
- Git push: `feat: i18n messages and ad unit integration`

### M5 — SEO & Performance
- `sitemap.xml` generated covering all brief slugs × all locales
- `robots.txt` allowing all crawlers
- Structured data (NewsArticle schema) on detail pages
- Lighthouse score ≥ 90 performance, ≥ 90 accessibility
- All images use `next/image` with explicit width/height
- Git push: `feat: sitemap, structured data, performance optimisation`

### M6 — Launch & Monitor
- Final content review: 20+ briefs across 5+ conflicts
- All 8 locale routes smoke-tested
- Vercel Analytics enabled
- Google Search Console: sitemap submitted
- Git push: `chore: launch — 20 briefs, all locales verified`

---

## Agent Team

### Frontend Agent
**Responsibilities:**
- Next.js App Router layout, page, and component implementation
- Tailwind CSS design system (typography scale, colour palette, spacing)
- Responsive card grid and detail page layouts
- next/image integration for all brief images
- Client-side conflict filter chip component
- Ad slot placement and sizing (responsive ad units)

**Key files:** `app/[locale]/layout.tsx`, `app/[locale]/page.tsx`, `app/[locale]/[slug]/page.tsx`, `components/BriefCard.tsx`, `components/BriefDetail.tsx`

### Backend / Data Agent
**Responsibilities:**
- Maintain and validate `public/data/briefs.json`
- Implement `/api/briefs` route with filtering logic
- TypeScript type definitions (`types/brief.ts`)
- `generateStaticParams` logic for slug-based SSG
- Data quality checks: no duplicate slugs, valid ISO dates, minimum 2 sources per brief

**Key files:** `app/api/briefs/route.ts`, `public/data/briefs.json`, `types/brief.ts`, `lib/getBriefs.ts`

### SEO / Content Agent
**Responsibilities:**
- Write 20+ initial briefs with accurate key points and verified source links
- Keyword-optimised page titles and meta descriptions (target: "war briefing", "conflict news brief", "daily war update")
- next-intl message files for all 8 languages
- Structured data (NewsArticle JSON-LD) on detail pages
- Sitemap generation logic (`app/sitemap.ts`)
- Image alt text and credit attribution for all briefs

**Key files:** `public/data/briefs.json`, `messages/en.json`, `messages/ko.json` (+ 6 others), `app/sitemap.ts`

### QA Agent
**Responsibilities:**
- Verify all 8 locale routes load without 404 or hydration errors
- Validate briefs.json against TypeScript schema
- Test API route filter params
- Lighthouse audit on home and detail pages (target ≥ 90 performance)
- Cross-browser check: Chrome, Firefox, Safari, mobile Chrome
- Confirm all source links return HTTP 200

---

## SEO Strategy

### Primary Keywords
| Keyword | Monthly Volume (est.) | Intent | Target Page |
|---|---|---|---|
| war briefing | 8,000 | Informational | Home |
| conflict news brief | 3,500 | Informational | Home |
| daily war update | 4,200 | Informational | Home |
| ukraine war briefing | 12,000 | Informational | Brief detail (Ukraine) |
| gaza briefing today | 9,000 | Informational | Brief detail (Gaza) |
| war news summary | 6,000 | Informational | Home |

### On-Page SEO
- `<title>`: `[Headline] | War Image Brief` on detail pages; `Daily Visual War Briefing | War Image Brief` on home
- `<meta name="description">`: first key point as description (max 160 chars)
- `og:image`: brief headline image URL
- `og:type`: `article` on detail pages
- Canonical URLs: explicit per locale to avoid duplicate content
- `hreflang` tags: all 8 locale alternates on every page

### Structured Data
- `NewsArticle` schema on each brief detail page
- Fields: `headline`, `datePublished`, `image`, `author` (site name), `publisher`

### Content Strategy
- Publish 2–3 new briefs per day (manual JSON push + Vercel redeploy)
- Cover 5+ active conflicts to capture diverse keyword clusters
- Source briefs from Reuters, AP, BBC, Al Jazeera — link to originals for E-E-A-T signals

### Technical SEO
- Auto-generated sitemap covering all slug × locale combinations
- Robots.txt: allow all, no noindex on any route
- Core Web Vitals: LCP < 2.5s (image preload on hero), CLS 0 (explicit image dimensions)

---

## Launch Checklist

- [ ] `briefs.json` has minimum 20 entries across 5+ conflicts
- [ ] All briefs have: headline image, 5+ key points, 2+ source links, valid slug
- [ ] Home page loads on all 8 locale routes without errors
- [ ] Brief detail pages SSG: all slugs resolvable
- [ ] `/api/briefs` returns valid JSON; `?conflict=` filter works
- [ ] Adsterra ad units rendering (verified in production)
- [ ] Google AdSense ca-pub-7098271335538021 script present in HTML
- [ ] `sitemap.xml` accessible at `/sitemap.xml`; submitted to Google Search Console
- [ ] `robots.txt` present and allows all crawlers
- [ ] `og:image` and `og:title` correct on detail pages (verified with Open Graph debugger)
- [ ] `hreflang` tags present on all pages
- [ ] NewsArticle structured data validates in Google Rich Results Test
- [ ] Lighthouse: Performance ≥ 90, Accessibility ≥ 90 on home and one detail page
- [ ] No broken source links (HTTP 200 check on all sources)
- [ ] Vercel Analytics enabled in project settings
- [ ] Custom domain or Vercel URL confirmed working: war-image-brief.vercel.app
- [ ] All 8 locale home pages return HTTP 200
- [ ] Mobile layout reviewed on 375px viewport
