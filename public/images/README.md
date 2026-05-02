# Portfolio Image Slots

Use real, high-quality images whenever possible. Prefer `.jpg` or `.webp`, around 1600px wide, compressed for web.

Recommended slots:

- `hero`: professional portrait. Set the source in `src/content/en/hero.ts` and `src/content/es/hero.ts`.
- `about`: real photo from a technical talk, class, dashboard review, project workspace, or field project. Suggested path: `/images/about-work.jpg`.
- `projects`: one image per featured project. Good options are dashboard screenshots, architecture diagrams, app screens, notebook outputs, or before/after result views. Suggested path pattern: `/images/project-name.jpg`.
- `education`: optional future slot for graduation, teaching, or certification visuals. Keep it secondary so it does not distract from experience.

After adding an image file here, set the matching `src` field in the content files, for example:

```ts
image: {
  src: "/images/about-work.jpg",
  alt: "Diego presenting a data engineering workflow",
}
```
