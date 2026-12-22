# CLAUDE.md

CV en línea y portafolio bilingüe (EN/ES) de Diego Moreno Gallón, publicado en https://diegomoreno.lat/.
Sitio estático: React 18, Vite 6, TypeScript 5.7 y Tailwind CSS 3. No tiene backend, router, base de datos ni tests.

## Comandos

```bash
npm ci                          # instalar dependencias (Node 22+)
npm run dev                     # Vite en http://localhost:5173
npm run lint                    # ESLint
npm run build                   # tsc -b && vite build -> dist/
docker compose up -d --build landing   # reconstruir y publicar (ver Despliegue)
```

Antes de dar un cambio por terminado, ejecuta `npm run lint` y `npm run build`: son la única verificación automática, porque no hay CI.

## Arquitectura

Dos páginas, cada una con su HTML de entrada (declarados en `vite.config.ts`) para tener título y vista previa propios. Ambas cargan la misma app; no hay router, `src/App.tsx` elige la vista según la ruta:

- `/` (`index.html`): el CV, en `src/components/Resume.tsx`. Ahí están el correo y los perfiles. Incluye el diseño de impresión (`print:`) que usa el botón "Guardar como PDF".
- `/projects/smart-city-cameras` (`projects/smart-city-cameras/index.html`): la tesis, en `ThesisPage.tsx` (portada con mapa) y `Thesis.tsx` (contenido).

Para agregar la página de otro proyecto: un HTML de entrada, su ruta en `vite.config.ts` y `App.tsx`, su componente y `pageUrl` en `projects.ts`.

- `src/components/TrafficMap.tsx` y `trafficSimulation.ts`: mapa animado en canvas, versión reducida del simulador de la tesis. Se detiene fuera de pantalla, tiene botón de pausa e inicia quieto con `prefers-reduced-motion`.
- `src/data/cameras.ts`: posición de las cámaras, en px del mapa `pereira-roads.webp`. Si cambia uno, cambia el otro.
- `src/types.ts`: `ProfileContent`, el contrato que deben cumplir ambos idiomas.
- `src/content/{en,es}/`: un archivo por sección; cada `index.ts` los ensambla y `src/content/index.ts` exporta `Record<Locale, ProfileContent>`.
- `public/images/`: imágenes, referenciadas como `/images/archivo.jpg`. Ver las recomendaciones en su `README.md`.
- `tailwind.config.ts`: paleta (`ink`, `slate`, `sign`, `plate`, `mist`, `road`) y fuente Overpass, servida desde el propio sitio con `@fontsource-variable/overpass`.

El idioma inicial es inglés; la elección se guarda en `localStorage` (`locale`). Al cambiarlo se actualizan `<html lang>`, el título y los meta tags desde el cliente. Los crawlers que no ejecutan JS solo ven los valores de cada HTML de entrada, que hay que mantener a mano.

## Convenciones

- Todo cambio de contenido se hace en `en/` **y** `es/`. TypeScript detecta campos faltantes, pero no traducciones desactualizadas.
- Los textos en español llevan tildes y ñ. Los números siguen el idioma: `0,33 s` en ES, `0.33 s` en EN.
- Los textos van en `src/content/`, no en los componentes.
- Las cifras de `thesis.ts` provienen de la presentación de la defensa: no las redondees ni amplíes su alcance (un nodo, prototipo local, 27 placas de un video).
- No publiques imágenes con placas legibles ni otros datos personales (Ley 1581 de 2012).
- Experiencia y educación van en orden cronológico inverso.
- Si cambias el CV, revisa también el PDF: debe quedar en dos páginas A4, sin roles ni estudios partidos.
- Diseño: verde de señal vial como color base y amarillo de placa como acento. La profundidad sale de capas: fondo `bg-sign-lit`, hoja `shadow-sheet` y piezas `shadow-raised`. Movimiento: solo el mapa y la línea de tiempo que avanza con el scroll. Sin etiquetas en mayúsculas sobre los títulos.
- Todo elemento visual nuevo del CV necesita su variante `print:`; el PDF es plano y en blanco a propósito.
- Los íconos de `skills.groups` y `thesis.pipeline` se asignan por orden (`SKILL_ICONS`, `STAGE_ICONS`): si reordenas el contenido, reordénalos.

## Despliegue

```
Visitante -> Cloudflare (DNS, TLS) -> Cloudflare Tunnel -> cloudflared -> landing:8080 (nginx)
Host / tailnet -> 127.0.0.1:8081 -> landing:8080 (nginx)
```

- Producción corre con Docker Compose en la Mac mini de Diego, desde este mismo checkout. Reconstruir `landing` aquí **publica en el sitio real**; un `git push` por sí solo no despliega nada.
- `landing`: build multi-stage (Node 22 -> `nginx-unprivileged`), puerto 8080 en el contenedor y `127.0.0.1:8081` en el host.
- `cloudflared`: conector del túnel. Los hostnames `diegomoreno.lat` y `www.diegomoreno.lat` se configuran en Cloudflare Zero Trust, no en el repo, y deben apuntar a `http://landing:8080` (red de Docker), no a `localhost`.
- Tailscale: acceso privado al host y, opcionalmente, vista previa con `tailscale serve http://127.0.0.1:8081`. **No** interviene en el tráfico público. El host ya usa `tailscale serve` y Funnel para otros servicios: revisa `tailscale serve status` antes de cambiarlo para no sobrescribirlos.

Verificación después de desplegar:

```bash
docker compose ps
curl -I http://127.0.0.1:8081/
curl -I https://diegomoreno.lat/
```

## Seguridad

- `CLOUDFLARED_TOKEN` vive en `.env` (ignorado por git y por Docker). No lo leas, imprimas ni subas; llega a `cloudflared` como variable de entorno `TUNNEL_TOKEN`, así que evita `docker compose config` y `docker inspect`, porque lo muestran.
- La CSP de `nginx.conf` solo permite recursos propios. Cualquier script, imagen, API, analítica o iframe externo queda bloqueado hasta actualizarla. Vite no aplica esta CSP: prueba esos cambios en el contenedor.
- En nginx, un `add_header` dentro de un `location` anula los heredados. El `location` de assets usa `add_header_inherit merge` (nginx 1.29.3+) para conservarlos; haz lo mismo en cualquier `location` nuevo con headers.
- Los contenedores corren con `read_only`, `cap_drop: ALL` y `no-new-privileges`. Si algo necesita escribir, usa `tmpfs` en lugar de quitar esas restricciones.

## Detalles a tener en cuenta

- Los archivos en `public/` no llevan hash y se sirven con caché de 1 año `immutable`: para reemplazar una imagen, usa un nombre nuevo.
- Tailwind 3 solo genera opacidades de la escala (múltiplos de 5). Para otros valores usa la forma arbitraria, como `text-ink/[0.72]`; `text-ink/72` no produce CSS.
