# Sofa One - API (backend)

Laravel 13 API backed by a MySQL database (`sofa_one`): the store documents
(products, orders, customers, admin content) live in the `store_documents` table, the
CMS documents in `cms_documents`. This project also owns the one-command setup flow
for the whole shop - the web app lives in [`../frontend`](../frontend) and is
cross-linked there.

## Requirements

| tool | version |
| --- | --- |
| PHP | 8.3+ (8.5 recommended) |
| Composer | 2.x |
| Node.js | 20+ (npm 10+) - only for the frontend |
| MySQL | 8.0+ |

The shop data lives in MySQL, so PHP needs the `pdo_mysql` extension.

## Quick start (any PC)

```bash
git clone <this-repo-url>
cd <repo-folder>
php backend/scripts/setup.php     # deps, .env, app key, database, frontend deps
cd frontend && npm run dev:all    # backend :8000 + frontend :3000
```

- Storefront: <http://127.0.0.1:3000>
- Admin panel: <http://127.0.0.1:3000/admin> - `admin@gmail.com` / `admin@123`
- API health: <http://127.0.0.1:8000/api/health>

`setup.php` does the boring parts: `composer install`, creates `backend/.env` from
`.env.example` (and generates `APP_KEY`), creates the MySQL database, runs the
migrations and imports the store + CMS documents, then `npm install` in `frontend/`.
Re-running it is safe.

Manual equivalent:

```bash
cd backend && composer install && cp .env.example .env && php artisan key:generate
cd backend && php artisan db:create && php artisan migrate --force && php artisan cms:import && php artisan store:import
cd ../frontend && npm install && npm run dev:all
```

## Where the data lives

| where | content |
| --- | --- |
| MySQL `sofa_one` -> `store_documents` | the store: products, categories, collections, orders, customers, reviews, admins, settings, homepage sections, navigation, footer, theme, banners, campaigns, promo codes |
| MySQL `sofa_one` -> `cms_documents` | CMS documents (draft + published) |
| `backend/data/*.json` | the seed the database is filled from (`php artisan store:import`, `php artisan cms:import`) |
| `backend/exports/` | generated backups (git-ignored) |

The database is the source of truth: the API reads and writes MySQL, and the JSON files
are only the seed a fresh clone starts from. Edit the shop through the admin panel (not
by hand) and back the database up with `composer export:db`.

## Sharing / backing up the data

```bash
cd backend && composer export:db
```

writes `backend/exports/sofa-shop-db-<timestamp>.zip` (data + media + a `restore.php`
one-command restore + `RESTORE.md`). Upload that zip to Drive and send the link.

## Troubleshooting

- **`could not find driver`** - PHP has no `pdo_mysql`. Enable `extension=pdo_mysql` in
  `php.ini`, and check `DB_HOST` / `DB_PORT` / `DB_DATABASE` in `backend/.env`.
- **Frontend shows no products** - the API must be running: `npm run dev:all` starts
  Laravel on `:8000`. `NEXT_PUBLIC_API_URL` overrides the API address (default
  `http://127.0.0.1:8000`).
- **Admin panel returns 401** - the token must match: `sofaone-admin-demo-token` in
  `frontend/src/lib/admin.ts` and `backend/config/admin.php` (`ADMIN_TOKEN`).
- **Port already in use** - change the ports in the `dev` and `dev:all` scripts in
  `frontend/package.json`.
- **Content not updated after an admin edit** - press "Sync catalog" in the admin panel,
  then commit `frontend/src/data/products.ts` and take a new `composer export:db` backup.

## Project layout

```
backend/
  app/         Http (Controllers, Middleware), Models, Services, Console/Commands, Providers
  routes/      api.php, web.php, console.php
  database/    migrations, seeders, factories
  data/        seed JSON the database is filled from
  scripts/     setup.php, export-db.php, restore.php
  config/ bootstrap/ public/ resources/ storage/ tests/ vendor/
  exports/     generated backups (git-ignored)
```
