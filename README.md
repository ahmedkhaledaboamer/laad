# LAAD — Website

Live Arc Architecture & Design Consultancy, Dubai.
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
| Services (16, in 4 groups) | `src/data/services.js` |
| Portfolio (LAAD + Group projects) | `src/data/projects.js` |
| Team | `src/data/team.js` |
| Testimonials | `src/data/testimonials.js` |
| Group companies, counters, About highlights | `src/data/group.js` |
| All photo URLs | `src/data/images.js` |
| Brand colours & fonts | `tailwind.config.js` |

## Before going live — ask LAAD for

1. **Original photos** of the projects, the team portraits (white chair shoot) and the UAE National Day team photo.
   Put them in `public/images/...` and update `src/data/images.js` (the current images are placeholders).
2. **Which phone number** stays on the site: +971 55 568 5634 (primary) and/or +971 52 270 3144 (`phoneAlt`).
3. **Real project names / locations** for the portfolio.
4. **Confirmed numbers** (projects delivered, clients, awards) to add to the counters in `src/data/group.js`.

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
