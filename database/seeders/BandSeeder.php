<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Band;
use App\Models\Member;
use App\Models\Album;
use App\Models\Track;
use App\Models\Show;
use App\Models\SocialLink;

class BandSeeder extends Seeder
{
    public function run(): void
    {
        $band = Band::create([
            'name'          => 'Todavía no tenemos nombre',
            'bio'           => 'Una banda de Buenos Aires.',
            'founded_year'  => 2026,
            'city'          => 'Buenos Aires',
            'country'       => 'AR',
            'contact_email' => 'lucasalta97@hotmail.com',
        ]);

        Member::create(['band_id' => $band->id, 'name' => 'Ana',     'role' => 'Voz',      'order' => 1]);
        Member::create(['band_id' => $band->id, 'name' => 'Rodrigo', 'role' => 'Guitarra', 'order' => 2]);
        Member::create(['band_id' => $band->id, 'name' => 'Nico',    'role' => 'Bajo',     'order' => 3]);
        Member::create(['band_id' => $band->id, 'name' => 'Lu',      'role' => 'Batería',  'order' => 4]);

        $album = Album::create([
            'band_id'      => $band->id,
            'title'        => 'Primer disco',
            'release_year' => 2022,
            'type'         => 'album',
        ]);

        Track::create(['album_id' => $album->id, 'title' => 'Comienzos',     'track_number' => 1, 'duration_seconds' => 213, 'preview_url' => '/audio/Comienzos.mp3']);
        Track::create(['album_id' => $album->id, 'title' => 'DIIV3',         'track_number' => 2, 'duration_seconds' => 187, 'preview_url' => '/audio/DIIVI3.mp3']);
        Track::create(['album_id' => $album->id, 'title' => 'Ella es tan 2', 'track_number' => 3, 'duration_seconds' => 254, 'preview_url' => '/audio/Ella es tan 2....mp3']);
        Track::create(['album_id' => $album->id, 'title' => 'Supiste ver',   'track_number' => 4, 'duration_seconds' => 198, 'preview_url' => '/audio/Supiste ver (2).mp3']);

        Show::create(['band_id' => $band->id, 'date' => '2026-04-05', 'venue' => 'Niceto Club',   'city' => 'CABA']);
        Show::create(['band_id' => $band->id, 'date' => '2026-05-03', 'venue' => 'El Círculo',    'city' => 'Rosario']);

        SocialLink::create(['band_id' => $band->id, 'platform' => 'instagram', 'url' => 'https://instagram.com/labanda', 'order' => 1]);
        SocialLink::create(['band_id' => $band->id, 'platform' => 'spotify',   'url' => 'https://spotify.com/labanda',   'order' => 2]);
    }
}