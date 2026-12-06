<?php

namespace App\Http\Controllers;

use App\Services\CmsService;
use App\Services\StoreService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Arr;
use Illuminate\Support\Facades\Cache;

class ContentController extends Controller
{
    public function __construct(
        private StoreService $store,
        private CmsService $cms,
    ) {}

    public function storefront(): JsonResponse
    {
        $payload = Cache::store('file')->remember($this->store->storefrontCacheKey(), 300, function (): array {
            $store = $this->store->store();
            $content = $this->cms->published();

            return $this->payload($store, $content);
        });

        return response()->json($payload);
    }

    public function preview(): JsonResponse
    {
        $store = $this->store->store();
        $content = $this->cms->draft();

        return response()->json($this->payload($store, $content) + ['preview' => true]);
    }

    public function content(): JsonResponse
    {
        return response()->json($this->cms->documents());
    }

    public function saveDraft(Request $request, string $key): JsonResponse
    {
        $document = $this->cms->saveDraft($key, $request->json()->all());

        return response()->json($document);
    }

    public function publish(string $key): JsonResponse
    {
        $document = $this->cms->publish($key);
        Cache::store('file')->forget($this->store->storefrontCacheKey());

        return response()->json($document);
    }

    public function discard(string $key): JsonResponse
    {
        return response()->json($this->cms->discard($key));
    }

    /**
     * @param  array<string, mixed>  $store
     * @param  array<string, mixed>  $content
     * @return array<string, mixed>
     */
    private function payload(array $store, array $content): array
    {
        return [
            'settings' => $store['settings'] ?? [],
            'homepageSections' => $content['homepageSections'] ?? [],
            'navigation' => $content['navigation'] ?? [],
            'footer' => $content['footer'] ?? [],
            'theme' => $content['theme'] ?? [],
            'banners' => $this->active((array) ($content['banners'] ?? [])),
            'campaigns' => $this->active((array) ($content['campaigns'] ?? [])),
            'badges' => $content['badges'] ?? [],
            'pageContent' => $content['pageContent'] ?? [],
            // Seeded rating/review counters were fabricated; real reviews are served by /api/reviews.
            'products' => array_map(
                fn (mixed $product): mixed => is_array($product) ? Arr::except($product, ['rating', 'reviews']) : $product,
                $store['products'] ?? [],
            ),
            'categories' => $store['categories'] ?? [],
            'collections' => $store['collections'] ?? [],
        ];
    }

    /**
     * @param  array<int, mixed>  $items
     * @return array<int, mixed>
     */
    private function active(array $items): array
    {
        $now = now()->getTimestamp();

        return array_values(array_filter($items, function (mixed $item) use ($now): bool {
            if (! is_array($item) || ($item['enabled'] ?? true) === false) {
                return false;
            }


            $startsAt = isset($item['startsAt']) ? strtotime((string) $item['startsAt']) : false;
            $endsAt = isset($item['endsAt']) ? strtotime((string) $item['endsAt']) : false;

            return (! $startsAt || $startsAt <= $now) && (! $endsAt || $endsAt >= $now);
        }));
    }
}
