<?php

namespace App\Http\Controllers;

use App\Services\StoreService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ApiController extends Controller
{
    private const LIST_RESOURCES = [
        'products',
        'categories',
        'collections',
        'orders',
        'customers',
        'reviews',
        'admins',
        'posts',
        'pages',
        'media',
        'messages',
        'deals',
        'promoCodes',
        'attributes',
        'specifications',
    ];

    private const OBJECT_RESOURCES = ['settings', 'paymentQr'];

    private const ORDER_STATUSES = ['Placed', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled'];

    public function __construct(private StoreService $store) {}

    public function health(): JsonResponse
    {
        return $this->json(['ok' => true]);
    }

    public function products(Request $request): JsonResponse
    {
        $catalog = $this->store->catalog();
        $search = mb_strtolower($this->text($request->query('search')));
        $category = $this->text($request->query('category'));
        $collectionSlug = $this->text($request->query('collection'));
        $collection = $collectionSlug === ''
            ? null
            : collect($catalog['collections'] ?? [])->firstWhere('slug', $collectionSlug);

        $products = array_values(array_filter(
            $catalog['products'] ?? [],
            function (array $product) use ($search, $category, $collection): bool {
                $tags = array_map('strval', (array) ($product['tags'] ?? []));
                $title = $this->text($product['title'] ?? '');
                $vendor = $this->text($product['vendor'] ?? '');
                $productCategory = $this->text($product['category'] ?? '');

                $inCategory = $category === '' || $productCategory === $category;
                $inCollection = true;
                if (is_array($collection)) {
                    $filter = $this->text($collection['filter'] ?? '');
                    $inCollection = $productCategory === $filter
                        || in_array($filter, $tags, true)
                        || str_contains(mb_strtolower($title), mb_strtolower($filter));
                }
                $inQuery = $search === ''
                    || str_contains(mb_strtolower(implode(' ', [$title, $vendor, $productCategory, implode(' ', $tags)])), $search);

                return $inCategory && $inCollection && $inQuery;
            },
        ));

        return $this->json($products);
    }

    public function showProduct(string $slug): JsonResponse
    {
        $product = collect($this->store->catalog()['products'] ?? [])->firstWhere('id', $slug);

        return $product === null
            ? $this->error('Product not found', 404)
            : $this->json($product);
    }

    public function categories(): JsonResponse
    {
        return $this->json($this->store->catalog()['shopCategories'] ?? []);
    }

    public function collections(): JsonResponse
    {
        return $this->json($this->store->catalog()['collections'] ?? []);
    }

    public function publicReviews(): JsonResponse
    {
        $reviews = array_values(array_filter(
            $this->store->store()['reviews'] ?? [],
            fn (array $review): bool => ! in_array($review['status'] ?? null, ['rejected', 'pending'], true),
        ));

        return $this->json($reviews);
    }

    public function storeReview(Request $request): JsonResponse
    {
        $body = $this->body($request);
        foreach (['productId', 'comment', 'name', 'rating'] as $field) {
            if (empty($body[$field])) {
                return $this->error('Invalid review', 400);
            }
        }

        $review = array_merge($body, [
            'id' => $this->text($body['id'] ?? '') !== '' ? $this->text($body['id']) : 'r-'.uniqid(),
            'createdAt' => $this->text($body['createdAt'] ?? '') !== '' ? $this->text($body['createdAt']) : $this->store->nowIso(),
        ]);

        $store = $this->store->store();
        array_unshift($store['reviews'], $review);
        $this->store->saveStore($store);

        return $this->json($review, 201);
    }

    public function contact(Request $request): JsonResponse
    {
        $body = $this->body($request);
        $name = trim($this->text($body['name'] ?? ''));
        $email = trim($this->text($body['email'] ?? ''));
        $message = trim($this->text($body['message'] ?? ''));
        if ($name === '' || $email === '' || $message === '') {
            return $this->error('Name, email and message are required', 400);
        }

        $item = [
            'id' => 'message-'.uniqid(),
            'name' => $name,
            'email' => $email,
            'phone' => trim($this->text($body['phone'] ?? '')),
            'subject' => trim($this->text($body['subject'] ?? 'General')) ?: 'General',
            'message' => $message,
            'status' => 'New',
            'read' => false,
            'createdAt' => $this->store->nowIso(),
        ];

        $store = $this->store->store();
        array_unshift($store['messages'], $item);
        $this->store->saveStore($store);

        return $this->json($item, 201);
    }

    public function orders(): JsonResponse
    {
        return $this->json($this->store->orders());
    }

    public function createOrder(Request $request): JsonResponse
    {
        $body = $this->body($request);
        $customer = is_array($body['customer'] ?? null) ? $body['customer'] : [];
        $lines = $body['lines'] ?? null;
        $required = ['name', 'email', 'phone', 'address'];
        $validCustomer = true;
        foreach ($required as $field) {
            if (trim($this->text($customer[$field] ?? '')) === '') {
                $validCustomer = false;
            }
        }

        if (! is_array($lines) || $lines === [] || ! $validCustomer || ! is_numeric($body['total'] ?? null)) {
            return $this->error('Invalid order', 400);
        }

        $store = $this->store->store();
        $promoCode = mb_strtoupper(trim($this->text($body['promoCode'] ?? '')));
        $subtotal = array_sum(array_map(
            fn (array $line): float => max(0, (float) ($line['price'] ?? 0)) * max(0, (int) ($line['qty'] ?? 0)),
            array_filter($lines, 'is_array'),
        ));
        $discount = 0.0;
        if ($promoCode !== '') {
            $promo = $this->findValidPromo($store['promoCodes'] ?? [], $promoCode, $subtotal);
            if ($promo instanceof JsonResponse) {
                return $promo;
            }
            $discount = $this->calculatePromoDiscount($promo, $subtotal);
            foreach ($store['promoCodes'] as &$item) {
                if (($item['id'] ?? null) === ($promo['id'] ?? null)) {
                    $item['usedCount'] = (int) ($item['usedCount'] ?? 0) + 1;
                    break;
                }
            }
            unset($item);
        }

        $order = [
            'number' => $this->text($body['number'] ?? '') !== ''
                ? $this->text($body['number'])
                : 'LS-'.strtoupper(uniqid()),
            'createdAt' => $this->text($body['createdAt'] ?? '') !== ''
                ? $this->text($body['createdAt'])
                : $this->store->nowIso(),
            'status' => 'Placed',
            'lines' => $lines,
            'subtotal' => $subtotal,
            'discount' => $discount,
            'promoCode' => $promoCode ?: null,
            'total' => max(0, $subtotal - $discount),
            'customer' => $customer,
        ];

        $this->store->saveOrders([$order, ...$this->store->orders()]);
        if ($promoCode !== '') {
            $this->store->saveStore($store);
        }

        return $this->json($order, 201);
    }

    public function showOrder(string $number): JsonResponse
    {
        $order = collect($this->store->orders())->firstWhere('number', $number);

        return $order === null
            ? $this->error('Order not found', 404)
            : $this->json($order);
    }

    public function updateOrder(Request $request, string $number): JsonResponse
    {
        $body = $this->body($request);
        if (! in_array($body['status'] ?? null, self::ORDER_STATUSES, true)) {
            return $this->error('Invalid status', 400);
        }

        $orders = $this->store->orders();
        $index = $this->findIndex($orders, $number);
        if ($index === null) {
            return $this->error('Order not found', 404);
        }

        $orders[$index]['status'] = $body['status'];
        $this->store->saveOrders($orders);

        return $this->json($orders[$index]);
    }

    public function validatePromo(Request $request): JsonResponse
    {
        $body = $this->body($request);
        $code = mb_strtoupper(trim($this->text($body['code'] ?? '')));
        $amount = is_numeric($body['subtotal'] ?? null) ? (float) $body['subtotal'] : 0.0;
        $promo = $this->findValidPromo($this->store->store()['promoCodes'] ?? [], $code, $amount);
        if ($promo instanceof JsonResponse) {
            return $promo;
        }
        $value = is_numeric($promo['value'] ?? null) ? (float) $promo['value'] : 0.0;

        return $this->json([
            'code' => $promo['code'],
            'type' => $promo['type'] ?? null,
            'value' => $value,
            'discount' => $this->calculatePromoDiscount($promo, $amount),
            'min_order_amount' => $promo['minAmount'] ?? 0,
        ]);
    }

    /** @param array<int, array<string, mixed>> $promos
     * @return array<string, mixed>|JsonResponse
     */
    private function findValidPromo(array $promos, string $code, float $amount): array|JsonResponse
    {
        $promo = collect($promos)->first(fn (array $item): bool => mb_strtoupper(trim($this->text($item['code'] ?? ''))) === $code
            && ($item['active'] ?? false) === true);
        if ($promo === null) {
            return $this->error('Invalid promo code', 422);
        }

        $minAmount = (float) ($promo['minAmount'] ?? 0);
        if ($amount < $minAmount) {
            return $this->error('Minimum order is '.$minAmount, 422);
        }

        foreach (['validFrom' => 'Promo code is not active yet', 'expiresAt' => 'Promo code expired'] as $field => $message) {
            $date = $this->text($promo[$field] ?? '');
            $timestamp = $date === '' ? false : strtotime($date);
            if ($timestamp !== false && (($field === 'validFrom' && $timestamp > time()) || ($field === 'expiresAt' && $timestamp < time()))) {
                return $this->error($message, 422);
            }
        }

        $usageLimit = (int) ($promo['usageLimit'] ?? 0);
        if ($usageLimit > 0 && (int) ($promo['usedCount'] ?? 0) >= $usageLimit) {
            return $this->error('Promo code fully used', 422);
        }

        if (! in_array($promo['type'] ?? null, ['percent', 'fixed'], true) || ! is_numeric($promo['value'] ?? null) || (float) $promo['value'] <= 0) {
            return $this->error('Promo code is not configured correctly', 422);
        }

        return $promo;
    }

    /** @param array<string, mixed> $promo */
    private function calculatePromoDiscount(array $promo, float $amount): float
    {
        $value = (float) $promo['value'];
        $discount = ($promo['type'] ?? null) === 'percent' ? $amount * min(100, $value) / 100 : min($value, $amount);
        $maxDiscount = is_numeric($promo['maxDiscount'] ?? null) ? (float) $promo['maxDiscount'] : 0.0;

        return round(max(0, $maxDiscount > 0 ? min($discount, $maxDiscount) : $discount), 2);
    }

    public function adminLogin(Request $request): JsonResponse
    {
        $body = $this->body($request);
        $email = mb_strtolower(trim($this->text($body['email'] ?? '')));
        $admin = collect($this->store->store()['admins'] ?? [])
            ->first(fn (array $item): bool => mb_strtolower(trim($this->text($item['email'] ?? ''))) === $email);

        if ($admin === null || ($admin['password'] ?? null) !== ($body['password'] ?? null)) {
            return $this->error('Invalid email or password', 401);
        }

        unset($admin['password']);

        return $this->json([
            'token' => config('admin.token'),
            'admin' => $admin,
        ]);
    }

    public function adminMe(): JsonResponse
    {
        $admins = $this->store->store()['admins'] ?? [];
        $admin = $admins[0] ?? [];
        unset($admin['password']);

        return $this->json($admin);
    }

    public function changeAdminPassword(Request $request): JsonResponse
    {
        $body = $this->body($request);
        $store = $this->store->store();
        $admin = $store['admins'][0] ?? [];
        $newPassword = $this->text($body['newPassword'] ?? '');

        if (($admin['password'] ?? null) !== ($body['currentPassword'] ?? null) || mb_strlen($newPassword) < 8) {
            return $this->error('Current password is wrong or new password is too short', 400);
        }

        $store['admins'][0]['password'] = $newPassword;
        $this->store->saveStore($store);

        return $this->json(['ok' => true]);
    }

    public function forgotAdminPassword(): JsonResponse
    {
        // shortcut: fixed demo OTP, replace with email delivery before deploying
        return $this->json(['ok' => true, 'hint' => '123456']);
    }

    public function resetAdminPassword(Request $request): JsonResponse
    {
        $body = $this->body($request);
        $newPassword = $this->text($body['newPassword'] ?? '');
        if (($body['code'] ?? null) !== '123456' || mb_strlen($newPassword) < 8) {
            return $this->error('Invalid code or password too short', 400);
        }

        $store = $this->store->store();
        $store['admins'][0]['password'] = $newPassword;
        $this->store->saveStore($store);

        return $this->json(['ok' => true]);
    }

    public function dashboardStats(Request $request): JsonResponse
    {
        $store = $this->store->store();
        $period = $this->text($request->query('period')) ?: 'all_time';
        [$from, $to] = $this->periodBounds($period);
        $orders = array_values(array_filter(
            $this->store->orders(),
            function (array $order) use ($from, $to): bool {
                $timestamp = strtotime($this->text($order['createdAt'] ?? ''));
                if ($timestamp === false) {
                    $timestamp = 0;
                }

                return $timestamp >= $from && $timestamp <= $to;
            },
        ));

        $revenue = 0.0;
        $statusBreakdown = [];
        $bestSelling = [];
        $topCustomers = [];
        foreach ($orders as $order) {
            if (($order['status'] ?? null) !== 'Cancelled') {
                $revenue += (float) ($order['total'] ?? 0);
            }
            $status = $this->text($order['status'] ?? 'unknown');
            $statusBreakdown[$status] = ($statusBreakdown[$status] ?? 0) + 1;

            foreach ((array) ($order['lines'] ?? []) as $line) {
                if (! is_array($line)) {
                    continue;
                }
                $id = $this->text($line['id'] ?? 'unknown');
                $bestSelling[$id] ??= [
                    'title' => $line['title'] ?? '',
                    'image' => $line['image'] ?? '',
                    'qty' => 0,
                    'revenue' => 0,
                ];
                $bestSelling[$id]['qty'] += (float) ($line['qty'] ?? 0);
                $bestSelling[$id]['revenue'] += (float) ($line['price'] ?? 0) * (float) ($line['qty'] ?? 0);
            }

            $email = $this->text($order['customer']['email'] ?? '') ?: 'unknown';
            $topCustomers[$email] ??= [
                'name' => $order['customer']['name'] ?? $email,
                'email' => $email,
                'orders' => 0,
                'spent' => 0,
            ];
            $topCustomers[$email]['orders'] += 1;
            $topCustomers[$email]['spent'] += (float) ($order['total'] ?? 0);
        }

        $bestSelling = collect($bestSelling)->sortByDesc('qty')->take(10)->values()->all();
        $topCustomers = collect($topCustomers)->sortByDesc('spent')->take(10)->values()->all();

        $dailyStats = [];
        for ($index = 0; $index < 7; $index++) {
            $date = gmdate('Y-m-d', time() - (6 - $index) * 86400);
            $matches = array_values(array_filter(
                $orders,
                fn (array $order): bool => str_starts_with($this->text($order['createdAt'] ?? ''), $date),
            ));
            $dailyStats[] = [
                'date' => $date,
                'orders' => count($matches),
                'revenue' => array_sum(array_map(fn (array $order): float => (float) ($order['total'] ?? 0), $matches)),
            ];
        }

        $customerEmails = array_unique(array_filter(array_map(
            fn (array $order): string => $this->text($order['customer']['email'] ?? ''),
            $orders,
        )));
        $globalEmails = array_unique(array_filter(array_map(
            fn (array $order): string => $this->text($order['customer']['email'] ?? ''),
            $this->store->orders(),
        )));

        $outOfStock = array_values(array_filter(
            $store['products'] ?? [],
            fn (array $product): bool => ($product['stock'] ?? null) === 0,
        ));
        $lowStock = array_values(array_filter(
            $store['products'] ?? [],
            fn (array $product): bool => ($product['stock'] ?? 0) > 0 && ($product['stock'] ?? 0) < 10,
        ));

        return $this->json([
            'period' => $period,
            'total_orders' => count($orders),
            'total_revenue' => $revenue,
            'total_products' => count($store['products'] ?? []),
            'total_customers' => count($customerEmails),
            'total_customers_global' => count($globalEmails),
            'low_stock_products' => count($lowStock),
            'out_of_stock_products' => count($outOfStock),
            'best_selling' => $bestSelling,
            'out_of_stock' => $outOfStock,
            'top_customers' => $topCustomers,
            'status_breakdown' => $statusBreakdown,
            'daily_stats' => $dailyStats,
            'periods' => [
                'today',
                'yesterday',
                'last_7_days',
                'last_30_days',
                'last_3_months',
                'last_6_months',
                'this_year',
                'last_year',
                'all_time',
            ],
        ]);
    }

    public function adminReviews(Request $request): JsonResponse
    {
        $status = $this->text($request->query('status'));
        $reviews = array_values(array_filter(
            $this->store->store()['reviews'] ?? [],
            function (array $review) use ($status): bool {
                if ($status === '' || $status === 'all') {
                    return true;
                }

                return ($review['status'] ?? 'approved') === $status;
            },
        ));

        return $this->json($reviews);
    }

    public function reviewCounts(): JsonResponse
    {
        $reviews = $this->store->store()['reviews'] ?? [];

        return $this->json([
            'total' => count($reviews),
            'approved' => count(array_filter($reviews, fn (array $review): bool => ($review['status'] ?? null) !== 'rejected')),
            'rejected' => count(array_filter($reviews, fn (array $review): bool => ($review['status'] ?? null) === 'rejected')),
            'pending' => count(array_filter($reviews, fn (array $review): bool => ($review['status'] ?? null) === 'pending')),
        ]);
    }

    public function reviewAction(string $id, string $action): JsonResponse
    {
        if (! in_array($action, ['approve', 'reject'], true)) {
            return $this->error('Not found', 404);
        }

        $store = $this->store->store();
        $index = $this->findIndex($store['reviews'] ?? [], $id);
        if ($index === null) {
            return $this->error('Review not found', 404);
        }

        $store['reviews'][$index]['status'] = $action === 'approve' ? 'approved' : 'rejected';
        $this->store->saveStore($store);

        return $this->json($store['reviews'][$index]);
    }

    public function bulkDestroyProducts(Request $request): JsonResponse
    {
        $body = $this->body($request);
        $ids = is_array($body['ids'] ?? null) ? $body['ids'] : [];
        $store = $this->store->store();
        $before = count($store['products'] ?? []);
        $store['products'] = array_values(array_filter(
            $store['products'] ?? [],
            fn (array $product): bool => ! in_array($product['id'] ?? null, $ids, true),
        ));
        $this->store->syncStorefront($store);
        $this->store->saveStore($store);

        return $this->json(['deleted' => $before - count($store['products'])]);
    }

    public function duplicateProduct(string $id): JsonResponse
    {
        $store = $this->store->store();
        $index = $this->findIndex($store['products'] ?? [], $id);
        if ($index === null) {
            return $this->error('Product not found', 404);
        }

        $source = $store['products'][$index];
        $suffix = substr(uniqid(), -4);
        $copy = array_merge($source, [
            'id' => 'product-'.uniqid(),
            'title' => $this->text($source['title'] ?? '').' (Copy)',
            'sku' => $this->text($source['sku'] ?? '').'-COPY-'.$suffix,
            'featured' => false,
        ]);
        array_unshift($store['products'], $copy);
        $this->store->syncStorefront($store);
        $this->store->saveStore($store);

        return $this->json(['id' => $copy['id'], 'sku' => $copy['sku']], 201);
    }

    public function reorderCategories(Request $request): JsonResponse
    {
        $body = $this->body($request);
        $store = $this->store->store();
        $items = is_array($body['items'] ?? null) ? $body['items'] : [];

        foreach (array_values($items) as $index => $entry) {
            if (! is_array($entry)) {
                continue;
            }
            foreach ($store['categories'] ?? [] as &$category) {
                if (($category['id'] ?? null) === ($entry['id'] ?? null)
                    || ($category['slug'] ?? null) === ($entry['id'] ?? null)) {
                    $category['position'] = $index + 1;
                }
            }
            unset($category);
        }

        $this->store->saveStore($store);

        return $this->json($store['categories'] ?? []);
    }

    public function flashSale(Request $request): JsonResponse
    {
        $store = $this->store->store();
        if ($request->isMethod('POST')) {
            $body = $this->body($request);
            $store['flashSaleIds'] = is_array($body['product_ids'] ?? null) ? $body['product_ids'] : [];
            $this->store->saveStore($store);

            return $this->json(['selected_ids' => $store['flashSaleIds']]);
        }

        $selectedIds = $store['flashSaleIds'] ?? [];
        $products = array_map(
            fn (array $product): array => array_merge($product, ['selected' => in_array($product['id'] ?? null, $selectedIds, true)]),
            $store['products'] ?? [],
        );

        return $this->json([
            'products' => $products,
            'selected_ids' => $selectedIds,
        ]);
    }

    public function publicFlashSale(): JsonResponse
    {
        return $this->json(['selected_ids' => $this->store->store()['flashSaleIds'] ?? []]);
    }

    public function publicBlogPosts(): JsonResponse
    {
        $posts = array_values(array_filter(
            $this->store->store()['posts'] ?? [],
            fn (array $post): bool => mb_strtolower($this->text($post['status'] ?? '')) === 'published',
        ));
        usort($posts, fn (array $a, array $b): int => strtotime($b['publishedAt'] ?? $b['createdAt'] ?? '') <=> strtotime($a['publishedAt'] ?? $a['createdAt'] ?? ''));

        return $this->json($posts);
    }

    public function publicBlogPost(string $slug): JsonResponse
    {
        $post = collect($this->store->store()['posts'] ?? [])
            ->first(fn (array $item): bool => ($item['slug'] ?? '') === $slug
                && mb_strtolower($this->text($item['status'] ?? '')) === 'published');

        return $post === null ? $this->error('Blog post not found', 404) : $this->json($post);
    }

    public function publicPages(): JsonResponse
    {
        $pages = array_values(array_filter(
            $this->store->store()['pages'] ?? [],
            fn (array $page): bool => mb_strtolower($this->text($page['status'] ?? '')) === 'published',
        ));

        return $this->json($pages);
    }

    public function publicPage(string $slug): JsonResponse
    {
        $page = collect($this->store->store()['pages'] ?? [])
            ->first(fn (array $item): bool => ($item['slug'] ?? '') === $slug
                && mb_strtolower($this->text($item['status'] ?? '')) === 'published');

        return $page === null ? $this->error('Page not found', 404) : $this->json($page);
    }

    public function syncCatalog(): JsonResponse
    {
        $store = $this->store->store();
        $this->store->syncStorefront($store);

        return $this->json(['ok' => true, 'products' => count($store['products'] ?? [])]);
    }

    public function uploadMedia(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'file' => 'required|file|max:10240|mimes:avif,gif,jpeg,jpg,png,svg,webp,mp4,pdf,doc,docx',
        ]);
        $uploaded = $validated['file'];
        if (! $uploaded->isValid()) {
            return $this->error('Upload failed before the file was saved. Try again.', 400);
        }
        $original = basename($uploaded->getClientOriginalName() ?: 'upload');
        $ext = strtolower((string) $uploaded->getClientOriginalExtension());
        if ($ext === '') {
            $ext = strtolower((string) $uploaded->guessExtension());
        }
        $base = pathinfo($original, PATHINFO_FILENAME);
        $safeBase = preg_replace('/[^a-zA-Z0-9._-]/', '_', $base) ?: 'upload';
        $safeExt = preg_replace('/[^a-zA-Z0-9]/', '', $ext ?: 'bin') ?: 'bin';
        $file = bin2hex(random_bytes(12)).'-'.$safeBase.'.'.$safeExt;
        $path = $this->store->uploadsPath();
        $full = $path.'/'.$file;

        try {
            if (! is_dir($path) && ! mkdir($path, 0775, true) && ! is_dir($path)) {
                throw new \RuntimeException('Unable to create media upload directory.');
            }
            if (! is_writable($path)) {
                throw new \RuntimeException('Media upload directory is not writable.');
            }
            $uploaded->move($path, $file);
            clearstatcache(true, $full);
            if (! is_file($full) || filesize($full) < 1) {
                throw new \RuntimeException('Uploaded file was not stored correctly.');
            }

            $item = [
                'id' => 'media-'.bin2hex(random_bytes(8)),
                'name' => $safeBase.'.'.$safeExt,
                'url' => '/uploads/'.$file,
                'createdAt' => $this->store->nowIso(),
            ];
            $store = $this->store->store();
            array_unshift($store['media'], $item);
            $this->store->saveStore($store);
            $saved = collect($this->store->store()['media'] ?? [])->firstWhere('id', $item['id']);
            if (! is_array($saved) || ($saved['url'] ?? '') !== $item['url']) {
                throw new \RuntimeException('Media record could not be persisted.');
            }

            return $this->json($item, 201);
        } catch (\Throwable $exception) {
            if (is_file($full)) {
                @unlink($full);
            }
            report($exception);

            return $this->error('Media upload could not be saved. Check upload storage and try again.', 500);
        }
    }

    public function adminMedia(): JsonResponse
    {
        $items = array_values(array_filter(
            $this->store->store()['media'] ?? [],
            fn ($item): bool => is_array($item)
                && is_string($item['url'] ?? null)
                && ($item['url'] ?? '') !== ''
                && is_string($item['id'] ?? null)
                && ($item['id'] ?? '') !== '',
        ));
        $knownUrls = array_column($items, 'url');

        return $this->json([...$items, ...array_values(array_filter(
            $this->store->projectImages(),
            fn (array $media): bool => ! in_array($media['url'], $knownUrls, true),
        ))]);
    }

    public function saveObject(Request $request, string $resource): JsonResponse
    {
        if (! in_array($resource, self::OBJECT_RESOURCES, true)) {
            return $this->error('Not found', 404);
        }

        $store = $this->store->store();
        $store[$resource] = array_merge((array) ($store[$resource] ?? []), $this->body($request));
        $this->store->saveStore($store);
        if ($resource === 'settings') {
            $this->store->syncSettings($store);
        }

        return $this->json($store[$resource]);
    }

    public function adminResource(Request $request, string $resource, ?string $key = null): JsonResponse
    {
        $isObject = in_array($resource, self::OBJECT_RESOURCES, true);
        if (! $isObject && ! in_array($resource, self::LIST_RESOURCES, true)) {
            return $this->error('Not found', 404);
        }

        $isOrders = $resource === 'orders';
        $store = $this->store->store();
        $items = $isOrders ? $this->store->orders() : ($store[$resource] ?? []);
        $shouldSync = in_array($resource, ['products', 'categories', 'collections'], true);

        $save = function (array $items) use ($isOrders, $store, $shouldSync, $resource): void {
            if ($isOrders) {
                $this->store->saveOrders($items);
            } else {
                $store[$resource] = $items;
                if ($shouldSync) {
                    $this->store->syncStorefront($store);
                }
                $this->store->saveStore($store);
            }
        };

        if ($key === null && $request->isMethod('GET')) {
            return $this->json($isObject ? $items : array_values($items));
        }

        if ($key === null && $request->isMethod('POST')) {
            $body = $this->body($request);
            $item = array_merge($body, [
                'id' => $this->text($body['id'] ?? '') !== '' ? $this->text($body['id']) : $resource.'-'.uniqid(),
                'createdAt' => $this->text($body['createdAt'] ?? '') !== '' ? $this->text($body['createdAt']) : $this->store->nowIso(),
            ]);
            array_unshift($items, $item);
            $save($items);

            return $this->json($item, 201);
        }

        $index = $key === null ? null : $this->findIndex($items, $key);
        if ($key !== null && $request->isMethod('GET')) {
            return $index === null
                ? $this->error('Not found', 404)
                : $this->json($items[$index]);
        }

        if ($key !== null && ($request->isMethod('PATCH') || $request->isMethod('PUT'))) {
            if ($index === null) {
                return $this->error('Not found', 404);
            }
            $items[$index] = array_merge($items[$index], $this->body($request), ['updatedAt' => $this->store->nowIso()]);
            $save($items);

            return $this->json($items[$index]);
        }

        if ($key !== null && $request->isMethod('DELETE')) {
            if ($index === null) {
                return $this->error('Not found', 404);
            }
            $removed = $items[$index];
            array_splice($items, $index, 1);
            $save($items);

            return $this->json($removed);
        }

        return $this->error('Not found', 404);
    }

    /** @return array<string, mixed> */
    private function body(Request $request): array
    {
        $body = $request->json()->all();

        return is_array($body) ? $body : [];
    }

    /** @param  array<string, mixed>  $data */
    private function json(array $data, int $status = 200): JsonResponse
    {
        return response()->json($data, $status);
    }

    private function error(string $message, int $status): JsonResponse
    {
        return $this->json(['error' => $message], $status);
    }

    private function text(mixed $value): string
    {
        return is_scalar($value) ? (string) $value : '';
    }

    /**
     * @param  array<int, array<string, mixed>>  $items
     */
    private function findIndex(array $items, string $key): ?int
    {
        foreach ($items as $index => $item) {
            if (is_array($item) && $this->store->itemKey($item) === $key) {
                return $index;
            }
        }

        return null;
    }

    /** @return array{0: int, 1: int} */
    private function periodBounds(string $period): array
    {
        $day = 86400;
        $days = [
            'today' => 0,
            'yesterday' => 1,
            'last_7_days' => 7,
            'last_30_days' => 30,
            'last_3_months' => 90,
            'last_6_months' => 180,
            'last_360_days' => 360,
        ];
        $from = 0;
        $to = PHP_INT_MAX;

        if (array_key_exists($period, $days)) {
            $from = time() - $days[$period] * $day;
        } elseif ($period === 'this_year') {
            $from = mktime(0, 0, 0, 1, 1, (int) date('Y'));
        } elseif ($period === 'last_year') {
            $year = (int) date('Y') - 1;
            $from = mktime(0, 0, 0, 1, 1, $year);
            $to = mktime(0, 0, 0, 1, 1, $year + 1);
        } elseif (str_starts_with($period, 'custom_')) {
            $parts = explode('_', $period);
            $from = isset($parts[1]) ? (strtotime($parts[1]) ?: 0) : 0;
            $to = isset($parts[2]) ? (strtotime($parts[2]) ?: PHP_INT_MAX) : PHP_INT_MAX;
        }

        return [$from, $to];
    }
}


