# Step 3: Landing Page

## Goal

Build the main landing page with multiple sections that showcase JUGAMO's content.

---

## 3.1 Hero Section

**File**: `components/home/HeroSection.tsx`

Requirements:
- Full-width banner with background image or gradient overlay
- Large heading: "ЖУГАМО" with subtitle "Монгол дахь Японд сургууль төгсөгчдийн нийгэмлэг"
- Brief description of the community
- CTA button: "Дэлгэрэнгүй" (Learn More) → links to /about
- Optional: secondary CTA "Гишүүн болох" (Become a Member) → links to /members
- Responsive: stacks vertically on mobile

---

## 3.2 News Preview Section

**File**: `components/home/NewsPreview.tsx`

Requirements:
- Section heading: "Мэдээ" (News)
- Display latest 3 news cards in a grid (1 col mobile, 3 col desktop)
- Each card shows: image, date, title, short excerpt
- "Бүгдийг харах" (View All) link at bottom → /news
- Import data from `data/news.ts`

---

## 3.3 Activities Preview Section

**File**: `components/home/ActivitiesPreview.tsx`

Requirements:
- Section heading: "Үйл ажиллагаа" (Activities)
- Display 2-3 highlighted activities
- Each shows: image, date, title, location
- Link to /activities

---

## 3.4 Books Preview Section

**File**: `components/home/BooksPreview.tsx`

Requirements:
- Section heading: "Ном" (Books)
- Horizontal scroll or grid of book covers
- Each book: cover image, title, author
- Link to /books

---

## 3.5 Gallery Preview Section

**File**: `components/home/GalleryPreview.tsx`

Requirements:
- Section heading: "Зургийн цомог" (Gallery)
- Masonry-style or grid of 6-8 preview photos
- Link to /gallery for full gallery

---

## 3.6 Assemble Landing Page

**File**: `app/page.tsx`

Compose all sections in order:
1. HeroSection
2. NewsPreview
3. ActivitiesPreview
4. BooksPreview
5. GalleryPreview

---

## AI Prompt for this step

```
Read docs/03-LANDING-PAGE.md and implement:
1. Create components/home/HeroSection.tsx with full-width hero banner, heading, description, and CTA buttons
2. Create components/home/NewsPreview.tsx showing latest 3 news in a card grid
3. Create components/home/ActivitiesPreview.tsx showing 2-3 highlighted activities
4. Create components/home/BooksPreview.tsx showing book covers in a grid
5. Create components/home/GalleryPreview.tsx showing a photo grid preview
6. Update app/page.tsx to compose all sections together
Use dummy data from data/ directory. Make it visually beautiful with Tailwind CSS.
Primary color: #C41E3A (red), secondary: #1B365D (navy), accent: #D4A843 (gold).
```
