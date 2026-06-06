<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class GalleryPhoto extends Model
{
    protected $fillable = [
        'band_id',
        'file_path',
        'caption',
        'taken_at',
        'order',
    ];

    public function band()
    {
        return $this->belongsTo(Band::class);
    }
}