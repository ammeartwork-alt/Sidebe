# SIDEB — a public listening room

Song lovers post the tracks that shaped them **and the reason behind them**.
Everyone can read everyone else's notes, like them, and follow the ears they
trust. Email sign-in, one responsive site, works on Android, iPhone and desktop.

Built with Next.js (App Router), PostgreSQL and Drizzle ORM.

---

## Make it public — step by step

The whole thing takes about 10 minutes and fits on free tiers.

### 1. Get the code onto your machine

```bash
git clone https://github.com/YOUR-USERNAME/sideb.git
cd sideb
npm install
```

### 2. Push the code to GitHub (skip if the repo already has it)

```bash
git init
git add -A
git commit -m "SIDEB listening room"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/sideb.git
git push -u origin main
```

`.env` is already ignored by `.gitignore`, so your local secrets never get
pushed. Commit `.env.example` instead — that one has no real values in it.

### 3. Create a hosted Postgres database

The local database is temporary — you need one that stays up. Pick any of
these free options:

- **Neon** — neon.tech → New Project → copy the *pooled* connection string
- **Supabase** — supabase.com → New project → Settings → Database → Connection string
- **Vercel Postgres** — vercel.com → Storage → Create Postgres

The string looks like
`postgresql://user:password@host/db?sslmode=require`. That is your
`DATABASE_URL`.

### 4. Create the tables in that new database

Run this once, from the project root, pasting your own connection string:

```bash
npx drizzle-kit push \
  --dialect=postgresql \
  --schema=./src/db/schema.ts \
  --url="postgresql://user:password@host:5432/sideb?sslmode=require"
```

This creates the `users`, `sessions`, `tracks`, `likes` and `follows` tables.

### 5. Import the repo into Vercel

1. Go to **vercel.com** → sign in with GitHub
2. **Add New → Project** → choose the `sideb` repo → **Import**
3. Open **Environment Variables** and add:

| Variable | Value |
|---|---|
| `DATABASE_URL` | your hosted Postgres string |
| `OWNER_EMAIL` | your own email |
| `SETUP_CODE` | a long private string |
| `NEXT_PUBLIC_SITE_URL` | `https://your-domain.vercel.app` |

4. Click **Deploy**. Build settings are detected automatically.

### 6. Claim the owner account

Open `https://your-domain.vercel.app/setup` and submit your own email and a
password. That account becomes the owner, gets the owner mark on its profile,
and unlocks the dashboard at `/admin` — where you can delete any post and
remove the demo listeners.

> Do this **before** you share the link. Until an owner exists, the first
> person to visit `/setup` becomes the owner, and after that ownership locks
> unless `SETUP_CODE` matches.

### 7. Add a real domain (optional)

Vercel → **Settings → Domains** → add your domain, then at your registrar:

```
A     @      76.76.21.21
CNAME www    cname.vercel-dns.com
```

HTTPS is issued automatically. No domain yet? The `vercel.app` URL is already
public and permanent.

### 8. Open the doors

Share the link. Anyone can sign up with any email address. It installs to a
home screen like an app:

- **Android (Chrome):** menu ⋮ → *Add to Home screen*
- **iPhone (Safari):** Share ↑ → *Add to Home Screen*

---

## Local development

```bash
cp .env.example .env     # then put a real DATABASE_URL in it
npm install
npx drizzle-kit push     # create tables in your local database
npm run dev              # http://localhost:3000
```

## Environment variables

| Variable | Status | What it does |
|---|---|---|
| `DATABASE_URL` | required | Hosted Postgres connection string |
| `OWNER_EMAIL` | recommended | Pins ownership to your address |
| `SETUP_CODE` | recommended | Stops anyone else claiming ownership |
| `NEXT_PUBLIC_SITE_URL` | optional | Share previews, robots.txt, sitemap |

Never commit `.env`. Add secrets in the Vercel dashboard instead.

## Routes

| Route | What it is |
|---|---|
| `/` | The feed — every track and the reason behind it |
| `/discover` | Every listener, with follow buttons |
| `/u/[handle]` | A person's profile, posted and liked tracks |
| `/quotes` | The quote wall |
| `/deploy` | This guide, rendered in the app |
| `/setup` | Claim the owner account |
| `/admin` | Owner dashboard — moderate posts, clear demo data |
| `/api/health` | Uptime check |

## Notes

- Email addresses are stored once for sign-in and are **never rendered on a
  public page**. Profiles are addressed by handle.
- Passwords are hashed with scrypt and a per-user salt.
- The seeded demo listeners have unloggable passwords so a public deployment
  has no shared login. Remove them from `/admin` when you go live.
