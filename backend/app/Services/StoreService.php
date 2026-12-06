<?php

namespace App\Services;

use Illuminate\Support\Arr;
use Illuminate\Support\Facades\Cache;
use RuntimeException;

class StoreService
{
    private string $dataPath;

    private string $catalogPath;

    private string $ordersPath;

    private string $storePath;

    private string $sourcePath;

    private string $uploadsPath;

    private string $publicPath;

    public function __construct()
    {
        $this->dataPath = (string) config('store.data_path', base_path('data'));
        $this->catalogPath = $this->dataPath.'/catalog.json';
        $this->ordersPath = $this->dataPath.'/orders.json';
        $this->storePath = $this->dataPath.'/admin.json';
        $this->sourcePath = (string) config('store.source_path', base_path('../frontend/src/data/products.ts'));
        $this->uploadsPath = (string) config('store.uploads_path', base_path('../frontend/public/uploads'));
        $this->publicPath = base_path('../frontend/public');
    }

    /** @return array<string, mixed> */
    public function catalog(): array
    {
        if (! file_exists($this->catalogPath)) {
            throw new RuntimeException('Catalog missing. Restore backend/data/catalog.json before starting the store API.');
        }

        return $this->readJson($this->catalogPath);
    }

    /** @return array<int, array<string, mixed>> */
    public function orders(): array
    {
        if (! file_exists($this->ordersPath)) {
            $this->writeJson($this->ordersPath, []);
        }

        return array_values($this->readJson($this->ordersPath));
    }

    /**
     * @param  array<int, array<string, mixed>>  $orders
     */
    public function saveOrders(array $orders): void
    {
        $this->writeJson($this->ordersPath, array_values($orders));
    }

    /** @return array<string, mixed> */
    public function store(): array
    {
        if (! file_exists($this->storePath)) {
            $this->writeJson($this->storePath, $this->defaultStore());
        }

        $store = $this->readJson($this->storePath);
        $original = $store;
        $defaults = $this->defaultStore();
        $missing = array_diff_key($defaults, $store);

        if ($missing !== []) {
            $store = array_merge($defaults, $store);
        }
        if (isset($defaults['settings'])) {
            $store['settings'] = array_merge($defaults['settings'], (array) ($store['settings'] ?? []));
        }

        if ($store !== $original) {
            $this->saveStore($store);
        }

        return $store;
    }

    /**
     * @param  array<string, mixed>  $store
     */
    public function saveStore(array $store): void
    {
        $this->writeJson($this->storePath, $store);
        Cache::store('file')->forget($this->storefrontCacheKey());
    }

    public function storefrontCacheKey(): string
    {
        return 'storefront.published.'.sha1($this->dataPath);
    }

    /**
     * @param  array<string, mixed>  $store
     */
    public function syncStorefront(array $store): void
    {
        $source = (string) file_get_contents($this->sourcePath);
        $catalog = $this->catalog();

        $categories = array_map(
            fn (array $category): array => Arr::except($category, ['filter']),
            $store['categories'] ?? [],
        );

        $source = $this->replaceBlock(
            $source,
            'export const shopCategories: Omit<Collection, "filter">[] = ',
            "\n\nexport const collections",
            $categories,
        );
        $source = $this->replaceBlock(
            $source,
            'export const collections: Collection[] = ',
            "\n\nexport const categories",
            $store['collections'] ?? [],
        );
        $source = $this->replaceBlock(
            $source,
            'export const products: Product[] = ',
            "\n\nexport const featuredProducts",
            $store['products'] ?? [],
        );
        file_put_contents($this->sourcePath, $source);

        $this->writeJson($this->catalogPath, [
            'site' => $catalog['site'] ?? [],
            'shopCategories' => $categories,
            'collections' => $store['collections'] ?? [],
            'products' => $store['products'] ?? [],
        ]);
    }

    /**
     * @param  array<string, mixed>  $store
     */
    public function syncSettings(array $store): void
    {
        $source = (string) file_get_contents($this->sourcePath);

        file_put_contents($this->sourcePath, $this->replaceBlock(
            $source,
            'export const site = ',
            "\n\nexport const shopCategories",
            $store['settings'] ?? [],
        ));

        $catalog = $this->catalog();
        $catalog['site'] = $store['settings'] ?? [];
        $this->writeJson($this->catalogPath, $catalog);
    }

    public function uploadsPath(): string
    {
        return $this->uploadsPath;
    }

