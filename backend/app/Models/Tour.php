<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;

class Tour extends Model
{
    protected $fillable = [
        'title',
        'slug',
        'description',
        'cover_image_path',
        'is_featured',
        'is_active',
        'sort_order',
    ];

    protected $casts = [
        'is_featured' => 'boolean',
        'is_active' => 'boolean',
    ];

    public function scenes(): HasMany
    {
        return $this->hasMany(TourScene::class);
    }

    public function startScene(): HasOne
    {
        return $this->hasOne(TourScene::class)->where('is_start_scene', true);
    }
}
