# Portfolio Image Slots

Use real, high-quality images whenever possible. Prefer `.jpg` or `.webp`, around 1600px wide, compressed for web.

Current files:

- `pereira-roads.webp`: road map behind the hero animation (from the thesis, map data © OpenStreetMap contributors). It must stay aligned with `src/data/cameras.ts`.
- `project-smart-city-cameras.webp`: thumbnail of the thesis project in the CV.
- `social-cv-2026-12.jpg` and `social-thesis-2026-12.jpg`: 1200x630 previews for shared links, referenced in each HTML entry.

Each item of `projects.ts` accepts an `image`. Do not publish images with readable licence plates or other personal data. Files here are cached for a year: use a new name when replacing one.

After adding an image file here, set the matching `src` field in the content files, for example:

```ts
image: {
  src: "/images/project-name.webp",
  alt: "What the picture shows",
}
```
