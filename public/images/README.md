# Portfolio Image Slots

Use real, high-quality images whenever possible. Prefer `.jpg` or `.webp`, around 1600px wide, compressed for web.

Current files:

- `pereira-roads.webp`: road map behind the hero animation (from the thesis, map data © OpenStreetMap contributors). It must stay aligned with `src/data/cameras.ts`.
- `social-card-2026-12.jpg`: 1200x630 preview for shared links, referenced in `index.html`.
- `technical-meeting.jpg`: photo in the profile section.

Optional slots: `image` in `about.ts` and in each item of `projects.ts`. Do not publish images with readable licence plates or other personal data.

After adding an image file here, set the matching `src` field in the content files, for example:

```ts
image: {
  src: "/images/about-work.jpg",
  alt: "Diego presenting a data engineering workflow",
}
```