    /** @return array<int, array{id: string, name: string, url: string, createdAt: string, readonly: bool}> */
    public function projectImages(): array
    {
        $images = [];
        $extensions = ['avif', 'gif', 'jpeg', 'jpg', 'png', 'svg', 'webp'];
        if (! is_dir($this->publicPath)) {
            return [];
        }

        $iterator = new \RecursiveIteratorIterator(new \RecursiveDirectoryIterator($this->publicPath));
        foreach ($iterator as $file) {
            if (! $file->isFile() || ! in_array(strtolower($file->getExtension()), $extensions, true)) {
                continue;
            }
            $relativePath = str_replace('\\', '/', substr($file->getPathname(), strlen($this->publicPath) + 1));
            $images[] = [
                'id' => 'project-'.sha1($relativePath),
                'name' => $relativePath,
                'url' => '/'.$relativePath,
                'createdAt' => '',
                'readonly' => true,
            ];
        }

        usort($images, fn (array $a, array $b): int => strcmp($a['name'], $b['name']));

        return $images;
    }

    public function nowIso(): string
    {
        return gmdate('Y-m-d\TH:i:s.v\Z');
    }

    /**
     * @param  array<string, mixed>  $item
     */
    public function itemKey(array $item): string
    {
        foreach (['id', 'number', 'slug', 'email'] as $key) {
            if (isset($item[$key])) {
                return (string) $item[$key];
            }
        }

        return '';
    }

    private function defaultStore(): array
    {
        $catalog = $this->catalog();
        $orders = $this->orders();
        $customers = [];

        foreach ($orders as $order) {
            $email = $order['customer']['email'] ?? null;
            if (! is_string($email) || $email === '' || isset($customers[$email])) {
                continue;
            }

            $customers[$email] = [
                'id' => 'customer-'.(count($customers) + 1),
                'name' => $order['customer']['name'] ?? '',
                'email' => $email,
                'phone' => $order['customer']['phone'] ?? '',
                'city' => $order['customer']['city'] ?? '',
                'createdAt' => $order['createdAt'] ?? $this->nowIso(),
            ];
        }

        $colors = $catalog['products'][0]['colors'] ?? [];
        $values = [];
        foreach (array_values((array) $colors) as $index => $color) {
            $values[] = [
                'id' => 'color-'.$index,
                'value' => 'Finish '.($index + 1),
                'color' => $color,
            ];
        }

        return [
            'products' => $catalog['products'] ?? [],
            'categories' => $catalog['shopCategories'] ?? [],
            'collections' => $catalog['collections'] ?? [],
            'orders' => $orders,
            'customers' => array_values($customers),
            'reviews' => [],
            'admins' => [[
                'id' => 'admin-1',
                'name' => 'Store Admin',
                'email' => 'admin@gmail.com',
                'password' => 'admin@123',
                'role' => 'superadmin',
            ]],
            'posts' => [],
            'pages' => [],
            'media' => [],
            'messages' => [],
            'deals' => [],
            'flashSaleIds' => [],
            'promoCodes' => [],
            'specifications' => [],
            'attributes' => [[
                'id' => 'attribute-color',
                'name' => 'Color',
                'type' => 'swatches',
                'values' => $values,
            ]],
            'settings' => array_merge([
                'seoTitle' => (string) (($catalog['site']['fullName'] ?? 'Lux Sofa').' – Sofas, Beds & Wardrobes'),
                'seoDescription' => 'Shop handcrafted sofas, beds, wardrobes and dining furniture in Kathmandu.',
            ], $catalog['site'] ?? []),
            'paymentQr' => [],
            'homepageSections' => $this->defaultHomepageSections($catalog),
            'navigation' => $this->defaultNavigation($catalog['site'] ?? []),
            'footer' => $this->defaultFooter($catalog['site'] ?? []),
            'theme' => $this->defaultTheme(),
            'banners' => [],
            'campaigns' => [],
            'badges' => [
                ['id' => 'badge-best-seller', 'label' => 'Best Seller', 'tone' => 'brand', 'enabled' => true],
                ['id' => 'badge-hot-deal', 'label' => 'Hot Deal', 'tone' => 'sale', 'enabled' => true],
                ['id' => 'badge-new-arrival', 'label' => 'New Arrival', 'tone' => 'sky', 'enabled' => true],
                ['id' => 'badge-trending', 'label' => 'Trending', 'tone' => 'brand', 'enabled' => true],
                ['id' => 'badge-limited-stock', 'label' => 'Limited Stock', 'tone' => 'sale', 'enabled' => true],
            ],
            'testimonials' => [],
            'pageContent' => (object) [],
        ];
    }

