<?php

namespace App\Console\Commands;

use App\Models\CmsDocument;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Schema;
use Throwable;

class ImportCmsDocuments extends Command
{
    protected $signature = 'cms:import {--file= : Path to the cms.json file}';

    protected $description = 'Import the cms.json draft/published documents into the cms_documents table';

    public function handle(): int
    {
        try {
            if (! Schema::hasTable('cms_documents')) {
                $this->warn('cms_documents table is missing - run php artisan migrate first.');

                return self::SUCCESS;
            }
        } catch (Throwable) {
            $this->warn('No database connection - skipping the CMS import.');

            return self::SUCCESS;
        }

        $file = (string) ($this->option('file') ?: base_path('data/cms.json'));
        if (! is_file($file)) {
            $this->error("cms.json not found at {$file}");

            return self::FAILURE;
        }

        $documents = json_decode((string) file_get_contents($file), true);
        if (! is_array($documents)) {
            $this->error('cms.json does not contain valid JSON.');

            return self::FAILURE;
        }

        foreach ($documents as $key => $document) {
            CmsDocument::updateOrCreate(
                ['key' => (string) $key],
                [
                    'draft' => $document['draft'] ?? null,
                    'published' => $document['published'] ?? null,
                    'published_at' => $document['publishedAt'] ?? null,
                ],
            );
        }

        $this->info('Imported '.count($documents).' CMS documents.');

        return self::SUCCESS;
    }
}
