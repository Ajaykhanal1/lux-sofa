# Lux Sofa - store + admin panel

Next.js storefront + Laravel 13 API with a JSON-file "database" (products, orders, customers,
admin content). Everything a new machine needs is in this repository - clone, run one command,
the shop is identical to the source machine.

## Requirements

| tool | version |
| --- | --- |
| PHP | 8.3+ (8.5 recommended) |
| Composer | 2.x |
| Node.js | 20+ (npm 10+) |

`pdo_sqlite` is optional - the shop data lives in `backend/data/*.json`, not in a database.

## Quick start (any PC)

```bash
git clone <this-repo-url>
cd <repo-folder>
php backend/scripts/setup.php     # deps, .env, app key, database, frontend deps
npm run dev                       # backend :8000 + frontend :3000
```

- Storefront: <http://127.0.0.1:3000>
- Admin panel: <http://127.0.0.1:3000/admin> - `admin@gmail.com` / `admin@123`
- API health: <http://127.0.0.1:8000/api/health>

`setup.php` does the boring parts: `composer install`, creates `backend/.env` from
`.env.example` (and generates `APP_KEY`), creates `backend/database/database.sqlite`, runs the
migrations and imports the CMS documents, then `npm install`. Re-running it is safe.

Manual equivalent:

```bash
cd backend && composer install && cp .env.example .env && php artisan key:generate
cd backend && touch database/database.sqlite && php artisan migrate --force && php artisan cms:import
cd .. && npm install && npm run dev
```

## Where the data lives

| file | content |
| --- | --- |
| `backend/data/admin.json` | the store: products, categories, collections, orders, customers, reviews, admins, settings, homepage sections, navigation, footer, theme, banners, campaigns, promo codes |
| `backend/data/catalog.json` | storefront catalog snapshot (site settings + collections + products) |
| `backend/data/cms.json` | CMS documents (draft + published) |
| `backend/data/orders.json` | orders list |
| `frontend/src/data/products.ts` | the seed the storefront renders from (rewritten by "Sync catalog" in the admin) |
| `frontend/public/images/` | product images |
| `frontend/public/uploads/` | media uploaded through the admin panel |

These files are the database and they are committed to git, so a clone already contains the
live shop. Edit them through the admin panel (not by hand) and commit the result.

## Sharing / backing up the data

```bash
npm run export:db
```

writes `exports/sofa-shop-db-<timestamp>.zip` (data + media + a `restore.php` one-command
restore + `RESTORE.md`). Upload that zip to Drive and send the link.

## Troubleshooting

- **`could not find driver`** - PHP has no `pdo_sqlite`. Enable `extension=pdo_sqlite` in
  `php.ini`, or keep the file-based `SESSION_DRIVER` / `CACHE_STORE` from `.env.example`.
- **Frontend shows no products** - the API must be running: `npm run dev` starts Laravel on
  `:8000`. `NEXT_PUBLIC_API_URL` overrides the API address (default `http://127.0.0.1:8000`).
- **Admin panel returns 401** - the token must match: `luxsofa-admin-demo-token` in
  `frontend/src/lib/admin.ts` and `backend/config/admin.php` (`ADMIN_TOKEN`).
- **Port already in use** - change the ports in the root `package.json` `dev` script and in
  `frontend/package.json`.
- **Content not updated after an admin edit** - press "Sync catalog" in the admin panel, then
  commit `frontend/src/data/products.ts` and `backend/data/*.json`.

## Project layout

```
backend/   Laravel 13 API (app/, routes/, database/, data/, scripts/)
frontend/  Next.js 15 storefront + admin panel (src/app, src/components, src/data, public/)
```
