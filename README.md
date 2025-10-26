# Seailles Limited Website (Next.js)

Modern, responsive website with dark mode, contact form (Formspree), and SEO meta/OG setup.

## Quickstart

```bash
npm install
npm run dev
```

## Deploy
- **Vercel**: Import this repo, no config required.
- **Netlify**: Build command `next build` and use Next adapter or `next export` for static.
- **Static**: `npx next export` then host the `out/` folder on any static host.

## Contact Form
- Replace the placeholder Formspree endpoint in `app/page.tsx`:  
  `action="https://formspree.io/f/your-form-id"`  
  with your real form ID from https://formspree.io/

## Brand
- Primary: `#0b1720` (ink), Accent: `#2DB6F0` / `#39c3ff`
- Fonts: Poppins (UI), Allura (script accents)
