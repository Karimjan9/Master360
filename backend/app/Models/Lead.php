<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Lead extends Model
{
    protected $fillable = [
        'name',
        'phone',
        'messenger',
        'service_type',
        'location',
        'message',
        'status',
        'telegram_notified_at',
        'meta',
    ];

    protected $casts = [
        'telegram_notified_at' => 'datetime',
        'meta' => 'array',
    ];
}
