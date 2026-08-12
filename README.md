# ENOTECH ENGINEERS — Building Repair

A cinematic, WebGL-driven static website built with React, Vite, Tailwind CSS,
Three.js / React Three Fiber, and GSAP + ScrollTrigger.

## Run locally

```
npm install
npm run dev
```

Then open the printed local URL (usually http://localhost:5173).

## Production build

```
npm run build
npm run preview
```

`npm run build` outputs a fully static `dist/` folder — upload its contents
to any static host (Netlify, Vercel, S3, etc.), no server or backend needed.

## Replacing imagery

Every image on the site is referenced from `src/data/images.js`. The current
set uses real, relevant construction / engineering / repair photography
(free-license stock photos, sourced from Pexels) since no actual Enotech
project photographs were supplied — run through a duotone filter defined in
`src/styles/globals.css` as `.img-industrial`) since no real Enotech project
photographs were supplied. To swap in real company photos:

1. Drop the files into `public/images/`.
2. Update the matching key in `src/data/images.js` to point at
   `/images/your-file.webp`.
3. Optionally remove the `.img-industrial` duotone treatment in
   `IndustrialImage.jsx` once real photography is in place.

## Structure

- `src/components/` — one component per section (Hero, Services, Contact, etc.)
- `src/scenes/` — the procedural Three.js structural model + camera rig
- `src/animations/` — GSAP timeline builders (intro, hero, horizontal scroll, scroll reveals)
- `src/data/` — company info, services, and the image config, all centralized

## Notes

- No gradients are used anywhere — solid colors only, per the brief's palette.
- No company history, stats, certifications, or clients are stated anywhere;
  only the information actually supplied (services, contact details, GST/GEMS)
  appears on the site.
- Respects `prefers-reduced-motion` (shortened intro, no pinned scroll-jacking).
- Custom cursor is desktop-only; mobile gets touch-friendly interactions and a
  simplified intro.
