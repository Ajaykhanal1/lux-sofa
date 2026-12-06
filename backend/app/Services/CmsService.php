<?php

namespace App\Services;

use App\Models\CmsDocument;
use Illuminate\Support\Facades\Schema;

class CmsService
{
    public const KEYS = ['homepageSections', 'navigation', 'footer', 'theme', 'banners', 'campaigns', 'badges', 'pageContent'];

    private string $path;

    public function __construct(private StoreService $store)
    {
        $this->path = (string) config('store.data_path', base_path('data')).'/cms.json';
    }

    /**
     * @return array<string, array{key: string, draft: mixed, published: mixed, publishedAt: ?string, updatedAt: ?string}>
     */
    public function documents(): array
    {
        $stored = $this->read();
        $defaults = $this->store->store();
        $documents = [];

        foreach (self::KEYS as $key) {
            $fallback = $defaults[$key] ?? [];
            $document = $stored[$key] ?? [];
            $documents[$key] = [
                'key' => $key,
                'draft' => $document['draft'] ?? $fallback,
                'published' => $document['published'] ?? $fallback,
                'publishedAt' => $document['publishedAt'] ?? null,
                'updatedAt' => $document['updatedAt'] ?? null,
            ];
        }

        return $documents;
    }

    /** @return array<string, mixed> */
    public function published(): array
    {
        return array_map(fn (array $document): mixed => $document['published'], $this->documents());
    }

    /** @return array<string, mixed> */
    public function draft(): array
    {
        return array_map(fn (array $document): mixed => $document['draft'], $this->documents());
    }

    public function saveDraft(string $key, mixed $value): array
    {
        $this->assertKey($key);
        $documents = $this->documents();
        $documents[$key]['draft'] = $value;
        $documents[$key]['updatedAt'] = now()->toIso8601String();
        $this->write($documents, $key);

        return $documents[$key];
    }

    public function publish(string $key): array
    {
        $this->assertKey($key);
        $documents = $this->documents();
        $documents[$key]['published'] = $documents[$key]['draft'];
        $documents[$key]['publishedAt'] = now()->toIso8601String();
        $documents[$key]['updatedAt'] = now()->toIso8601String();
        $this->write($documents, $key);

        $store = $this->store->store();
        $store[$key] = $documents[$key]['published'];
        $this->store->saveStore($store);

        return $documents[$key];
    }

    public function discard(string $key): array
    {
        $this->assertKey($key);
        $documents = $this->documents();
        $documents[$key]['draft'] = $documents[$key]['published'];
        $documents[$key]['updatedAt'] = now()->toIso8601String();
        $this->write($documents, $key);

        return $documents[$key];
    }

    private function assertKey(string $key): void
    {
        abort_unless(in_array($key, self::KEYS, true), 404);
    }

    /** @return array<string, array<string, mixed>> */
    private function read(): array
    {
        if ($this->usingDatabase()) {
            $documents = [];
            foreach (CmsDocument::all() as $document) {
                $documents[$document->key] = [
                    'draft' => $document->draft,
                    'published' => $document->published,
                    'publishedAt' => $document->published_at?->toIso8601String(),
                    'updatedAt' => $document->updated_at?->toIso8601String(),
                ];
            }

            return $documents;
        }

        if (! file_exists($this->path)) {
            return [];
        }

        $decoded = json_decode((string) file_get_contents($this->path), true);

        return is_array($decoded) ? $decoded : [];
    }

    /**
     * @param  array<string, array<string, mixed>>  $documents
     */
    private function write(array $documents, ?string $key = null): void
    {
        if ($this->usingDatabase()) {
            foreach ($key === null ? $documents : [$key => $documents[$key]] as $key => $document) {
                CmsDocument::updateOrCreate(
                    ['key' => $key],
                    [
                        'draft' => $document['draft'],
                        'published' => $document['published'],
                        'published_at' => $document['publishedAt'] ?? null,
                    ],
                );
            }

            return;
        }

        file_put_contents(
            $this->path,
            json_encode($documents, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR)."\n",
        );
    }

    private function usingDatabase(): bool
    {
        try {
            return Schema::hasTable('cms_documents');
        } catch (\Throwable) {
            return false;
        }
    }
}
