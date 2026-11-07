# Z-Hams — marketing site

Company website for Z-Hams, a software company in Chennai. The visual system is built from the faceted logo.
Next.js (App Router) + TypeScript + Tailwind CSS v4, exported as static HTML.

---

## Run it locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
```

Other scripts:

| Command          | What it does                                                     |
| ---------------- | ---------------------------------------------------------------- |
| `npm run build`  | Production build. Writes the static site to `out/`.              |
| `npm run lint`   | ESLint.                                                          |
| `npm run icons`  | Regenerates the favicon and Apple touch icon from `public/logo.png`. |

To preview the production build: `npm run build`, then serve the `out/` folder
with any static server (for example `npx serve out`).

---

## Swap in real photos

Every image slot is already wired to a file in `public/images/`. Until a file
exists, a pale-taupe placeholder is shown in its place. To add a photo, drop a
file with the **exact** name below into `public/images/` and rebuild (or restart
`npm run dev`). No code changes needed.

| File                | Where it appears                         | Ratio |
| ------------------- | ---------------------------------------- | ----- |
| `lokesh.jpg`        | Founders (home and About)                | 3:4   |
| `aravindh.jpg`      | Founders (home and About)                | 3:4   |
| `vettri-selvam.jpg` | Founders (home and About)                | 3:4   |
| `team.jpg`          | About, whole team                        | 16:10 |

Founders and the team photo are hidden until `showPeople` is set to `true` in `src/lib/team.ts`.

Case study screenshots live in `public/images/work/` and are referenced directly from the
case study pages and `src/components/mockups/WorkScreens.tsx`.

Recommended sizes are in [`public/images/README.md`](public/images/README.md).
Photos show in full colour inside a 2px ink frame.

The logo lives at `public/logo.png`. If you replace it, run `npm run icons` to
regenerate the favicon. The social preview image is drawn in code
(`src/app/opengraph-image.tsx`) and rebuilds automatically.

---

## Connect the contact form

The form posts to [Web3Forms](https://web3forms.com) (free, no backend needed).

1. Go to web3forms.com, enter the inbox that should receive enquiries, and copy the **access key** they email you.
2. Copy `.env.example` to `.env.local` and paste the key:

   ```bash
   NEXT_PUBLIC_FORM_KEY=your-access-key-here
   ```

3. Restart `npm run dev`. Submissions now arrive in that inbox.

The access key is designed to be public, so it is fine that it ships in the
browser bundle. Without a key, the form shows a friendly "not connected yet"
message pointing visitors to your email address.

---

## Edit content

- **Contact details, social links, site URL:** `src/lib/site.ts` (leave a value `""` to hide it)
- **Services (home tiles, menu, service pages, FAQs):** `src/lib/services.ts`
- **Founders and team size:** `src/lib/team.ts`
- **Case studies:** project facts in `src/lib/work.ts`; pages in `src/app/work/<slug>/page.tsx`
- **Page copy:** each route in `src/app/` (about, careers, contact, privacy, terms) and the home sections in `src/components/home/`
- **Colours, fonts, angles, motion:** design tokens at the top of `src/app/globals.css`


---

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. On [vercel.com](https://vercel.com), choose **Add New → Project** and import the repository. Vercel detects Next.js automatically; keep the default settings.
3. Under **Environment Variables**, add:
   - `NEXT_PUBLIC_FORM_KEY` = your Web3Forms key
   - `NEXT_PUBLIC_SITE_URL` = your production URL, e.g. `https://zhams.com`
4. Click **Deploy**. Add your custom domain under **Settings → Domains**.

Every push to the main branch redeploys automatically, including new photos.

### Netlify (alternative)

Build command `npm run build`, publish directory `out`, and add the same two
environment variables.

---

## Project structure

```
src/
  app/
    layout.tsx          fonts, metadata, Navbar + Footer, Organization JSON-LD
    page.tsx            home page
    services/           overview + [slug] pages (one per registered activity)
    work/               work index + case studies (jass-hospital, healthcare-app)
    about/ careers/ contact/ privacy/ terms/
    not-found.tsx       branded 404
    sitemap.ts robots.ts
    globals.css         design tokens, facet animation, reduced-motion rules
  components/
    brand/              FacetMark (logo as animated facets), HeroMark
    home/               home page sections (also reused on inner pages)
    mockups/            coded device frames and service scenes
    contact/            ContactForm (Web3Forms)
    layout/             Navbar (with services mega-menu), Footer
    ui/                 Button, Eyebrow, PageHeader, Faq, FacetList, ImageSlot, Input …
  lib/                  site.ts, services.ts, team.ts, work.ts
public/
  logo.png
  images/               drop photos here
```

## Before launch

- The healthcare app is under NDA: keep its name, client and core idea off the site (see the note in `src/lib/work.ts`).
- Confirm JASS Hospital is happy to be named and linked as a case study.
- After company registration, add "Pvt Ltd" and the CIN to the footer (see comment in `Footer.tsx`) and `legalName` to the JSON-LD in `layout.tsx`.
- Have a lawyer review `/privacy` and `/terms`.
- Confirm the promises on the home page, service timelines, tools lists and support FAQs match how you actually work.
