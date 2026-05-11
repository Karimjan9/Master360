<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class BeforeAfterImage extends Model
{
    protected $fillable = [
        'portfolio_id',
        'title',
        'before_image_path',
        'after_image_path',
        'description',
        'sort_order',
    ];

    public function portfolio(): BelongsTo
    {
        return $this->belongsTo(Portfolio::class);
    }
}
