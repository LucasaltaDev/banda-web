<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Member extends Model
{
    protected $fillable = [
        'band_id',
        'name',
        'role',
        'bio',
        'photo_path',
        'order',
        'is_active',
    ];

    public function band()
    {
        return $this->belongsTo(Band::class);
    }
}