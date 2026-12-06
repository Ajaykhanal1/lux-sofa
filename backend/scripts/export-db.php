<?php

/**
 * Bundles the live store data and product media into one shareable zip.
 *
 * Usage: php backend/scripts/export-db.php
 * Output: exports/sofa-shop-db-<timestamp>.zip
 */
$root = dirname(__DIR__, 2);
$outDir = $root.'/exports';

if (! is_dir($outDir)) {
    mkdir($outDir, 0777, true);
}

$zipPath = $outDir.'/sofa-shop-db-'.date('Ymd-His').'.zip';

$files = [
    'backend/data/admin.json' => 'payload/backend/data/admin.json',
    'backend/data/catalog.json' => 'payload/backend/data/catalog.json',
    'backend/data/cms.json' => 'payload/backend/data/cms.json',
    'backend/data/orders.json' => 'payload/backend/data/orders.json',
    'frontend/src/data/products.ts' => 'payload/frontend/src/data/products.ts',
    'backend/scripts/restore.php' => 'restore.php',
];

$dirs = [
    'frontend/public/images' => 'payload/frontend/public/images',
    'frontend/public/uploads' => 'payload/frontend/public/uploads',
];

$sqlite = $root.'/backend/database/database.sqlite';
if (is_file($sqlite) && filesize($sqlite) > 0) {
    $files['backend/database/database.sqlite'] = 'payload/backend/database/database.sqlite';
}

$zip = new ZipArchive;
if ($zip->open($zipPath, ZipArchive::CREATE | ZipArchive::OVERWRITE) !== true) {
    exit("Could not create {$zipPath}\n");
}

$added = 0;
$bytes = 0;

foreach ($files as $source => $target) {
    $path = $root.'/'.$source;
    if (! is_file($path)) {
        echo "skip (missing): {$source}\n";

        continue;
    }
    $zip->addFile($path, $target);
    $added++;
    $bytes += filesize($path);
}

foreach ($dirs as $source => $target) {
    $path = $root.'/'.$source;
    if (! is_dir($path)) {
        echo "skip (missing): {$source}\n";

        continue;
    }
    $items = new RecursiveIteratorIterator(
        new RecursiveDirectoryIterator($path, FilesystemIterator::SKIP_DOTS)
    );
    foreach ($items as $item) {
        if (! $item->isFile()) {
            continue;
        }
        $relative = str_replace('\\', '/', substr($item->getPathname(), strlen($path) + 1));
        $zip->addFile($item->getPathname(), $target.'/'.$relative);
        $added++;
        $bytes += $item->getSize();
    }
}

$store = json_decode((string) file_get_contents($root.'/backend/data/admin.json'), true);
$counts = [
    'products' => count($store['products'] ?? []),
    'categories' => count($store['categories'] ?? []),
    'collections' => count($store['collections'] ?? []),
    'orders' => count($store['orders'] ?? []),
    'customers' => count($store['customers'] ?? []),
    'reviews' => count($store['reviews'] ?? []),
];

$zip->addFromString('RESTORE.md', restoreReadme($counts, $added, $bytes));
$zip->close();

echo "\nBundle written: {$zipPath}\n";
echo 'Files: '.$added.'  (raw '.round($bytes / 1048576, 1).' MB, zip '.round(filesize($zipPath) / 1048576, 1)." MB)\n";

