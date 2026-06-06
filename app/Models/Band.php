<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Band extends Model
{
    protected $fillable = [
        'name',
        'bio',
        'founded_year',
        'city',
        'country',
        'photo_path',
        'wallpaper_path',
        'wallpaper_type',
        'wallpaper_preset',
        'contact_email',
    ];

    public function members()
    {
        return $this->hasMany(Member::class);
    }

    public function albums()
    {
        return $this->hasMany(Album::class);
    }

    public function shows()
    {
        return $this->hasMany(Show::class);
    }

    public function socialLinks()
    {
        return $this->hasMany(SocialLink::class);
    }

    public function galleryPhotos()
    {
        return $this->hasMany(GalleryPhoto::class);
    }
}