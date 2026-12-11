# Shahed Mohamed Al Swiket — Portfolio

Personal portfolio built with Next.js (App Router), TypeScript, Tailwind CSS v4 and Lucide icons. Deploys to Vercel as-is.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build (all pages are prerendered static)
```

## Editing content

All text lives in `src/content/`. Components read from these files, so you rarely need to touch them.

| File | What's in it |
|---|---|
| `site.ts` | Name, title, email, phone (`showPhone`), social links, nav items, color palette |
| `profile.ts` | About text, experience, education, leadership, goals |
| `skills.ts` | Skill categories (no proficiency levels, on purpose) |
| `projects.ts` | Project cards and case-study pages |
| `tech.ts` | Technology → brand icon mapping (simple-icons) |

### Common updates

- **CV:** put the PDF at `public/Shahed_Mohamed_Al_Swiket_CV.pdf` and rebuild. The Download CV buttons switch from "soon" to an active download automatically.
- **LinkedIn / GitHub:** set `href` in `socials` in `site.ts`.
- **Project screenshots and videos:** add files under `public/projects/<slug>/` and set `src` on the matching `media` item in `projects.ts`. The first image also becomes the card preview.
- **Project status:** change `status` once a project is confirmed complete.
- **Missing details:** a case-study section with `placeholder` (and no `body`) shows a "coming soon" box. Replace it with `body` text when the details are ready.
- **Contact form:** with no configuration, it opens the visitor's email app with the message filled in. To send messages directly, create a form endpoint (for example Formspree) and set `NEXT_PUBLIC_FORM_ENDPOINT` in Vercel.
- **SEO:** set `NEXT_PUBLIC_SITE_URL` to the deployed URL (used for canonical links, sitemap and Open Graph).

## Theme

- Tokens for both themes are CSS variables in `src/app/globals.css` (`[data-theme="dark"]` / `[data-theme="light"]`).
- An inline script (`src/lib/theme.ts`) sets the theme before first paint. It uses the saved choice, then the OS preference, then dark.
- `src/components/theme/` holds the toggle and the `useTheme` hook. The choice is saved to `localStorage`.
- The logo and toggle icons switch through CSS (`.theme-dark-only` / `.theme-light-only`), so they are right from the first frame.

## Logo assets

`assets-src/` holds the two supplied logo images. `node scripts/build-logos.mjs` regenerates the transparent PNGs in `public/brand/` and the app icons in `src/app/`.
