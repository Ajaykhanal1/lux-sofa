# Sofa One - storefront + admin panel (frontend)

Next.js 15 storefront and admin panel. It renders from `src/data/products.ts` and talks
to the Laravel API - the API, the database and the one-command setup live in
[`../backend`](../backend) and are cross-linked there.

## Requirements

| tool | version |
| --- | --- |
| Node.js | 20+ (npm 10+) |
| PHP + MySQL | only to run the API - see [`../backend/README.md`](../backend/README.md) |

## Quick start

```bash
cd frontend
npm install
npm run dev          # frontend only on :3000
```

or, with the API in the same terminal:

```bash
cd frontend
npm run dev:all      # backend :8000 + frontend :3000
```

- Storefront: <http://127.0.0.1:3000>
- Admin panel: <http://127.0.0.1:3000/admin> - `admin@gmail.com` / `admin@123`
- API health: <http://127.0.0.1:8000/api/health>

`NEXT_PUBLIC_API_URL` in `.env.local` overrides the API address (default
`http://127.0.0.1:8000`).

## Scripts

| script | what it does |
| --- | --- |
| `npm run dev` | Next.js dev server on `127.0.0.1:3000` |
| `npm run dev:all` | dev server + `php artisan serve` on `127.0.0.1:8000` (via `concurrently`) |
| `npm run build` | production build |
| `npm run start` | serve the production build |
| `npm run test` | vitest suite (`src/test/`) |
| `npm run lint` | eslint |
| `npm run format` | prettier |

## Where the data lives

| where | content |
| --- | --- |
| `src/data/products.ts` | the seed the storefront renders from (rewritten by "Sync catalog" in the admin) |
| `public/images/` | product images |
| `public/uploads/` | media uploaded through the admin panel |

The database is the source of truth - the API reads and writes MySQL and the JSON/TS
files here are only the seed a fresh clone starts from. Edit the shop through the admin
panel (not by hand).

## Project layout

```
frontend/
  src/app/         routes (one page.tsx per route, metadata lives there)
  src/components/  ui/ store/ pages/ admin/ - components only
  src/lib/         api clients, helpers, shared logic modules
  src/data/        generated seed data
  src/test/        test suites
  public/          images/ uploads/
  src/styles.css
```

## Built with

- Next.js App Router
- TypeScript
- React
- Tailwind CSS
- shadcn/ui (in `src/components/ui/`)
