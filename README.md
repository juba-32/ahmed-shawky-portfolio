# Ahmed Shawky: Executive Portfolio

Next.js (App Router), TypeScript, Tailwind CSS v4, next-intl, next-themes, Framer Motion, Lucide.

## Run

Requires Node.js 20.9 or newer.

    npm install
    npm run dev        # http://localhost:3000
    npm run build && npm start
    npm run typecheck

## Edit content

| What | Where |
| --- | --- |
| Email, phone, WhatsApp, LinkedIn, portrait, headline numbers, graduation year | `src/data/personal-info.ts` |
| Positions, dates, employers, logos | `src/data/experience.ts` |
| All visible text, English and Arabic (including responsibilities and company names) | `src/messages/en.json`, `src/messages/ar.json` |
| Expertise cards and icons | `src/data/expertise.ts` |
| Colours for both themes | top of `src/app/globals.css` |
| Photo, logos, social share images | `public/images/` |

An empty email or phone shows "To be added". Once an email is set, the main contact button opens it.

To add a confirmed employer: add its id to `CompanyId` in `src/types`, add it to `companies` in
`src/data/experience.ts`, set it on the positions, and add its name under `experience.companies` in both message files.

The share images `og-en.jpg` and `og-ar.jpg` are static. Replace them if the name, title or photo changes.

## Deploy

Set `NEXT_PUBLIC_SITE_URL` to the live address before building (see `.env.example`). It drives canonical links,
the sitemap and social previews. The site needs a Node host (Vercel, Netlify or a server running `npm start`),
because language routing uses `src/proxy.ts`.

## Before going live

- [ ] Add email, and confirm the phone / WhatsApp number
- [ ] Confirm employer names for 2011–2026
- [ ] Add responsibilities for the three earliest roles
- [ ] Replace the two placeholder logos (`AK`, `AE`)
- [ ] Review the written copy (introduction, pillars, contact text) in both languages
