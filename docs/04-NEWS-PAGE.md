# Step 4: News Pages

## Goal

Build the news listing page and individual news article pages.

---

## 4.1 News Listing Page

**File**: `app/news/page.tsx`

Requirements:
- Page heading: "Мэдээ" (News)
- Grid of news cards (1 col mobile, 2 col tablet, 3 col desktop)
- Each card: image, date, category badge, title, excerpt, "Дэлгэрэнгүй" link
- Category filter tabs: "Бүгд" (All), "Мэдээ" (News), "Үйл ажиллагаа" (Activities)
- Client-side filtering (use `"use client"` directive)
- Import all data from `data/news.ts`

---

## 4.2 News Detail Page

**File**: `app/news/[slug]/page.tsx`

Requirements:
- Dynamic route using slug
- Full article layout: title, date, author, hero image, content
- Breadcrumb navigation: Нүүр > Мэдээ > Article Title
- Sidebar or bottom section: "Бусад мэдээ" (Other News) — 2-3 related articles
- Back button to /news
- Use `generateStaticParams` for static generation from dummy data

---

## AI Prompt for this step

```
Read docs/04-NEWS-PAGE.md and implement:
1. Create app/news/page.tsx with news listing grid and category filter tabs
2. Create app/news/[slug]/page.tsx with full article layout, breadcrumb, and related articles
Use dummy data from data/news.ts. Make it responsive and polished with Tailwind CSS.
```
