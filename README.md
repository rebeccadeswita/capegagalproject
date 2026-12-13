# capegagalproject

A platform for people who have failed and want to start again. Each person sets a goal, picks their own target date, breaks it into milestones, and posts tangible proof of progress (public or private). Completed goals verified by the team by December 2027 are eligible for the grand prize, awarded in January 2028.

The platform runs in Bahasa Indonesia and English.

## Stack

- [Next.js](https://nextjs.org) (App Router, TypeScript) for the website
- [Supabase](https://supabase.com) for accounts, database and photo storage
- [Vercel](https://vercel.com) for hosting

## Design reference

`design/prototype.html` is the clickable prototype the MVP is based on. Open it in a browser.

## Running locally

```bash
npm install
cp .env.example .env.local   # then fill in the Supabase values
npm run dev
```

Open http://localhost:3000.

## MVP scope (pilot, December 2026)

- Email sign-up (magic link) and a profile with "my story"
- Goals with a self-chosen date and milestones
- Progress posts with text, a number and one photo; public or private
- Community feed with cheers
- Indonesian and English
- Badges: Rise Again, First Step, Achieved
- Landing page with waitlist and grand prize rules

## Database setup

Run each file in `supabase/migrations/` once, in order, in the Supabase dashboard: SQL Editor > New query > paste > Run.

- `0001_waitlist.sql`: the pilot waitlist. Visitors can add themselves; only you can see the list (Table Editor > waitlist).

## Deploying on Vercel

1. Import this repository in Vercel.
2. Under Environment Variables, add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` (the publishable key).
3. Deploy. Every push to `main` redeploys automatically.
