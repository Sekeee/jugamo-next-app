# Image Assets

Drop your image files in the correct folders below. Supported formats: `.jpg`, `.jpeg`, `.png`, `.webp`

## Recommended image sizes

| Folder | Use | Recommended size |
|--------|-----|-----------------|
| `news/` | News article banners | 1200×630px |
| `activities/` | Activity banners | 1200×675px |
| `gallery/hiking/` | Hiking event photos | Any (min 800px wide) |
| `gallery/celebrations/` | Party/celebration photos | Any (min 800px wide) |
| `gallery/seminars/` | Seminar/event photos | Any (min 800px wide) |
| `gallery/sports/` | Sports event photos | Any (min 800px wide) |
| `books/` | Book cover images | 300×400px (3:4 ratio) |
| `members/` | Member/board profile photos | 400×400px (square) |

## File naming

Use lowercase, no spaces. Examples:
- `news/buh-gishuudiin-hural-2024.jpg`
- `gallery/hiking/yavgan-ayalal-2024-1.jpg`
- `books/tUnglg-tamir.jpg`
- `members/batbayar.jpg`

## After adding images

Update the corresponding file in `/data/` to point to your local path:

```ts
// Instead of:
image: "https://placehold.co/800x400/..."

// Use:
image: "/images/news/your-file.jpg"
```
