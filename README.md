# Diego Moreno Gallon Landing Page

Personal bilingual landing page and resume-style portfolio built with React, Vite, TypeScript, and Tailwind CSS.

## Requirements

- Node.js 22+
- npm
- Docker Desktop, optional for containerized runs
- Git

## Docker-First Development

```bash
docker compose up --build
```

The containerized app runs at `http://localhost:8080`.

Use this as the default way to review the site. Rebuild the container after source changes.

The Docker service binds to `127.0.0.1:8080` only. To expose it through Tailscale, publish the localhost service from the host:

```bash
tailscale serve http://127.0.0.1:8080
```

## Optional Local Development

```bash
npm install
npm run dev
```

The local Vite server runs at `http://localhost:5173`, but Docker is the preferred workflow for this project.

## Production Build

```bash
npm run build
npm run preview
```

## Content Editing

Profile content is split by language and section:

- `src/content/en/`
- `src/content/es/`

Each language folder has one file per section: `hero.ts`, `about.ts`, `experience.ts`, `projects.ts`, `education.ts`, `contact.ts`, plus an `index.ts` that assembles the page content. To add a project, edit the matching `projects.ts` file for each language. Components read the structured data, so new projects do not require UI changes.