function restoreReadme(array $counts, int $added, int $bytes): string
{
    $rows = '';
    foreach ($counts as $label => $count) {
        $rows .= "| {$label} | {$count} |\n";
    }

    $readme = <<<'MD'
    # Lux Sofa - store data export

    Generated: {{NOW}}

    This bundle contains the **live store data** of the shop: products, categories,
    collections, orders, customers, reviews, admin accounts, homepage sections,
    navigation, footer, theme, banners, campaigns, promo codes, media metadata,
    plus every product image.

    ## What is inside

    | file | what it is |
    | --- | --- |
    | `payload/backend/data/admin.json` | the store: products, categories, collections, orders, customers, reviews, admins, settings, homepage sections, navigation, footer, theme, banners, campaigns, promo codes, attributes, specifications |
    | `payload/backend/data/catalog.json` | storefront catalog snapshot (site settings, shop categories, collections, products) |
    | `payload/backend/data/cms.json` | CMS documents (draft + published state of homepageSections, navigation, footer, theme, banners, campaigns, badges, pageContent) |
    | `payload/backend/data/orders.json` | orders list |
    | `payload/frontend/src/data/products.ts` | the storefront seed the Next.js site renders from |
    | `payload/frontend/public/images/` | product images (webp/png/jpg) |
    | `payload/frontend/public/uploads/` | media uploaded through the admin panel |
    | `payload/backend/database/database.sqlite` | the SQLite database file (only added when it is not empty) |
    | `restore.php` | one-command restore script |

    | row | count |
    | --- | --- |
    {{ROWS}}
    ## Restore (5 minutes)

    You need the project code as well (this bundle is the *data*, not the app).

    1. Unzip this bundle anywhere, e.g. `C:/projects/sofa-shop-db`.
    2. Open a terminal **in the project root** (the folder with `backend/` and `frontend/`) and run:

       ```bash
       php C:/projects/sofa-shop-db/restore.php
       ```

       The script copies the data and media into the project, creates `backend/.env`
       from `.env.example`, generates an `APP_KEY`, installs backend + frontend
       dependencies if they are missing, runs the database migrations and imports
       the CMS documents.

    3. Start everything from the project root:

       ```bash
       npm run dev
       ```

    4. Open http://127.0.0.1:3000 (storefront) and http://127.0.0.1:3000/admin (admin panel).

    ### Manual restore (if you prefer to do it by hand)

    - copy `payload/backend/data/*.json` -> `backend/data/`
    - copy `payload/frontend/src/data/products.ts` -> `frontend/src/data/products.ts`
    - copy `payload/frontend/public/images` -> `frontend/public/images`
    - copy `payload/frontend/public/uploads` -> `frontend/public/uploads`
    - `cd backend && composer install && cp .env.example .env && php artisan key:generate && touch database/database.sqlite && php artisan migrate`
    - `cd .. && npm install && npm run dev`

    ## Admin access

    - Email: `admin@gmail.com` - Password: `admin@123`
    - The admin API token is `luxsofa-admin-demo-token` (hardcoded in `frontend/src/lib/admin.ts`
      and `backend/config/admin.php`). Set `ADMIN_TOKEN` in `backend/.env` and update
      `frontend/src/lib/admin.ts` if you change it.

    ## Security

    This bundle contains the admin login, customer names, emails, phones, addresses and
    order history. Anyone with the link can read them, and the shared admin password is
    public. Change the admin password (and `ADMIN_TOKEN`) after restoring, and share the
    link only with people you trust.

    ## Troubleshooting

    - `could not find driver` / `no pdo_sqlite`: PHP has no SQLite driver. Enable it
      (`extension=pdo_sqlite` in `php.ini`, restart PHP), or set in `backend/.env`
      `SESSION_DRIVER=file`, `CACHE_STORE=file`, `QUEUE_CONNECTION=sync` - the shop data
      itself lives in `backend/data/*.json`, not in the database.
    - Admin panel returns 401: the API token must match. It is `luxsofa-admin-demo-token`
      in `frontend/src/lib/admin.ts` and `backend/config/admin.php` (`ADMIN_TOKEN`).
    - Products missing from the storefront: run `php artisan serve` so the API is up, then
      press "Sync catalog" in the admin panel to rewrite `frontend/src/data/products.ts`.
    MD;

    return str_replace(['{{NOW}}', '{{ROWS}}'], [date('Y-m-d H:i'), $rows], $readme);
}
