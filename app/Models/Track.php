<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Track extends Model
{
    protected $fillable = [
        'album_id',
        'title',
        'track_number',
        'duration_seconds',
        'preview_url',
    ];

    public function album()
    {
        return $this->belongsTo(Album::class);
    }
}