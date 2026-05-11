<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class TourHotspot extends Model
{
    protected $fillable = [
        'tour_scene_id',
        'target_scene_id',
        'label',
        'yaw',
        'pitch',
        'type',
        'meta',
        'sort_order',
    ];

    protected $casts = [
        'yaw' => 'decimal:3',
        'pitch' => 'decimal:3',
        'meta' => 'array',
    ];

    public function scene(): BelongsTo
    {
        return $this->belongsTo(TourScene::class, 'tour_scene_id');
    }

    public function targetScene(): BelongsTo
    {
        return $this->belongsTo(TourScene::class, 'target_scene_id');
    }
}
