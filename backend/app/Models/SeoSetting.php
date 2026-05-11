<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SeoSetting extends Model
{
    protected $fillable = [
        'path',
        'title',
        'description',
        'keywords',
        'og_image_path',
        'schema',
    ];

    protected $casts = [
        'keywords' => 'array',
        'schema' => 'array',
    ];
}
