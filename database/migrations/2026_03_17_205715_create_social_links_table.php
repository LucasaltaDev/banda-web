<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('social_links', function (Blueprint $table) {
            $table->id();
            $table->foreignId('band_id')->constrained()->cascadeOnDelete();
            $table->enum('platform', [
                'instagram',
                'spotify',
                'bandcamp',
                'youtube',
                'soundcloud',
                'facebook',
                'tiktok',
            ]);
            $table->string('url');
            $table->unsignedTinyInteger('order')->default(0);
            $table->timestamps();

            $table->unique(['band_id', 'platform']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('social_links');
    }
};
