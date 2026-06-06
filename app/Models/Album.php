<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Album extends Model
{
    protected $fillable = [
        'band_id',
        'title',
        'release_year',
        'cover_path',
        'type',
        'spotify_url',
        'bandcamp_url',
        'youtube_url',
        'description',
        'order',
        'is_published',
    ];

    public function band()
    {
        return $this->belongsTo(Band::class);
    }

    public function tracks()
    {
        return $this->hasMany(Track::class);
    }
}