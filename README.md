# Bibek Kumar Sah — Portfolio

A responsive Next.js portfolio with a “Monochrome Noir — Cinematic Engineering” visual system, editorial monochrome portraits, a research-focused AI/ML case study, and profile metadata for search and LLM crawlers.

## Run locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Build and checks

```bash
npm run lint
npx tsc --noEmit
npm run build
npm start
```

## Update portfolio information

- Edit personal information, profiles, projects, skills, and copy in `src/data/profile.ts`.
- The home page is `src/app/page.tsx`.
- The prescription project case study is `src/app/projects/prescription-ai/page.tsx`.
- Design tokens and responsive styles are in `src/styles/_tokens.scss` and `src/app/globals.scss`.
- The optimized portrait asset is `public/images/bibek-kumar-sah.webp`.

## Before deployment

Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS origin, for example `https://portfolio.example.com`. This value supplies canonical metadata and the absolute URLs in `sitemap.xml` and `robots.txt`. Without it, the site still runs, but the sitemap contains no URLs and canonical metadata is omitted.

The contact form opens a prefilled message in the visitor’s email app; it does not send or store form data on a server. The email address comes from the public GitHub profile README.

<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> 7fd6dc2b (This is my portfolio)
The contact form sends messages through Resend’s server-side API to the address in `src/data/profile.ts`. The visitor’s email is set as the reply-to address. The portfolio app does not store submitted messages.

To enable delivery:

1. Create a Resend API key and verify a sender domain/address with Resend.
2. Copy `.env.example` to `.env.local` and set `RESEND_API_KEY` and `CONTACT_FROM_EMAIL`.
3. Add both variables as server-side environment variables in the production hosting dashboard. Never expose the API key with a `NEXT_PUBLIC_` prefix or commit it to source control.

Until these variables are configured, the form displays an error and visitors can use the direct email link.

The downloadable resume is `public/Bibek_Kumar_Sah.pdf`.
<<<<<<< HEAD
=======
No resume file was present in the supplied materials or the reviewed public repositories, so the site does not offer a fabricated download. Add a verified PDF at `public/resume.pdf` and link it from the hero or contact section when one is available.
>>>>>>> 24b6454d (this is for testing portfolio)
=======
>>>>>>> 7fd6dc2b (This is my portfolio)

## Motion and accessibility

GSAP and ScrollTrigger coordinate clipped section-heading reveals, portrait masks, and content transitions. Lenis is connected to the GSAP ticker on desktop. Small screens use native scrolling, and `prefers-reduced-motion` disables the animation setup. The page content remains server-rendered and readable without the animation script.