    /**
     * @param  array<string, mixed>  $catalog
     * @return array<int, array<string, mixed>>
     */
    private function defaultHomepageSections(array $catalog): array
    {
        $products = array_values((array) ($catalog['products'] ?? []));
        $site = (array) ($catalog['site'] ?? []);
        $promos = array_values((array) ($site['promos'] ?? []));
        $hero = (array) ($site['hero'] ?? []);

        $slides = [];
        if (! empty($hero['main'])) {
            $slides[] = [
                'image' => $hero['main'],
                'mobileImage' => '',
                'title' => 'Handcrafted Sofas for Modern Living',
                'subtitle' => 'Lux Sofa Kathmandu',
                'description' => 'Premium sofas, beds and wardrobes made for Nepali homes.',
                'buttonText' => 'Explore Sofa Sets',
                'buttonLink' => '/shop?collection=sofa-sets',
                'align' => 'left',
                'position' => 'center',
            ];
        }
        foreach (array_slice($promos, 0, 3) as $promo) {
            $slides[] = [
                'image' => (string) ($promo['image'] ?? ''),
                'mobileImage' => '',
                'title' => (string) ($promo['title'] ?? ''),
                'subtitle' => (string) ($promo['off'] ?? '').' off',
                'description' => (string) ($promo['detail'] ?? ''),
                'buttonText' => 'Shop now',
                'buttonLink' => '/shop?collection=sale-offers',
                'align' => 'left',
                'position' => 'center',
            ];
        }

        $bestSellerIds = $this->productIdsWithBadge($products, 'Best Seller');
        $hotDealIds = $this->productIdsWithBadge($products, 'Hot Deal');
        $featuredIds = array_values(array_map(
            fn (array $product): string => (string) ($product['id'] ?? ''),
            array_filter($products, fn (array $product): bool => ! empty($product['featured'])),
        ));
        $categoryItems = array_values((array) ($catalog['shopCategories'] ?? []));

        return [
            [
                'id' => 'home-categories',
                'type' => 'categories',
                'position' => 1,
                'enabled' => true,
                'title' => 'Shop by category',
                'subtitle' => '',
                'description' => '',
                'config' => ['items' => $categoryItems],
            ],
            [
                'id' => 'home-hero',
                'type' => 'hero',
                'position' => 2,
                'enabled' => true,
                'title' => 'Handcrafted Sofas for Modern Living',
                'subtitle' => 'Lux Sofa Kathmandu',
                'description' => 'Premium sofas, beds and wardrobes made for Nepali homes.',
                'config' => ['autoplay' => true, 'interval' => 6000, 'transition' => 'fade', 'slides' => $slides],
            ],
            [
                'id' => 'home-services',
                'type' => 'services',
                'position' => 3,
                'enabled' => true,
                'title' => 'Why choose us',
                'subtitle' => '',
                'description' => '',
                'config' => ['items' => [
                    ['icon' => 'package', 'title' => 'Delivery Guarantee', 'description' => 'Scheduled delivery across Nepal'],
                    ['icon' => 'truck', 'title' => 'Free Delivery', 'description' => 'Within Kathmandu Valley'],
                    ['icon' => 'rotate', 'title' => 'Custom Furniture', 'description' => 'Made to your size and fabric'],
                    ['icon' => 'credit-card', 'title' => 'Cash on Delivery', 'description' => 'Pay when your furniture arrives'],
                    ['icon' => 'shield', 'title' => '15-Year Warranty', 'description' => 'On sofa frames and foam'],
                ]],
            ],
            [
                'id' => 'home-deals',
                'type' => 'deals',
                'position' => 4,
                'enabled' => true,
                'title' => 'Hot Deals',
                'subtitle' => 'Limited time offers',
                'description' => 'Save on handcrafted favourites while stock lasts.',
                'config' => [
                    'mode' => 'manual',
                    'productIds' => array_slice($hotDealIds, 0, 6),
                    'limit' => 6,
                    'discountPercent' => 0,
                    'showCountdown' => false,
                    'endsAt' => '',
                ],
            ],
            [
                'id' => 'home-best-sellers',
                'type' => 'bestsellers',
                'position' => 5,
                'enabled' => true,
                'title' => 'Best Sellers',
                'subtitle' => 'Our top picks',
                'description' => 'The pieces customers keep coming back for.',
                'config' => ['mode' => 'manual', 'productIds' => array_slice($bestSellerIds, 0, 12), 'limit' => 12],
            ],
            [
                'id' => 'home-new-arrivals',
                'type' => 'newarrivals',
                'position' => 6,
                'enabled' => true,
                'title' => 'New Arrivals',
                'subtitle' => 'Recently added',
                'description' => 'Fresh designs added to the showroom floor.',
                'config' => ['mode' => 'auto', 'productIds' => [], 'limit' => 8, 'dateRangeDays' => 90],
            ],
            [
                'id' => 'home-featured',
                'type' => 'featured',
                'position' => 7,
                'enabled' => true,
                'title' => 'Featured Products',
                'subtitle' => 'Editor picks',
                'description' => 'A curated selection from our collection.',
                'config' => ['mode' => 'manual', 'productIds' => array_slice($featuredIds, 0, 12), 'limit' => 12],
            ],
            [
                'id' => 'home-promos',
                'type' => 'promos',
                'position' => 8,
                'enabled' => true,
                'title' => 'Promotions',
                'subtitle' => '',
                'description' => '',
                'config' => ['items' => $promos],
            ],
            [
                'id' => 'home-testimonials',
                'type' => 'testimonials',
                'position' => 9,
                'enabled' => false,
                'title' => 'Customer Testimonials',
                'subtitle' => 'Real reviews from real customers',
                'description' => 'Approved reviews submitted by customers.',
                'config' => ['source' => 'reviews', 'limit' => 6, 'items' => []],
            ],
        ];
    }

