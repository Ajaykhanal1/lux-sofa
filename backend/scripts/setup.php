<?php

/**
 * One-command setup for a fresh clone: dependencies, .env, app key, database, frontend deps.
 *
 * Usage: from the project root -> php backend/scripts/setup.php
 */
$root = dirname(__DIR__, 2);

if (! is_dir($root.'/backend') || ! is_dir($root.'/frontend')) {
    exit("Run this from the project root (the folder containing backend/ and frontend/).\n");
}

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
$backend = $root.'/backend';

echo "Setting up Sofa One in {$root}\n\n";

echo "-- backend dependencies\n";
$run('composer install --no-interaction --no-progress', $backend);

if (! is_file($backend.'/.env')) {
    copy($backend.'/.env.example', $backend.'/.env');
    echo "\nCreated backend/.env from .env.example\n";
}

echo "\n-- application key\n";
$env = (string) file_get_contents($backend.'/.env');
if (! preg_match('/^APP_KEY=.+$/m', $env)) {
    $run($php.' artisan key:generate --force', $backend);
}

echo "\n-- database\n";
$connection = preg_match('/^DB_CONNECTION=(.+)$/m', $env, $matches) ? trim($matches[1]) : 'sqlite';

if ($connection === 'sqlite') {
    @mkdir($backend.'/database', 0777, true);

    if (! is_file($backend.'/database/database.sqlite')) {
        touch($backend.'/database/database.sqlite');
        echo "Created backend/database/database.sqlite\n";
    }
}

if ($connection === 'sqlite' && ! in_array('sqlite', PDO::getAvailableDrivers(), true)) {
    echo "PHP has no pdo_sqlite driver - skipping migrations.\n";
    echo "The shop still works: sessions/cache run on files and the content lives in backend/data/*.json.\n";
    echo "To enable the database, enable extension=pdo_sqlite in php.ini and re-run this script.\n";
} else {
    $run($php.' artisan db:create --no-interaction', $backend);
    $run($php.' artisan migrate --force --no-interaction', $backend);
    $run($php.' artisan cms:import', $backend);
    $run($php.' artisan store:import', $backend);
}

echo "\n-- frontend dependencies\n";
if (! is_dir($root.'/frontend/node_modules')) {
    $run('npm install', $root.'/frontend');
} else {
    echo "node_modules already present - skipped.\n";
}

echo "\nSetup complete. Start the app with:  cd frontend && npm run dev:all\n";
echo "Storefront: http://127.0.0.1:3000    Admin: http://127.0.0.1:3000/admin\n";
