# InfoVibeX

A press release, news, and job listing platform built with Next.js 16 and Supabase. Anyone can create an
account and submit a press release or job listing; you approve them from `/admin` before they go live.
Only admins can publish news directly.

## Setup

### 1. Create a Supabase project

1. Go to https://supabase.com, create a free project.
2. In the SQL editor, run [`supabase/schema.sql`](supabase/schema.sql). This creates the `profiles` and
   `posts` tables, row-level security policies, and the `post-images` / `company-logos` storage buckets.
3. Go to Project Settings → API and copy the **Project URL** and **anon public key**.

### 2. Configure environment variables

Copy `.env.local.example` to `.env.local` and fill in your Supabase values:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### 3. Run locally

```bash
npm install
npm run dev
```

### 4. Make yourself an admin

Sign up for an account on the site, then in the Supabase SQL editor run:

```sql
update profiles set role = 'admin' where email = 'you@example.com';
```

You'll now see an **Admin** link in the header, with a review queue at `/admin` for approving or
rejecting submitted press releases and jobs. Admins can also publish News directly from `/submit`.

## Deploying to Netlify

1. Push this repo to GitHub.
2. In Netlify, "Import from Git" and select the repo — `netlify.toml` already configures the build
   (`@netlify/plugin-nextjs` handles Next.js SSR/ISR on Netlify).
3. Add the two `NEXT_PUBLIC_SUPABASE_*` environment variables in Netlify's Site settings → Environment
   variables.
4. Your custom domain `infovibex.com` is already pointed at Netlify — just add it under Domain settings
   if not already attached to this site.

## Content model

- **News** — admin-only, publishes immediately.
- **Press Releases** — anyone with an account can submit; goes to the admin queue as `pending` until
  approved.
- **Jobs** — same as press releases, plus company name, company logo (with required alt text), location,
  job type, salary range, and an apply URL. Job pages emit `JobPosting` structured data.

Every post type requires an image (or logo, for jobs) with alt text before it can be saved — this is
enforced in the submit form and server action for accessibility and SEO.

## SEO

- Per-page `<title>`/description via the Metadata API, canonical URLs, Open Graph + Twitter cards.
- `NewsArticle` / `Article` / `JobPosting` JSON-LD structured data on every detail page.
- Auto-generated `/sitemap.xml` (only includes approved posts) and `/robots.txt`.
- Semantic HTML, single `<h1>` per page, responsive images via `next/image` with mandatory alt text.

## AdSense

Once approved by Google AdSense, add your AdSense script/meta tag to `src/app/layout.tsx` (in the
`<head>`, or via the Metadata API's `other` field) and drop `<ins class="adsbygoogle">` units into
whichever pages/components you'd like — the layout is intentionally low-clutter so ads don't have to
compete with dense UI.
