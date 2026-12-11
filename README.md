# WhatNext? — Your future. Your possibilities.

Interactive major-discovery app for high school students and applicants.
Next.js 14 (App Router) · TypeScript · Tailwind CSS · Framer Motion · Lucide.

## Run locally
```bash
npm install
npm run dev   # http://localhost:3000
```

## Deploy (GitHub → Vercel)
1. Create a GitHub repo and push this folder (see commands below).
2. On vercel.com choose **Add New → Project**, import the repo, keep the defaults (Framework: Next.js), click **Deploy**.
3. Every `git push` to `main` redeploys automatically.

```bash
git init && git add . && git commit -m "WhatNext? v0.1"
git branch -M main
git remote add origin https://github.com/<you>/whatnext.git
git push -u origin main
```

## Structure
- `lib/data.ts` — categories, interests, majors (edit here to add content or translate to Turkish)
- `lib/engine.ts` — explainable recommendation engine (swap `scoreMajor` to upgrade later)
- `lib/store.tsx` — saved majors, comparison, assessment, explored fields (localStorage)
- `components/` — Hero3D, Ambient background, Tilt, Magnetic, Radar, cards, shell
- `app/` — landing, `/discover`, `/categories`, `/interests`, `/majors`, `/majors/[slug]`, `/results`, `/compare`, `/my-path`

## Next steps
Supabase for accounts and synced saves, FastAPI for a smarter recommender, Turkish i18n, university-specific curricula.
