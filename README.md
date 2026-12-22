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

The containerized app runs at `http://localhost:8081`.

Use this as the default way to review the site. Rebuild the container after source changes.

The Docker service binds to `127.0.0.1:8081` only (port 8080 inside the container). To expose it through Tailscale, publish the localhost service from the host:

```bash
tailscale serve http://127.0.0.1:8081
```

## Cloudflare Tunnel

For public access through `diegomoreno.lat`, create a Cloudflare Tunnel and put the connector token in a local `.env` file on the server:

```bash
cp .env.example .env
```

Then edit `.env`:

```env
CLOUDFLARED_TOKEN=your-cloudflare-token
```

Start both the landing page and Cloudflare connector:

```bash
docker compose up --build -d
```

In Cloudflare Zero Trust, configure the tunnel public hostnames like this:

```txt
Hostname: diegomoreno.lat
Service type: HTTP
Service URL: landing:8080
```

Optionally add:

```txt
Hostname: www.diegomoreno.lat
Service type: HTTP
Service URL: landing:8080
```

The `cloudflared` container runs in the same Docker network as the `landing` service, so it must use `landing:8080`, not `localhost:8080`.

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

Each language folder has one file per section: `hero.ts`, `thesis.ts`, `experience.ts`, `projects.ts`, `about.ts`, `education.ts`, `contact.ts`, `meta.ts`, plus an `index.ts` that assembles the page content. To add a project, edit the matching `projects.ts` file for each language. Components read the structured data, so new projects do not require UI changes. The projects section stays hidden while its `items` list is empty.
