<?php

namespace Tests\Feature;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\File;
use Tests\TestCase;

class ApiControllerTest extends TestCase
{
    private string $storePath;

    private string $uploadsPath;

    protected function setUp(): void
    {
        parent::setUp();
        $this->storePath = sys_get_temp_dir().'/luxsofa-test-'.uniqid();
        mkdir($this->storePath);
        $this->uploadsPath = $this->storePath.'/uploads';
        config(['store.data_path' => $this->storePath]);
        config(['store.uploads_path' => $this->uploadsPath]);
        copy(base_path('data/catalog.json'), $this->storePath.'/catalog.json');
        file_put_contents($this->storePath.'/admin.json', json_encode(['promoCodes' => []]));
        file_put_contents($this->storePath.'/orders.json', '[]');
    }

    protected function tearDown(): void
    {
        File::deleteDirectory($this->storePath);
        parent::tearDown();
    }

    /**
     * A basic feature test example.
     */
    public function test_example(): void
    {
        $response = $this->get('/');

        $response->assertStatus(200);
    }

    public function test_admin_promo_code_is_applied_to_an_order_and_usage_is_counted(): void
    {
        $created = $this->withToken((string) config('admin.token'))
            ->postJson('/api/admin/promoCodes', [
                'code' => 'SAVE10',
                'type' => 'percent',
                'value' => 10,
                'active' => true,
                'usedCount' => 0,
            ])
            ->assertCreated();

        $this->postJson('/api/promo-codes/validate', ['code' => 'save10', 'subtotal' => 1000])
            ->assertOk()
            ->assertJsonPath('discount', 100);

        $order = $this->postJson('/api/orders', [
            'number' => 'LS-PROMO-TEST',
            'promoCode' => 'save10',
            'total' => 900,
            'lines' => [['id' => 'sofa-1', 'title' => 'Sofa', 'price' => 1000, 'qty' => 1]],
            'customer' => ['name' => 'Test', 'email' => 'test@example.com', 'phone' => '12345678', 'address' => 'Test address'],
        ])->assertCreated();

        $order->assertJsonPath('subtotal', 1000)
            ->assertJsonPath('discount', 100)
            ->assertJsonPath('total', 900)
            ->assertJsonPath('promoCode', 'SAVE10');
        $this->withToken((string) config('admin.token'))
            ->getJson('/api/admin/promoCodes/'.$created->json('id'))
            ->assertOk()
            ->assertJsonPath('usedCount', 1);
    }

    public function test_admin_can_upload_an_image_and_receive_a_public_media_record(): void
    {
        $response = $this->withToken((string) config('admin.token'))
            ->post('/api/admin/media/upload', ['file' => UploadedFile::fake()->image('sofa.jpg')])
            ->assertCreated()
            ->assertJsonStructure(['id', 'name', 'url', 'createdAt']);

        $media = $response->json();
        $storedFilename = basename($media['url']);
        $this->assertFileExists($this->uploadsPath.'/'.$storedFilename);
        $this->assertSame('/uploads/'.$storedFilename, $media['url']);
        $this->assertSame('sofa.jpg', $media['name']);
        $this->assertSame($media['id'], json_decode((string) file_get_contents($this->storePath.'/admin.json'), true)['media'][0]['id']);
    }

    public function test_admin_media_upload_requires_authentication_and_an_image_file(): void
    {
        $this->post('/api/admin/media/upload', ['file' => UploadedFile::fake()->image('sofa.jpg')])
            ->assertUnauthorized();

        $this->withToken((string) config('admin.token'))
            ->post('/api/admin/media/upload', ['file' => UploadedFile::fake()->create('notes.txt', 2, 'text/plain')])
            ->assertUnprocessable();
    }

    public function test_website_content_is_drafted_previewed_and_published(): void
    {
        $navigation = [
            'logo' => 'Draft Logo',
            'announcements' => [['label' => 'Draft announcement', 'href' => '/shop']],
            'main' => [['label' => 'Shop', 'href' => '/shop']],
        ];

        $this->withToken((string) config('admin.token'))
            ->patchJson('/api/admin/content/navigation', $navigation)
            ->assertOk()
            ->assertJsonPath('draft.logo', 'Draft Logo')
            ->assertJsonPath('published.logo', 'Lux Sofa');

        $this->withToken((string) config('admin.token'))
            ->getJson('/api/admin/content/preview')
            ->assertOk()
            ->assertJsonPath('preview', true)
            ->assertJsonPath('navigation.logo', 'Draft Logo');

        $this->withToken((string) config('admin.token'))
            ->postJson('/api/admin/content/navigation/publish')
            ->assertOk()
            ->assertJsonPath('published.logo', 'Draft Logo');

        $this->withToken((string) config('admin.token'))
            ->patchJson('/api/admin/content/campaigns', [
                ['id' => 'past', 'name' => 'Past campaign', 'endsAt' => '2000-01-01T00:00:00Z', 'enabled' => true],
                ['id' => 'live', 'name' => 'Live campaign', 'endsAt' => '2999-01-01T00:00:00Z', 'enabled' => true],
            ])
            ->assertOk();
        $this->withToken((string) config('admin.token'))
            ->postJson('/api/admin/content/campaigns/publish')
            ->assertOk();

        $this->withToken((string) config('admin.token'))
            ->patchJson('/api/admin/content/pageContent', [
                'about' => ['title' => 'Our workshop'],
            ])
            ->assertOk();
        $this->withToken((string) config('admin.token'))
            ->postJson('/api/admin/content/pageContent/publish')
            ->assertOk();

        $this->getJson('/api/storefront')
            ->assertOk()
            ->assertJsonPath('navigation.logo', 'Draft Logo')
            ->assertJsonCount(1, 'campaigns')
            ->assertJsonPath('campaigns.0.name', 'Live campaign')
            ->assertJsonPath('pageContent.about.title', 'Our workshop')
            ->assertJsonMissingPath('products.0.rating')
            ->assertJsonMissingPath('products.0.reviews')
            ->assertJsonStructure([
                'settings',
                'homepageSections',
                'navigation',
                'footer',
                'theme',
                'banners',
                'campaigns',
                'badges',
                'pageContent',
                'products',
                'categories',
                'collections',
            ]);
    }

    public function test_website_content_requires_an_admin_token(): void
    {
        $this->getJson('/api/admin/content')->assertUnauthorized();
        $this->patchJson('/api/admin/content/navigation', ['logo' => 'Nope'])->assertUnauthorized();
    }
}
