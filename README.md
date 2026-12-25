# Apex Aora — Website

Architecture and interior design, Dubai.
React 18 + Vite + Tailwind CSS 3 + Framer Motion + Lenis (smooth scroll).

## Run

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production files in dist/
```

## Where to change things

| What | File |
|---|---|
| Phones, email, address, Instagram, taglines | `src/data/siteConfig.js` |
| Services (in 4 groups) | `src/data/services.js` |
| Concept Explorer | `src/data/concepts.js` |
| Team | `src/data/team.js` |
| Testimonials | `src/data/testimonials.js` |
| Disciplines, About highlights | `src/data/group.js` |
| All photo URLs | `src/data/images.js` |
| Brand colours & fonts | `tailwind.config.js` (and `src/styles/*.css`) |
| Logo mark | `public/images/logo/apex-aora-mark.webp` |

## Apex Aora AI (`/ai`)

The page sends the visitor's words and photo to `/api/concept`, which asks Claude for a design concept and returns it.
Without a key, or if Claude is not available, the built-in engine (`src/lib/conceptEngine.js`) answers with a "Quick draft".

1. Create a key in the Claude Console and set a monthly spend limit there.
2. On this computer: copy `.env.example` to `.env.local`, add the key, restart `npm run dev`.
3. On Vercel: add `ANTHROPIC_API_KEY` under Project > Settings > Environment Variables, then redeploy.

| What | File |
|---|---|
| Instructions to the AI, answer format, visitor limits | `server/concept.js` |
| Photos the AI may choose from | `src/data/imageLibrary.js` |
| Browser side and fallback | `src/lib/conceptClient.js` |

Never put the key in `src/` or in a variable that starts with `VITE_`. The function is set up for Vercel; on another host
the page uses the built-in engine until the function is added there.

## Before going live

1. **Contact details** in `src/data/siteConfig.js`. Until `whatsapp` is set, the forms open WhatsApp with no recipient.
2. **Domain**: `SITE_URL` in `src/data/seo.js`.
3. **Images**: photos are free stock (see `IMAGE-SOURCES.md`). Confirm the right to use the hero photo, and replace the rest with your own projects over time.
4. **Team and testimonials**: both sections are hidden until `team.js` and `testimonials.js` have real entries. When they return, update the section numbers (`n="…"`).

## Interaction notes

- Preloader, custom cursor, magnetic buttons, smooth scroll, pinned horizontal portfolio,
  scroll-linked quote and the footer curtain reveal are all switched off or simplified
  automatically for touch devices and for visitors with "reduce motion" enabled.
- The contact form opens WhatsApp with the visitor's details pre-filled (no backend needed).

## Performance & SEO

- Images are WebP in `public/images/` (largest ~190 KB). Add new images as `.webp`.
- The home page renders the first screen first; everything below loads as a separate chunk (`src/pages/HomeRest.jsx`).
  The Studio, AI and booking pages are loaded only when opened.
- `npm run build` also runs `scripts/seo.mjs`, which writes a static HTML file per page with its own title,
  description, canonical and social tags, plus `sitemap.xml`, `robots.txt` and FAQ structured data.
- Page titles and descriptions live in `src/data/seo.js`.
- **Before going live:** set `SITE_URL` in `src/data/seo.js` to the real domain.
- `public/_redirects` (Netlify) and `vercel.json` (Vercel) are included so every URL works on those hosts.
