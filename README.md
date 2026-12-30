# Chinmaya AUV website

The website of Team Chinmaya AUV, built with React, TypeScript, Vite and Tailwind CSS.

## Getting started

Requires Node.js 20.19+, 22.13+ or 24+.

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

## Scripts

| Command           | What it does                              |
| ----------------- | ----------------------------------------- |
| `npm run dev`     | Start the development server              |
| `npm run build`   | Type-check and build into `dist/`         |
| `npm run preview` | Serve the production build locally        |
| `npm run lint`    | Lint the TypeScript and React source      |

## Structure

- `src/pages/` – one component per page
- `src/App.tsx` – maps URL hashes (`#about`, `#dhruva-design`, …) to pages
- `src/components/layout/Navbar.tsx` – navigation
- `src/app/globals.css` – theme and animations
- `public/` – images, served from the site root
