# Step 8: About & Members Pages

## Goal

Build the About page and Members area.

---

## 8.1 About Page

**File**: `app/about/page.tsx`

Requirements:
- Page heading: "Бидний тухай" (About Us)
- Sections:
  1. **ЖУГАМО гэж?** — What is JUGAMO? History and mission
  2. **Ерөнхийлөгчийн мэндчилгээ** — President's greeting
  3. **Удирдах зөвлөл** — Board of Directors (photo + name + title grid)
  4. **Зохицуулах зөвлөл** — Coordination Council
  5. **Хяналтын зөвлөл** — Supervisory Board
  6. **Хамтрагч байгууллагууд** — Partner Organizations
- Professional layout with team member cards
- Import member data from `data/members.ts`

---

## 8.2 Members Page

**File**: `app/members/page.tsx`

Requirements:
- Page heading: "Миний ЖУГАМО" (My JUGAMO)
- For now, display a placeholder login form (non-functional)
  - Username field
  - Password field
  - "Нэвтрэх" (Login) button
  - "Бүртгүүлэх" (Register) link
- Below the form: brief description of member benefits
- Note: Authentication will be implemented in Phase 3

---

## AI Prompt for this step

```
Read docs/08-ABOUT-AND-MEMBERS-PAGE.md and implement:
1. Create app/about/page.tsx with all about sections (mission, president's greeting, board members grid)
2. Create app/members/page.tsx with placeholder login form
Use dummy data from data/members.ts. Professional Tailwind CSS layout.
```
