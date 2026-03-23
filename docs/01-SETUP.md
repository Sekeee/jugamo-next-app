# Step 1: Project Setup & Configuration

## Status: ✅ Done (partially)

The Next.js project is already created. This step covers additional setup needed.

---

## 1.1 Install Additional Dependencies

```bash
npm install lucide-react
```

- **lucide-react**: Modern icon library (lightweight, tree-shakable)

---

## 1.2 Update Global Styles

Update `app/globals.css` with project color tokens and base styles:

- Primary color: `#C41E3A` (Japanese/Mongolian red)
- Secondary color: `#1B365D` (navy)
- Accent color: `#D4A843` (gold)
- Background tones: warm whites and light grays
- Font support for Cyrillic (Mongolian) and Japanese

---

## 1.3 Create Type Definitions

Create `lib/types.ts` with interfaces for all data models:

```typescript
export interface NewsItem {
  id: string;
  slug: string;
  title: string;
  titleJp?: string;
  excerpt: string;
  content: string;
  image: string;
  date: string;
  author: string;
  category: "news" | "activity";
}

export interface Activity {
  id: string;
  slug: string;
  title: string;
  titleJp?: string;
  description: string;
  image: string;
  date: string;
  location: string;
}

export interface Book {
  id: string;
  title: string;
  titleJp?: string;
  author: string;
  cover: string;
  description: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  album: string;
  date: string;
}

export interface Member {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
}
```

---

## 1.4 Create Dummy Data Files

Create files in `data/` directory with realistic Mongolian/Japanese content:

- `data/news.ts` — 6-8 news articles
- `data/activities.ts` — 4-6 activities
- `data/books.ts` — 4 books (matching the ones on current site)
- `data/gallery.ts` — 12+ gallery image entries
- `data/members.ts` — Leadership/board members

---

## 1.5 Add Placeholder Images

For dummy data, use placeholder image URLs:
- `https://placehold.co/800x400` for news/activity banners
- `https://placehold.co/300x400` for book covers
- `https://placehold.co/400x300` for gallery images
- `https://placehold.co/200x200` for member avatars

Configure `next.config.ts` to allow external image domains.

---

## AI Prompt for this step

```
Read docs/01-SETUP.md and implement all the setup tasks:
1. Install lucide-react
2. Update globals.css with the project color palette (primary red #C41E3A, secondary navy #1B365D, accent gold #D4A843)
3. Create lib/types.ts with all type definitions
4. Create all dummy data files in data/ directory with realistic content
5. Update next.config.ts to allow placeholder image domains
```
