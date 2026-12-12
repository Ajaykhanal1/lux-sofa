<?php

/**
 * Restores a store export bundle (see export-db.php) into a project checkout.
 *
 * Usage: from the project root -> php path/to/sofa-shop-db-xxx/restore.php
 */
$bundle = __DIR__;
$root = rtrim($argv[1] ?? getcwd(), '/\\');

if (! is_dir($root.'/backend') || ! is_dir($root.'/frontend')) {
    exit("Run this from the project root (the folder containing backend/ and frontend/).\n");
}

if (! is_dir($bundle.'/payload')) {
    exit("payload/ not found next to this script - unzip the whole bundle first.\n");
}

$copy = function (string $from, string $to) use ($root): void {
    if (! is_file($from)) {
        return;
    }
    @mkdir(dirname($to), 0777, true);
    copy($from, $to);
    echo '  restored '.substr($to, strlen($root) + 1)."\n";
};

$copyDir = function (string $from, string $to) use ($copy): void {
    if (! is_dir($from)) {
        return;
    }
    $items = new RecursiveIteratorIterator(
        new RecursiveDirectoryIterator($from, FilesystemIterator::SKIP_DOTS)
    );
    foreach ($items as $item) {
        if ($item->isFile()) {
            $relative = str_replace('\\', '/', substr($item->getPathname(), strlen($from) + 1));
            $copy($item->getPathname(), $to.'/'.$relative);
        }
    }
};

echo "Restoring store data into {$root}\n";

$copyDir($bundle.'/payload/backend/data', $root.'/backend/data');
$copy($bundle.'/payload/frontend/src/data/products.ts', $root.'/frontend/src/data/products.ts');
$copyDir($bundle.'/payload/frontend/public/images', $root.'/frontend/public/images');
$copyDir($bundle.'/payload/frontend/public/uploads', $root.'/frontend/public/uploads');
$copy($bundle.'/payload/backend/database/database.sqlite', $root.'/backend/database/database.sqlite');

$run = function (string $command, string $cwd): int {
    echo "\$ $command\n";
    $process = proc_open($command, [1 => ['pipe', 'w'], 2 => ['pipe', 'w']], $pipes, $cwd);
    if (! is_resource($process)) {
        echo "  (could not run - skipped)\n";

        return 1;
    }
    foreach ([1, 2] as $stream) {
        while (($line = fgets($pipes[$stream])) !== false) {
            echo '  '.$line;
        }
        fclose($pipes[$stream]);
    }

    return proc_close($process);
};

$php = DIRECTORY_SEPARATOR === '\\' ? '"'.PHP_BINARY.'"' : escapeshellarg(PHP_BINARY);
$hasSqlite = in_array('sqlite', PDO::getAvailableDrivers(), true);

if (! is_file($root.'/backend/vendor/autoload.php')) {
    echo "\nInstalling backend dependencies...\n";
    $run('composer install --no-interaction', $root.'/backend');
}

if (! is_file($root.'/backend/.env')) {
    copy($root.'/backend/.env.example', $root.'/backend/.env');
    echo "\nCreated backend/.env from .env.example\n";
}

$env = (string) file_get_contents($root.'/backend/.env');
if (! preg_match('/^APP_KEY=.+$/m', $env)) {
    $run($php.' artisan key:generate --force', $root.'/backend');
}

$connection = preg_match('/^DB_CONNECTION=(.+)$/m', $env, $matches) ? trim($matches[1]) : 'sqlite';

if ($connection === 'sqlite' && ! $hasSqlite) {
    echo "\nPHP has no pdo_sqlite driver - skipping artisan migrate and the imports.\n";
    echo "Install it (Windows: enable extension=pdo_sqlite in php.ini) and re-run this script.\n";
} else {
    if ($connection === 'sqlite') {
        touch($root.'/backend/database/database.sqlite');
    } else {
        $run($php.' artisan db:create --no-interaction', $root.'/backend');
    }

    $run($php.' artisan migrate --force --no-interaction', $root.'/backend');
    $run($php.' artisan cms:import', $root.'/backend');
    $run($php.' artisan store:import', $root.'/backend');
}

if (! is_dir($root.'/frontend/node_modules')) {
    echo "\nInstalling frontend dependencies...\n";
    $run('npm install', $root.'/frontend');
}

echo "\nDone. Start the app with:  cd frontend && npm run dev:all\n";
echo "Backend: http://127.0.0.1:8000   Frontend: http://127.0.0.1:3000\n";
