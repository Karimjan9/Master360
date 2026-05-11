<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Portfolio extends Model
{
    protected $fillable = [
        'tour_id',
        'title',
        'slug',
        'location',
        'area_m2',
        'duration',
        'budget_from',
        'budget_to',
        'description',
        'cover_image_path',
        'is_featured',
        'is_active',
        'sort_order',
    ];

    protected $casts = [
        'area_m2' => 'integer',
        'budget_from' => 'decimal:2',
        'budget_to' => 'decimal:2',
        'is_featured' => 'boolean',
        'is_active' => 'boolean',
    ];

    public function tour(): BelongsTo
    {
        return $this->belongsTo(Tour::class);
    }

    public function images(): HasMany
    {
        return $this->hasMany(PortfolioImage::class);
    }

    public function beforeAfterImages(): HasMany
    {
        return $this->hasMany(BeforeAfterImage::class);
    }
}
