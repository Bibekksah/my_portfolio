# Bibek Kumar Sah Portfolio

A Next.js portfolio for [bibekkumarsah0.com.np](https://bibekkumarsah0.com.np). The site uses the Monochrome Noir design system, SCSS, GSAP, and Lenis. It runs on Cloudflare Workers through OpenNext.

## Local development

Use Node.js 22.12 or newer for Wrangler.

```sh
npm ci
npm run dev
npm run lint
npm run typecheck
npm run build
```

Visit [localhost:3000](http://localhost:3000). Run `npm start` to serve the Next.js production build locally.

## Content

- Update shared biography, projects, and profiles in `src/data/profile.ts`. The original résumé is `public/Bibek_Kumar_Sah.pdf`.
- Add a case study in `src/data/projects.ts`. The projects index, static project route, and sitemap read that collection. Include the repository and demo URLs when you have a public project link to share.
- Add a journal entry as an MDX file under `src/content/journal/`. Import it in `src/data/journal.ts` and register a unique URL slug, title, description, and publication date in `YYYY-MM-DD` format. Add an optional `modified` date when you revise an article. Start the MDX body with level-two headings. The article template provides the H1, byline, and publication date. The journal index and sitemap update from the same registry.
- Declare new top-level pages in `src/lib/seo.ts` so the sitemap and metadata use the same URLs. Link to those pages from relevant portfolio content.

## Cloudflare Workers

1. Check that `wrangler.jsonc` points at the existing `my-portfolio` Worker and the Cloudflare dashboard routes the production domain to it.
2. If you use Workers Builds, configure `NEXT_PUBLIC_SITE_URL` and `GOOGLE_SITE_VERIFICATION` under **Build variables and secrets** when needed. The production URL is the default when the site URL variable is absent or invalid. Preview builds can use the same production canonical origin.
3. Set `RESEND_API_KEY` as a Worker secret and `CONTACT_FROM_EMAIL` as a Worker variable with a verified Resend sender. The contact API sends through Resend. The site also links directly to the public email address.
4. Run `npm run preview` to build and test on the local Workers runtime. For a manual deployment, run `npm run build:cloudflare` and then `npm run deploy`. For a Workers Builds deployment, use those as the build and deploy commands.
5. Verify the production homepage, a project, a journal article, `/sitemap.xml` and `/robots.txt` after publishing. Check that Cloudflare serves the current documents and permits Googlebot to fetch them.

<<<<<<< HEAD
<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> 7fd6dc2b (This is my portfolio)
The contact form sends messages through Resend’s server-side API to the address in `src/data/profile.ts`. The visitor’s email is set as the reply-to address. The portfolio app does not store submitted messages.
=======
Portrait variants and the social card are shipped as static assets. Google Fonts are self-hosted in the Next.js build output.
>>>>>>> a4238c80 (updating SEO performance)

[Cloudflare OpenNext setup](https://developers.cloudflare.com/workers/framework-guides/web-apps/opennext/) · [OpenNext environment variables](https://opennext.js.org/cloudflare/howtos/env-vars)

## Google Search Console

1. Add a **Domain** property for `bibekkumarsah0.com.np`. Copy the TXT record from Search Console into Cloudflare DNS and select **Verify**.
2. To verify with an HTML tag, add a **URL-prefix** property for `https://bibekkumarsah0.com.np/`. Set `GOOGLE_SITE_VERIFICATION` to the tag’s content value in the build environment, rebuild and deploy, then select **Verify**.
3. Submit `https://bibekkumarsah0.com.np/sitemap.xml` under **Sitemaps**. Use **URL Inspection** to test the homepage and request indexing. Inspect an example case study and article to check that Google can fetch them and sees the intended canonical URL.

<<<<<<< HEAD
The downloadable resume is `public/Bibek_Kumar_Sah.pdf`.
<<<<<<< HEAD
=======
No resume file was present in the supplied materials or the reviewed public repositories, so the site does not offer a fabricated download. Add a verified PDF at `public/resume.pdf` and link it from the hero or contact section when one is available.
>>>>>>> 24b6454d (this is for testing portfolio)
=======
>>>>>>> 7fd6dc2b (This is my portfolio)

## Motion and accessibility

GSAP and ScrollTrigger coordinate clipped section-heading reveals, portrait masks, and content transitions. Lenis is connected to the GSAP ticker on desktop. Small screens use native scrolling, and `prefers-reduced-motion` disables the animation setup. The page content remains server-rendered and readable without the animation script.
=======
[Search Console ownership verification](https://support.google.com/webmasters/answer/9008080) · [Google sitemap submission](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap#submit-your-sitemap-to-google)
>>>>>>> a4238c80 (updating SEO performance)
