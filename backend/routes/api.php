<?php

use App\Http\Controllers\Admin\LeadController;
use App\Http\Controllers\Admin\PortfolioController;
use App\Http\Controllers\Admin\PriceController;
use App\Http\Controllers\Admin\SeoSettingController;
use App\Http\Controllers\Admin\ServiceCategoryController;
use App\Http\Controllers\Admin\ServiceController;
use App\Http\Controllers\Admin\SiteSettingController;
use App\Http\Controllers\Admin\TourController;
use App\Http\Controllers\Admin\TourHotspotController;
use App\Http\Controllers\Admin\TourMarkerController;
use App\Http\Controllers\Admin\TourSceneController;
use App\Models\Lead;
use App\Models\Portfolio;
use App\Models\Price;
use App\Models\ServiceCategory;
use App\Models\SiteSetting;
use App\Models\Testimonial;
use App\Models\Tour;
use App\Services\TelegramLeadNotifier;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/health', function () {
    return [
        'status' => 'ok',
        'app' => config('app.name'),
    ];
});

Route::get('/services', function () {
    return ServiceCategory::query()
        ->where('is_active', true)
        ->with(['services' => fn ($query) => $query
            ->where('is_active', true)
            ->orderBy('sort_order')
            ->orderBy('name')])
        ->orderBy('sort_order')
        ->orderBy('name')
        ->get();
});

Route::get('/portfolios', function () {
    return Portfolio::query()
        ->where('is_active', true)
        ->with(['images', 'beforeAfterImages', 'tour:id,title,slug'])
        ->orderByDesc('is_featured')
        ->orderBy('sort_order')
        ->latest()
        ->get();
});

Route::get('/portfolios/{slug}', function (string $slug) {
    return Portfolio::query()
        ->where('slug', $slug)
        ->where('is_active', true)
        ->with(['images', 'beforeAfterImages', 'tour.scenes.hotspots', 'tour.scenes.markers'])
        ->firstOrFail();
});

Route::get('/tours', function () {
    return Tour::query()
        ->where('is_active', true)
        ->with('startScene')
        ->orderByDesc('is_featured')
        ->orderBy('sort_order')
        ->get();
});

Route::get('/tours/{slug}', function (string $slug) {
    return Tour::query()
        ->where('slug', $slug)
        ->where('is_active', true)
        ->with(['scenes.hotspots.targetScene', 'scenes.markers'])
        ->firstOrFail();
});

Route::get('/prices', function () {
    return Price::query()
        ->where('is_active', true)
        ->with('service:id,name,slug')
        ->orderBy('sort_order')
        ->orderBy('name')
        ->get();
});

Route::get('/testimonials', function () {
    return Testimonial::query()
        ->where('is_active', true)
        ->orderBy('sort_order')
        ->latest()
        ->get();
});

Route::get('/site-settings', function () {
    return SiteSetting::query()
        ->get()
        ->mapWithKeys(fn (SiteSetting $setting) => [$setting->key => $setting->value]);
});

Route::post('/leads', function (Request $request, TelegramLeadNotifier $notifier) {
    $data = $request->validate([
        'name' => ['required', 'string', 'max:120'],
        'phone' => ['required', 'string', 'max:40'],
        'messenger' => ['nullable', 'string', 'max:40'],
        'service_type' => ['nullable', 'string', 'max:120'],
        'location' => ['nullable', 'string', 'max:160'],
        'message' => ['nullable', 'string', 'max:2000'],
    ]);

    $lead = Lead::create([
        ...$data,
        'meta' => [
            'ip' => $request->ip(),
            'user_agent' => $request->userAgent(),
        ],
    ]);

    $notifier->notify($lead);

    return response()->json([
        'message' => 'Ariza qabul qilindi.',
        'data' => $lead->fresh(),
    ], 201);
});

Route::middleware('auth:sanctum')->prefix('admin')->group(function () {
    Route::get('/summary', function () {
        return [
            'leads_new' => Lead::where('status', 'new')->count(),
            'services' => ServiceCategory::withCount('services')->get(),
            'portfolios' => Portfolio::count(),
            'tours' => Tour::count(),
        ];
    });

    Route::apiResources([
        'service-categories' => ServiceCategoryController::class,
        'services' => ServiceController::class,
        'portfolios' => PortfolioController::class,
        'tours' => TourController::class,
        'tour-scenes' => TourSceneController::class,
        'tour-hotspots' => TourHotspotController::class,
        'tour-markers' => TourMarkerController::class,
        'prices' => PriceController::class,
        'leads' => LeadController::class,
        'site-settings' => SiteSettingController::class,
        'seo-settings' => SeoSettingController::class,
    ]);
});

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');
