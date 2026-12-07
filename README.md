# Mahdi Qurbani — Portfolio

Next.js (App Router) · TypeScript · React Three Fiber · Drei · Framer Motion · GSAP · Tailwind CSS

## Setup

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Before deploying

1. Replace `public/images/mahdi.jpg` with your photo.
2. Optional: add project screenshots to `public/images/projects/` and set `image` in `src/data/profile.ts`.
3. Add `githubUrl` / `liveUrl` to projects only when real URLs exist.
4. Set `NEXT_PUBLIC_SITE_URL` in `.env.local` for correct SEO metadata.

## Structure

```
src/
  app/            layout, page, global styles
  components/
    layout/       Navbar, Footer
    sections/     Hero, About, Skills, Projects, Experience, Contact
    three/        HeroScene, ContactScene (lazy-loaded, WebGL-only)
    ui/           shared UI pieces
  constants/      navigation links
  data/           profile content (single source of truth)
  hooks/          reduced motion, WebGL support
  types/          shared TypeScript types
```
