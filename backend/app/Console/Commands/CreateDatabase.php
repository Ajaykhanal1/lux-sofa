<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use PDO;

class CreateDatabase extends Command
{
    protected $signature = 'db:create';

    protected $description = 'Create the configured MySQL database if it does not exist';

    public function handle(): int
    {
        if (config('database.default') !== 'mysql') {
            $this->info('The default connection is not mysql - nothing to create.');

            return self::SUCCESS;
        }

        $name = (string) config('database.connections.mysql.database');

        if ($name === '') {
            $this->error('DB_DATABASE is not set.');

            return self::FAILURE;
        }

        $host = (string) config('database.connections.mysql.host');
        $port = (string) config('database.connections.mysql.port');

        try {
            $pdo = new PDO(
                "mysql:host={$host};port={$port};charset=utf8mb4",
                (string) config('database.connections.mysql.username'),
                (string) config('database.connections.mysql.password'),
                [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION],
            );
            $pdo->exec("CREATE DATABASE IF NOT EXISTS `{$name}` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci");
        } catch (\Throwable $e) {
            $this->error('Could not create the database: '.$e->getMessage());

            return self::FAILURE;
        }

        $this->info("Database `{$name}` is ready.");

        return self::SUCCESS;
    }
}
