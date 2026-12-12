<?php

/**
 * Bundles the live store data and product media into one shareable zip.
 *
 * Usage: composer export:db
 * Output: backend/exports/sofa-shop-db-<timestamp>.zip
 */
$root = dirname(__DIR__, 2);
$outDir = $root.'/backend/exports';

if (! is_dir($outDir)) {
    mkdir($outDir, 0777, true);
}

$zipPath = $outDir.'/sofa-shop-db-'.date('Ymd-His').'.zip';

$dataFiles = [
    'backend/data/admin.json' => 'payload/backend/data/admin.json',
    'backend/data/catalog.json' => 'payload/backend/data/catalog.json',
    'backend/data/cms.json' => 'payload/backend/data/cms.json',
    'backend/data/orders.json' => 'payload/backend/data/orders.json',
];

$files = [
    'frontend/src/data/products.ts' => 'payload/frontend/src/data/products.ts',
    'backend/scripts/restore.php' => 'restore.php',
];

$dirs = [
    'frontend/public/images' => 'payload/frontend/public/images',
    'frontend/public/uploads' => 'payload/frontend/public/uploads',
];

// The database is the source of truth, so the bundle is written from it - the JSON
// files on disk are only a seed and can be stale.
$documents = readDatabaseDocuments($root.'/backend/.env');

if ($documents === []) {
    $files += $dataFiles;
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

$store = $documents['admin'] ?? json_decode((string) file_get_contents($root.'/backend/data/admin.json'), true);
$counts = [
    'products' => count($store['products'] ?? []),
    'categories' => count($store['categories'] ?? []),
    'collections' => count($store['collections'] ?? []),
    'orders' => count($store['orders'] ?? []),
    'customers' => count($store['customers'] ?? []),
    'reviews' => count($store['reviews'] ?? []),
];

if ($documents !== []) {
    foreach (['admin' => 'admin.json', 'catalog' => 'catalog.json', 'orders' => 'orders.json', 'cms' => 'cms.json'] as $key => $file) {
        if (! isset($documents[$key])) {
            continue;
        }

        $target = 'payload/backend/data/'.$file;
        $json = encodeJson($documents[$key])."\n";
        $zip->addFromString($target, $json);
        $added++;
        $bytes += strlen($json);
        echo "written from the database: {$target}\n";
    }
}

$zip->addFromString('RESTORE.md', restoreReadme($counts, $added, $bytes));
$zip->close();

echo "\nBundle written: {$zipPath}\n";
echo 'Files: '.$added.'  (raw '.round($bytes / 1048576, 1).' MB, zip '.round(filesize($zipPath) / 1048576, 1)." MB)\n";

/**
 * Read the store and CMS documents straight out of the configured MySQL database.
 *
 * @return array<string, array<mixed>>
 */
function readDatabaseDocuments(string $envFile): array
{
    if (! is_file($envFile)) {
        return [];
    }

    $env = (string) file_get_contents($envFile);
    $value = function (string $key, string $default = '') use ($env): string {
        return preg_match('/^'.preg_quote($key, '/').'=(.*)$/m', $env, $matches) ? trim($matches[1]) : $default;
    };

    if ($value('DB_CONNECTION', 'sqlite') !== 'mysql') {
        echo "The database is not MySQL - exporting the JSON files as they are.\n";

        return [];
    }

    $host = $value('DB_HOST', '127.0.0.1');
    $port = $value('DB_PORT', '3306');
    $database = $value('DB_DATABASE');

    try {
        $pdo = new PDO(
            "mysql:host={$host};port={$port};dbname={$database};charset=utf8mb4",
            $value('DB_USERNAME'),
            $value('DB_PASSWORD'),
            [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION],
        );
    } catch (Throwable $e) {
        echo 'Could not reach the database ('.$e->getMessage().") - exporting the JSON files as they are.\n";

        return [];
    }

    $documents = [];

    foreach ($pdo->query('select `key`, data from store_documents') as $row) {
        $documents[$row['key']] = json_decode((string) $row['data'], true);
    }

    $cms = [];
    foreach ($pdo->query('select `key`, draft, published, published_at, updated_at from cms_documents') as $row) {
        $cms[$row['key']] = [
            'draft' => json_decode((string) $row['draft'], true),
            'published' => json_decode((string) $row['published'], true),
            'publishedAt' => $row['published_at'],
            'updatedAt' => $row['updated_at'],
        ];
    }

    if ($cms !== []) {
        $documents['cms'] = $cms;
    }

    echo 'Read '.count($documents)." documents from the database `{$database}`.\n";

    return $documents;
}

/**
 * @param  array<mixed>|string|int|float|bool|null  $value
 */
function encodeJson(array|string|int|float|bool|null $value): string
{
    return json_encode(
        $value,
        JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR,
    );
}

function restoreReadme(array $counts, int $added, int $bytes): string
{
    $rows = '';
    foreach ($counts as $label => $count) {
        $rows .= "| {$label} | {$count} |\n";
    }

    $readme = <<<'MD'
    # Sofa One - store data export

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

    3. Start everything from the `frontend/` folder:

       ```bash
       cd frontend && npm run dev:all
       ```

    4. Open http://127.0.0.1:3000 (storefront) and http://127.0.0.1:3000/admin (admin panel).

    ### Manual restore (if you prefer to do it by hand)

    - copy `payload/backend/data/*.json` -> `backend/data/`
    - copy `payload/frontend/src/data/products.ts` -> `frontend/src/data/products.ts`
    - copy `payload/frontend/public/images` -> `frontend/public/images`
    - copy `payload/frontend/public/uploads` -> `frontend/public/uploads`
    - `cd backend && composer install && cp .env.example .env && php artisan key:generate && php artisan db:create && php artisan migrate && php artisan cms:import && php artisan store:import`
    - `cd frontend && npm install && npm run dev:all`

    ## Admin access

    - Email: `admin@gmail.com` - Password: `admin@123`
    - The admin API token is `sofaone-admin-demo-token` (hardcoded in `frontend/src/lib/admin.ts`
      and `backend/config/admin.php`). Set `ADMIN_TOKEN` in `backend/.env` and update
      `frontend/src/lib/admin.ts` if you change it.

    ## Security

    This bundle contains the admin login, customer names, emails, phones, addresses and
    order history. Anyone with the link can read them, and the shared admin password is
    public. Change the admin password (and `ADMIN_TOKEN`) after restoring, and share the
    link only with people you trust.

    ## Troubleshooting

    - `could not find driver`: PHP has no MySQL driver. Enable it
      (`extension=pdo_mysql` in `php.ini`, restart PHP), or set in `backend/.env`
      `SESSION_DRIVER=file`, `CACHE_STORE=file`, `QUEUE_CONNECTION=sync` - the shop data
      itself lives in the MySQL database (`sofa_one`), not in the JSON files.
    - Admin panel returns 401: the API token must match. It is `sofaone-admin-demo-token`
      in `frontend/src/lib/admin.ts` and `backend/config/admin.php` (`ADMIN_TOKEN`).
    - Products missing from the storefront: run `php artisan serve` so the API is up, then
      press "Sync catalog" in the admin panel to rewrite `frontend/src/data/products.ts`.
    MD;

    return str_replace(['{{NOW}}', '{{ROWS}}'], [date('Y-m-d H:i'), $rows], $readme);
}
