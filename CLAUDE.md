# GSN Construction website

Live site: https://gsnconstructionwa.com. The current design is on branch `redesign/conversion-site`; `master` still holds the previous design.

## Run locally

```
npm install
npm run dev
```

Needs a `.env.local` in the project root with the `VITE_FIREBASE_*` values (names in `.env.example`). It is not in git. Without it the site opens, but reviews and live chat do not work. Never commit `.env.local`: this repository is public.

## Where things are

- `src/site/` - pages, header, hero, sections, lead form, footer
- `src/lib/content.ts` - company data, services, texts
- `src/config/site.ts` - hero video, tracking IDs, form endpoint
- `src/lib/tracking.ts` - Google tags; nothing loads while the IDs are empty
- `admin-panel/` - separate chat admin app with its own `.env.local`

## Rules

- Keep the original logo and the blue and white brand.
- Never invent reviews, ratings, years of experience, licenses, guarantees or statistics.
- The hero video must autoplay on phones and desktop, including with "reduce motion" on.
- The lead form shows success only after the server accepts it. Do not send test leads: they reach the client's inbox.
- Files in `/videos`, `/images`, `/projects` and `/assets` are cached for one year. When replacing one, use a new file name.

## Publish

Pushing to GitHub does not update the live site. It is published by hand to the Vercel project `gsn-construction-provisorio`:

1. Make sure `.env.local` is present, then `npm run build`. Building without it breaks reviews and chat on the live site.
2. Copy the contents of `dist/` plus `vercel.json` to a clean folder.
3. In that folder: `npx vercel link`, choose the project, delete any `.env*` file it creates, then `npx vercel deploy --prod`.

Ask before publishing.
