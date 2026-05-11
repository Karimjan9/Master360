<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class TourScene extends Model
{
    protected $fillable = [
        'tour_id',
        'title',
        'scene_key',
        'panorama_path',
        'thumbnail_path',
        'default_yaw',
        'default_pitch',
        'default_zoom',
        'is_start_scene',
        'sort_order',
    ];

    protected $casts = [
        'default_yaw' => 'decimal:3',
        'default_pitch' => 'decimal:3',
        'default_zoom' => 'decimal:3',
        'is_start_scene' => 'boolean',
    ];

    public function tour(): BelongsTo
    {
        return $this->belongsTo(Tour::class);
    }

    public function hotspots(): HasMany
    {
        return $this->hasMany(TourHotspot::class);
    }

    public function markers(): HasMany
    {
        return $this->hasMany(TourMarker::class);
    }
}
