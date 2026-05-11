<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class TourMarker extends Model
{
    protected $fillable = [
        'tour_scene_id',
        'title',
        'description',
        'yaw',
        'pitch',
        'material_name',
        'price',
        'cta_label',
        'cta_url',
        'meta',
        'is_active',
    ];

    protected $casts = [
        'yaw' => 'decimal:3',
        'pitch' => 'decimal:3',
        'price' => 'decimal:2',
        'meta' => 'array',
        'is_active' => 'boolean',
    ];

    public function scene(): BelongsTo
    {
        return $this->belongsTo(TourScene::class, 'tour_scene_id');
    }
}
