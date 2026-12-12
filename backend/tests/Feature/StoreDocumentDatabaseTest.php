<?php

namespace Tests\Feature;

use App\Models\StoreDocument;
use App\Services\StoreService;
use PDO;
use Tests\TestCase;

class StoreDocumentDatabaseTest extends TestCase
{
    private string $originalConnection;

    protected function setUp(): void
    {
        parent::setUp();

        $this->originalConnection = (string) config('database.default');

        // A dedicated test database - the live shop database is never touched.
        config([
            'database.connections.mysql_test' => array_merge(
                config('database.connections.mysql'),
                ['database' => 'sofa_one_test'],
            ),
            'database.default' => 'mysql_test',
        ]);

        if (! $this->createTestDatabase()) {
            $this->restoreConnection();

            $this->markTestSkipped('MySQL is not reachable - skipping the database test.');
        }

        $this->artisan('migrate', ['--force' => true])->assertSuccessful();
        $this->artisan('store:import')->assertSuccessful();
    }

    protected function tearDown(): void
    {
        $this->restoreConnection();

        parent::tearDown();
    }

    public function test_the_store_json_files_are_imported_into_the_database(): void
    {
        $this->assertSame(3, StoreDocument::query()->count());

        $admin = StoreDocument::query()->where('key', 'admin')->first();

        $this->assertNotNull($admin);
        $this->assertNotEmpty($admin->data['products']);
        $this->assertArrayHasKey('categories', $admin->data);

        $catalog = StoreDocument::query()->where('key', 'catalog')->first();

        $this->assertNotNull($catalog);
        $this->assertArrayHasKey('site', $catalog->data);
    }

    public function test_the_store_service_reads_the_store_from_the_database(): void
    {
        $marker = [['id' => 'db-only-product', 'title' => 'From the database']];

        StoreDocument::query()->where('key', 'admin')->update(['data' => ['products' => $marker]]);

        $store = app(StoreService::class)->store();

        $this->assertSame($marker, $store['products']);
    }

    private function restoreConnection(): void
    {
        config(['database.default' => $this->originalConnection]);
    }

    private function createTestDatabase(): bool
    {
        $connection = (array) config('database.connections.mysql_test');

        try {
            $pdo = new PDO(
                sprintf('mysql:host=%s;port=%s;charset=utf8mb4', $connection['host'], $connection['port']),
                (string) $connection['username'],
                (string) $connection['password'],
                [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION],
            );
            $pdo->exec(sprintf(
                'CREATE DATABASE IF NOT EXISTS `%s` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci',
                $connection['database'],
            ));
        } catch (\Throwable) {
            return false;
        }

        return true;
    }
}