    /**
     * @param  array<int, array<string, mixed>>  $products
     * @return array<int, string>
     */
    private function productIdsWithBadge(array $products, string $label): array
    {
        return array_values(array_map(
            fn (array $product): string => (string) ($product['id'] ?? ''),
            array_filter($products, fn (array $product): bool => (($product['badge']['label'] ?? '') === $label)),
        ));
    }

    /** @param  array<string, mixed>  $site */
    private function defaultNavigation(array $site): array
    {
        return [
            'logo' => (string) ($site['name'] ?? 'Lux Sofa'),
            'sticky' => false,
            'showSearch' => true,
            'showWishlist' => true,
            'showAccount' => true,
            'showCart' => true,
            'announcements' => [
                ['label' => 'Monthly Deals & Discounts', 'icon' => 'gift', 'href' => '/shop?collection=sale-offers'],
                ['label' => 'Free delivery on furniture orders', 'icon' => 'truck', 'href' => '/faqs#delivery'],
                ['label' => 'Sofas, beds, wardrobes & more', 'icon' => 'package', 'href' => '/shop'],
                ['label' => '15-year warranty on sofa frames', 'icon' => 'badge-check', 'href' => '/faqs#warranty'],
            ],
            'main' => [
                ['label' => 'Deals & Promotions', 'href' => '/shop?collection=sale-offers', 'items' => [
                    ['label' => 'Sale & Offers', 'href' => '/shop?collection=sale-offers'],
                    ['label' => 'Royal Collection', 'href' => '/shop?collection=royal-collection'],
                    ['label' => 'Clearance', 'href' => '/shop?collection=sale-offers'],
                ]],
                ['label' => 'Trending Collections', 'href' => '/shop', 'items' => [
                    ['label' => 'Sofa Sets', 'href' => '/shop?collection=sofa-sets'],
                    ['label' => 'L Shape Sofas', 'href' => '/shop?collection=l-shape-sofas'],
                    ['label' => 'Corner Sofas', 'href' => '/shop?collection=corner-sofas'],
                ]],
                ['label' => 'All Collections', 'href' => '/shop', 'items' => [
                    ['label' => 'Beds', 'href' => '/shop?collection=beds'],
                    ['label' => 'Wardrobes', 'href' => '/shop?collection=wardrobes'],
                    ['label' => 'Dining Sets', 'href' => '/shop?collection=dining-sets'],
                    ['label' => 'TV Racks', 'href' => '/shop?collection=tv-racks'],
                ]],
                ['label' => 'About Us', 'href' => '/about'],
                ['label' => 'Shop by Room', 'href' => '/shop', 'items' => [
                    ['label' => 'Living Room', 'href' => '/shop?category=Sofa'],
                    ['label' => 'Bedroom', 'href' => '/shop?category=Bed'],
                    ['label' => 'Dining Room', 'href' => '/shop?category=Dining%20Table'],
                ]],
                ['label' => 'Blog', 'href' => '/blog'],
                ['label' => 'Contact', 'href' => '/contact'],
            ],
            'utility' => [
                ['label' => 'Track Order', 'href' => '/orders'],
                ['label' => 'FAQs', 'href' => '/faqs'],
                ['label' => 'Store Locator', 'href' => '/store-locator'],
                ['label' => 'Help & Support', 'href' => '/help'],
            ],
            'promoStrip' => [
                'enabled' => true,
                'text' => 'Sofa Week: handcrafted sets — up to 30% off',
                'linkText' => 'Shop Now',
                'link' => '/shop?collection=sale-offers',
                'countdownHours' => 60,
            ],
        ];
    }

