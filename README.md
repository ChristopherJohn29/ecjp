# East Coast Junk Pros Website

Fast, conversion-optimized marketing site built with React + Vite. Bold navy + lime palette, lightweight CSS (no framework), and structured sections for high-intent local junk removal leads.

## Features
- Hero with value props & conversion CTAs
- Services grid & differentiators (Why Us)
- Step-by-step process
- Volume-based pricing tiers
- Testimonials & FAQ
- Strong final call-to-action banner
- Fully responsive (CSS grid + flex)

## Tech Stack
- React 18
- Vite 5 (fast dev + optimized build)
- Zero runtime CSS framework — handcrafted for performance

## Getting Started

### Install dependencies
```bash
npm install
```

### Run dev server
```bash
npm run dev
```
Then open the printed local URL (default: http://localhost:5173/)

### Build for production
```bash
npm run build
```

### Preview production build
```bash
npm run preview
```

## Image Placement
Project currently imports sample images (`image1.jpg`, `image2.jpg`, etc.). Replace with optimized, compressed marketing images (WebP preferred) for production.

## Deployment
You can deploy the `dist` folder to:
- Netlify (drag & drop or `netlify deploy`)
- Vercel (auto-detect Vite)
- Static hosting (S3, Cloudflare Pages, GitHub Pages)

## SEO Considerations
- Per-section SEO is managed with `SEOHead` and `seoMeta.js`.
- Defaults live in `index.html`; overrides are applied when users navigate to sections.
- LocalBusiness + Service JSON-LD added. Update placeholders with real business details.

### How to set/update SEO meta
1) Edit `src/seo/seoMeta.js` for each section key (home, services, pricing, process, areas, reviews, faq, cta).
2) Each section component includes `<SEOHead .../>` wired to that key. When the section is rendered, head tags are updated idempotently (no duplicates).

### Validate structured data
- Open the site URL in Google Rich Results Test and paste the HTML if local.
- Check `LocalBusiness/ProfessionalService`, `Service`, and `FAQPage` for errors.

### Run Lighthouse (Chrome)
1) Open the site in Chrome.
2) DevTools > Lighthouse > Categories: SEO + Best Practices + Performance.
3) Generate report. Target 100% SEO.

### Production caching
- See `docs/CACHING.md` for Netlify, Vercel, Nginx, and Apache examples.
- Ensure `index.html` is not long‑cached; hashed assets can be 30+ days.

## Next Enhancements (Suggestions)
- Add booking form / link to scheduling tool (e.g., Calendly, Workiz, Jobber)
- Integrate Google Reviews widget
- Add analytics (GA4 / Plausible)
- Add structured data (LocalBusiness, Service)
- Lazy-load offscreen images with `loading="lazy"`

---
Built for speed & clarity. Optimize copy & CTAs based on customer feedback.
