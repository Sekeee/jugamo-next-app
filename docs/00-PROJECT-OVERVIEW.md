# ЖУГАМО ウェブサイト — プロジェクト概要

## Project Overview / Төслийн тойм

**ЖУГАМО** (JUGAMO) — Монгол дахь Японд сургууль төгсөгчдийн нийгэмлэг  
**JUGAMO** — Association of Mongolian Alumni of Japanese Schools  

This project rebuilds the existing WordPress site ([jugamo.mn](https://jugamo.mn/)) as a modern Next.js application.

---

## Tech Stack / 技術スタック

| Layer        | Technology                    |
| ------------ | ----------------------------- |
| Framework    | Next.js 16 (App Router)       |
| Language     | TypeScript                    |
| Styling      | Tailwind CSS v4               |
| UI Library   | React 19                      |
| Icons        | Lucide React                  |
| Deployment   | Vercel (planned)              |
| Data         | Dummy JSON (for now) → CMS later |

---

## Site Structure / サイト構成

```
/                     → Landing page (Hero + News preview + Features)
/news                 → News listing (Мэдээ)
/news/[slug]          → Individual news article
/activities           → Activities page (Үйл ажиллагаа)
/gallery              → Photo gallery (Зургийн цомог)
/books                → Books page (Ном)
/about                → About JUGAMO (Бидний тухай)
/members              → Members area (Миний ЖУГАМО)
```

---

## Features / 機能一覧

### Phase 1 — Landing Page (Current Sprint)
- [x] Project setup (Next.js + Tailwind)
- [ ] **Header/Navigation** — Logo, nav links, language switcher (MN/JP)
- [ ] **Hero Section** — Full-width banner with tagline
- [ ] **News Section** — Latest 3-4 news cards on landing page
- [ ] **Activities Section** — Highlighted upcoming/recent activities
- [ ] **Books Section** — Featured books carousel/grid
- [ ] **Gallery Preview** — Photo grid preview
- [ ] **Footer** — Contact info, social links, copyright

### Phase 2 — Inner Pages
- [ ] News listing page with pagination
- [ ] Individual news article pages
- [ ] Activities detail pages
- [ ] Full gallery page with lightbox
- [ ] Books detail page
- [ ] About page (mission, leadership, committees)
- [ ] Members login/profile area

### Phase 3 — CMS & Backend
- [ ] Connect to headless CMS (Strapi / Sanity / WordPress API)
- [ ] Dynamic data fetching
- [ ] Member authentication
- [ ] Admin panel

---

## Design Direction / デザイン方針

- **Colors**: Red (#C41E3A) as primary (inspired by both Japanese and Mongolian flags), with navy (#1B365D) as secondary, warm whites and grays for backgrounds
- **Typography**: Clean, modern sans-serif. Support for Mongolian Cyrillic and Japanese characters
- **Style**: Professional, warm, community-focused. Blend of Japanese minimalism and Mongolian cultural warmth
- **Responsive**: Mobile-first, fully responsive design
- **Bilingual**: Mongolian (default) and Japanese language support

---

## Directory Structure / ディレクトリ構成

```
jugamo-next-app/
├── app/
│   ├── layout.tsx            # Root layout (header, footer)
│   ├── page.tsx              # Landing page
│   ├── globals.css           # Global styles
│   ├── news/
│   │   ├── page.tsx          # News listing
│   │   └── [slug]/
│   │       └── page.tsx      # News detail
│   ├── activities/
│   │   └── page.tsx
│   ├── gallery/
│   │   └── page.tsx
│   ├── books/
│   │   └── page.tsx
│   ├── about/
│   │   └── page.tsx
│   └── members/
│       └── page.tsx
├── components/
│   ├── layout/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   └── Navigation.tsx
│   ├── home/
│   │   ├── HeroSection.tsx
│   │   ├── NewsPreview.tsx
│   │   ├── ActivitiesPreview.tsx
│   │   ├── BooksPreview.tsx
│   │   └── GalleryPreview.tsx
│   └── ui/
│       ├── Button.tsx
│       ├── Card.tsx
│       └── SectionHeading.tsx
├── data/
│   ├── news.ts               # Dummy news data
│   ├── activities.ts          # Dummy activities data
│   ├── books.ts               # Dummy books data
│   ├── gallery.ts             # Dummy gallery data
│   └── members.ts             # Dummy members data
├── lib/
│   └── types.ts               # TypeScript type definitions
├── public/
│   ├── images/                # Static images
│   └── logo.svg               # JUGAMO logo
├── docs/
│   ├── 00-PROJECT-OVERVIEW.md # This file
│   ├── 01-SETUP.md
│   ├── 02-LAYOUT-AND-NAVIGATION.md
│   ├── 03-LANDING-PAGE.md
│   ├── 04-NEWS-PAGE.md
│   ├── 05-ACTIVITIES-PAGE.md
│   ├── 06-GALLERY-PAGE.md
│   ├── 07-BOOKS-PAGE.md
│   └── 08-MEMBERS-PAGE.md
└── package.json
```

---

## Dummy Data Strategy / ダミーデータ方針

All content uses local TypeScript data files in `/data/` directory. Each file exports typed arrays that mirror the eventual CMS schema. This makes the future migration to a real backend straightforward — just replace the imports with API calls.

---

## Commands / コマンド

```bash
npm run dev      # Start development server
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```