    /** @param  array<string, mixed>  $site */
    private function defaultFooter(array $site): array
    {
        return [
            'description' => 'Handcrafted furniture for every room. Get new arrivals and offers in your inbox.',
            'columns' => [
                ['title' => 'Shop', 'links' => [
                    ['label' => 'Sofa Sets', 'href' => '/shop?collection=sofa-sets'],
                    ['label' => 'Beds', 'href' => '/shop?category=Bed'],
                    ['label' => 'Wardrobes', 'href' => '/shop?category=Wardrobe'],
                    ['label' => 'Dining Sets', 'href' => '/shop?category=Dining%20Table'],
                ]],
                ['title' => 'Support', 'links' => [
                    ['label' => 'Track Order', 'href' => '/orders'],
                    ['label' => 'Delivery', 'href' => '/faqs#delivery'],
                    ['label' => 'Warranty', 'href' => '/faqs#warranty'],
                    ['label' => 'FAQs', 'href' => '/faqs'],
                ]],
                ['title' => 'Company', 'links' => [
                    ['label' => 'About Us', 'href' => '/about'],
                    ['label' => 'Showroom', 'href' => '/store-locator'],
                    ['label' => 'Careers', 'href' => '/contact?subject=Careers'],
                    ['label' => 'Blog', 'href' => '/blog'],
                    ['label' => 'Contact', 'href' => '/contact'],
                ]],
            ],
            'contact' => [
                'email' => (string) ($site['email'] ?? ''),
                'phone' => (string) ($site['phone'] ?? ''),
                'address' => (string) ($site['address'] ?? ''),
            ],
            'social' => [
                ['label' => 'Facebook', 'href' => ''],
                ['label' => 'Instagram', 'href' => ''],
                ['label' => 'TikTok', 'href' => ''],
            ],
            'newsletter' => [
                'enabled' => true,
                'title' => 'Get offers in your inbox',
                'description' => 'New arrivals and seasonal offers, no spam.',
            ],
            'copyright' => '© '.date('Y').' '.((string) ($site['fullName'] ?? 'Lux Sofa Kathmandu')).'. All rights reserved.',
            'payments' => ['Cash on Delivery', 'Bank Transfer', 'eSewa', 'Khalti'],
        ];
    }

    /** @return array<string, string> */
    private function defaultTheme(): array
    {
        return [
            'brand' => 'oklch(0.33 0.14 268)',
            'brandForeground' => 'oklch(0.99 0 0)',
            'sale' => 'oklch(0.56 0.22 27)',
            'saleForeground' => 'oklch(0.99 0 0)',
            'background' => 'oklch(1 0 0)',
            'foreground' => 'oklch(0.129 0.042 264.695)',
            'muted' => 'oklch(0.968 0.007 247.896)',
            'border' => 'oklch(0.929 0.013 255.508)',
            'radius' => '0.5rem',
            'fontHeading' => '"Poppins", "Inter", sans-serif',
            'fontBody' => '"Inter", ui-sans-serif, system-ui, sans-serif',
            'container' => '1280',
            'productColumns' => '6',
        ];
    }

    /**
     * @return array<string, mixed>
     */
    private function readJson(string $path): array
    {
        $contents = (string) file_get_contents($path);
        $decoded = json_decode($contents, true);

        return is_array($decoded) ? $decoded : [];
    }

    /**
     * @param  array<mixed>|string|int|float|bool|null  $data
     */
    private function writeJson(string $path, array|string|int|float|bool|null $data): void
    {
        file_put_contents($path, $this->encodeJson($data)."\n");
    }

    /**
     * @param  array<mixed>|string|int|float|bool|null  $value
     */
    private function encodeJson(array|string|int|float|bool|null $value): string
    {
        return json_encode(
            $value,
            JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR,
        );
    }

    /**
     * @param  array<mixed>|string|int|float|bool|null  $value
     */
    private function replaceBlock(string $text, string $startMarker, string $endMarker, array|string|int|float|bool|null $value): string
    {
        $from = strpos($text, $startMarker);
        if ($from === false) {
            return $text;
        }

        $valueFrom = $from + strlen($startMarker);
        $to = strpos($text, $endMarker, $valueFrom);
        if ($to === false) {
            return $text;
        }

        return substr($text, 0, $valueFrom).$this->encodeJson($value).substr($text, $to);
    }
}
