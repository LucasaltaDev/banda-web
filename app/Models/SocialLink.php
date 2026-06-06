<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SocialLink extends Model
{
    protected $fillable = [
        'band_id',
        'platform',
        'url',
        'order',
    ];

    public function band()
    {
        return $this->belongsTo(Band::class);
    }
}