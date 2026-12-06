<?php

use App\Http\Controllers\ApiController;
use App\Http\Controllers\ContentController;
use Illuminate\Support\Facades\Route;

$listResources = implode('|', [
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
]);

Route::get('/health', [ApiController::class, 'health']);
Route::get('/storefront', [ContentController::class, 'storefront']);
Route::get('/products', [ApiController::class, 'products']);
Route::get('/products/{slug}', [ApiController::class, 'showProduct']);
Route::get('/categories', [ApiController::class, 'categories']);
Route::get('/collections', [ApiController::class, 'collections']);
Route::get('/blog', [ApiController::class, 'publicBlogPosts']);
Route::get('/blog/{slug}', [ApiController::class, 'publicBlogPost']);
Route::get('/pages', [ApiController::class, 'publicPages']);
Route::get('/pages/{slug}', [ApiController::class, 'publicPage']);
Route::get('/flash-sale', [ApiController::class, 'publicFlashSale']);
Route::get('/reviews', [ApiController::class, 'publicReviews']);
Route::post('/reviews', [ApiController::class, 'storeReview']);
Route::post('/contact', [ApiController::class, 'contact']);
Route::get('/orders', [ApiController::class, 'orders']);
Route::post('/orders', [ApiController::class, 'createOrder']);
Route::get('/orders/{number}', [ApiController::class, 'showOrder']);
Route::patch('/orders/{number}', [ApiController::class, 'updateOrder']);
Route::post('/promo-codes/validate', [ApiController::class, 'validatePromo']);

Route::post('/admin/login', [ApiController::class, 'adminLogin']);
Route::post('/admin/forgot', [ApiController::class, 'forgotAdminPassword']);
Route::post('/admin/reset', [ApiController::class, 'resetAdminPassword']);

Route::middleware('admin.token')->group(function () use ($listResources): void {
    Route::get('/admin/me', [ApiController::class, 'adminMe']);
    Route::post('/admin/settings/password', [ApiController::class, 'changeAdminPassword']);
    Route::get('/admin/dashboard/stats', [ApiController::class, 'dashboardStats']);
    Route::get('/admin/reviews/counts', [ApiController::class, 'reviewCounts']);
    Route::get('/admin/reviews', [ApiController::class, 'adminReviews']);
    Route::put('/admin/reviews/{id}/{action}', [ApiController::class, 'reviewAction'])
        ->where('action', 'approve|reject');
    Route::post('/admin/products/bulk-destroy', [ApiController::class, 'bulkDestroyProducts']);
    Route::post('/admin/products/{id}/duplicate', [ApiController::class, 'duplicateProduct']);
    Route::post('/admin/categories/reorder', [ApiController::class, 'reorderCategories']);
    Route::get('/admin/flash-sale', [ApiController::class, 'flashSale']);
    Route::post('/admin/flash-sale', [ApiController::class, 'flashSale']);
    Route::post('/admin/catalog/sync', [ApiController::class, 'syncCatalog']);
    Route::post('/admin/media/upload', [ApiController::class, 'uploadMedia']);
    Route::get('/admin/media', [ApiController::class, 'adminMedia']);

    Route::get('/admin/content', [ContentController::class, 'content']);
    Route::get('/admin/content/preview', [ContentController::class, 'preview']);
    Route::patch('/admin/content/{key}', [ContentController::class, 'saveDraft'])
        ->where('key', 'homepageSections|navigation|footer|theme|banners|campaigns|badges|pageContent');
    Route::post('/admin/content/{key}/publish', [ContentController::class, 'publish'])
        ->where('key', 'homepageSections|navigation|footer|theme|banners|campaigns|badges|pageContent');
    Route::post('/admin/content/{key}/discard', [ContentController::class, 'discard'])
        ->where('key', 'homepageSections|navigation|footer|theme|banners|campaigns|badges|pageContent');

    Route::get('/admin/{resource}', [ApiController::class, 'adminResource'])
        ->where('resource', 'settings|paymentQr|'.$listResources);
    Route::match(['PATCH', 'PUT'], '/admin/{resource}', [ApiController::class, 'saveObject'])
        ->where('resource', 'settings|paymentQr');

    Route::post('/admin/{resource}', [ApiController::class, 'adminResource'])
        ->where('resource', $listResources);
    Route::get('/admin/{resource}/{key}', [ApiController::class, 'adminResource'])
        ->where('resource', $listResources);
    Route::match(['PATCH', 'PUT'], '/admin/{resource}/{key}', [ApiController::class, 'adminResource'])
        ->where('resource', $listResources);
    Route::delete('/admin/{resource}/{key}', [ApiController::class, 'adminResource'])
        ->where('resource', $listResources);
});
