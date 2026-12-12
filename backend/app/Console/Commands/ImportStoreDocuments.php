<?php

namespace App\Console\Commands;

use App\Models\StoreDocument;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Schema;
use Throwable;

class ImportStoreDocuments extends Command
{
    protected $signature = 'store:import {--data= : Path to the data directory}';

    protected $description = 'Import the store JSON files into the store_documents table';

    public function handle(): int
    {
        try {
            if (! Schema::hasTable('store_documents')) {
                $this->warn('store_documents table is missing - run php artisan migrate first.');

                return self::SUCCESS;
            }
        } catch (Throwable) {
            $this->warn('No database connection - skipping the store import.');

            return self::SUCCESS;
        }

        $dataPath = rtrim((string) ($this->option('data') ?: config('store.data_path', base_path('data'))), '/\\');
        $imported = 0;

        foreach (['admin' => 'admin.json', 'catalog' => 'catalog.json', 'orders' => 'orders.json'] as $key => $file) {
            $path = $dataPath.'/'.$file;

            if (! is_file($path)) {
                $this->warn("{$file} not found - skipped.");

                continue;
            }

            $data = json_decode((string) file_get_contents($path), true);

            if (! is_array($data)) {
                $this->error("{$file} does not contain valid JSON.");

                return self::FAILURE;
            }

            StoreDocument::updateOrCreate(['key' => $key], ['data' => $data]);
            $imported++;
        }

        $this->info('Imported '.$imported.' store documents.');

        return self::SUCCESS;
    }
}
