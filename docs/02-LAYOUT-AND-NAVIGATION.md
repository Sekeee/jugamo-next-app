# Step 2: Layout & Navigation

## Goal

Create the shared layout shell — Header with navigation and Footer — that wraps all pages.

---

## 2.1 Header Component

**File**: `components/layout/Header.tsx`

Requirements:
- JUGAMO logo on the left (text-based for now: "ЖУГАМО")
- Navigation links in the center/right:
  - Нүүр (Home)
  - Мэдээ (News)
  - Үйл ажиллагаа (Activities)
  - Зургийн цомог (Gallery)
  - Ном (Books)
  - Бидний тухай (About)
- Language switcher button (MN / 日本語) — visual only for now
- Mobile hamburger menu for small screens
- Sticky header with subtle shadow on scroll
- White background, primary red accent for active links

---

## 2.2 Footer Component

**File**: `components/layout/Footer.tsx`

Requirements:
- Three-column layout:
  - **Column 1**: JUGAMO logo + short description
  - **Column 2**: Quick links (same as nav)
  - **Column 3**: Contact info (email: jugamo.mn@gmail.com, phone numbers)
- Social media icons (placeholder links)
- Copyright: "© 2015-2026 JUGAMO. Зохиогчийн эрх хуулиар хамгаалагдсан."
- Dark background (navy #1B365D), white text

---

## 2.3 Update Root Layout

**File**: `app/layout.tsx`

- Import and render Header and Footer
- Set page title to "ЖУГАМО | Монгол дахь Японд төгсөгчдийн нийгэмлэг"
- Set appropriate metadata (description, Open Graph)
- Set `lang="mn"` on html element

---

## 2.4 Reusable UI Components

Create these small reusable components:

**`components/ui/SectionHeading.tsx`**
- Section title with optional subtitle
- Decorative underline in primary red

**`components/ui/Button.tsx`**
- Primary (red bg) and secondary (outline) variants
- Size options: sm, md, lg

**`components/ui/Card.tsx`**
- Image + content card layout
- Used for news, activities, books

---

## AI Prompt for this step

```
Read docs/02-LAYOUT-AND-NAVIGATION.md and implement:
1. Create components/layout/Header.tsx with responsive navigation, logo, and language switcher
2. Create components/layout/Footer.tsx with 3-column layout, contact info, and dark navy background
3. Create components/ui/SectionHeading.tsx, Button.tsx, and Card.tsx
4. Update app/layout.tsx to use Header and Footer, set proper metadata for JUGAMO
Make it responsive and visually polished with Tailwind CSS.
```
