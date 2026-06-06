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
        Schema::create('albums', function (Blueprint $table) {
            $table->id();
            $table->foreignId('band_id')->constrained()->cascadeOnDelete();
            $table->string('title');
            $table->year('release_year');
            $table->string('cover_path')->nullable();
            $table->enum('type', ['album', 'ep', 'single', 'demo'])->default('album');
            $table->string('spotify_url')->nullable();
            $table->string('bandcamp_url')->nullable();
            $table->string('youtube_url')->nullable();
            $table->text('description')->nullable();
            $table->unsignedTinyInteger('order')->default(0);
            $table->boolean('is_published')->default(true);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('albums');
    }
};
