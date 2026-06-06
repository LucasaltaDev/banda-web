<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Models\Band;

Route::get('/', function () {
    $band = Band::with(['albums.tracks', 'shows', 'socialLinks'])->first();
    
    return Inertia::render('Desktop', [
        'band' => $band,
    ]);
});