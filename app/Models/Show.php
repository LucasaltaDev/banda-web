<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Show extends Model
{
    protected $fillable = [
        'band_id',
        'date',
        'time',
        'venue',
        'city',
        'country',
        'ticket_url',
        'ticket_price',
        'notes',
        'is_cancelled',
    ];

    public function band()
    {
        return $this->belongsTo(Band::class);
    }
}