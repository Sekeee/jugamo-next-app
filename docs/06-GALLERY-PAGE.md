# Step 6: Gallery Page

## Goal

Build a photo gallery page with album-based organization.

---

## 6.1 Gallery Page

**File**: `app/gallery/page.tsx`

Requirements:
- Page heading: "Зургийн цомог" (Photo Gallery)
- Album filter tabs based on events:
  - Бүгд (All)
  - Явган аялал (Hiking)
  - Баяр ёслол (Celebrations)
  - Семинар (Seminars)
  - Спорт (Sports)
- Masonry grid or uniform grid layout
- Click on image opens a lightbox/modal with larger view
- Navigation between images in lightbox (prev/next)
- Client-side component for interactivity
- Import data from `data/gallery.ts`

---

## 6.2 Lightbox Component

**File**: `components/ui/Lightbox.tsx`

Requirements:
- Full-screen overlay
- Large image display
- Close button (X)
- Previous/Next navigation arrows
- Image caption (alt text / album name)
- Keyboard navigation (Escape to close, arrows to navigate)
- Click outside to close

---

## AI Prompt for this step

```
Read docs/06-GALLERY-PAGE.md and implement:
1. Create app/gallery/page.tsx with album filter tabs and photo grid
2. Create components/ui/Lightbox.tsx for full-screen image viewing
3. Implement keyboard navigation and click-outside-to-close
Use dummy data from data/gallery.ts. Make the grid visually appealing.
```
