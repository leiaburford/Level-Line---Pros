# LevelLine Pros

Independent foundation repair and basement waterproofing contractor directory.

Homeowners can compare local specialists, regional soil and water-table notes, and typical cost ranges, then request a free inspection on a contractor profile. The brand is faceless: LevelLine Pros, placeholder domain `levellinepros.com`.

## Stack

- Next.js App Router, TypeScript, Tailwind CSS
- Postgres when `DATABASE_URL` is set; PGlite locally
- Stripe Checkout when `STRIPE_SECRET_KEY` is set; preview checkout otherwise saves the upgrade request without applying Featured or Sponsor tiers

## Local

```bash
npm install
npm run dev
```

Admin is token-protected. Set `LEVELLINE_ADMIN_TOKEN` or use the local development token shown on `/admin/login`.

## Optional environment variables

- `LEVELLINE_ADMIN_TOKEN` — admin dashboard token
- `STRIPE_SECRET_KEY` — enables live Stripe Checkout
- `STRIPE_WEBHOOK_SECRET` — verifies Stripe webhooks at `/api/stripe/webhook`

Sample contractor listings are fictional and labeled in the UI.
