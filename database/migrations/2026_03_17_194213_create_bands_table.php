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
        Schema::create('bands', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->text('bio')->nullable();
            $table->year('founded_year')->nullable();
            $table->string('city')->nullable();
            $table->string('country')->nullable()->default('AR');
            $table->string('photo_path')->nullable();
            $table->string('wallpaper_path')->nullable();
            $table->string('wallpaper_type')->default('generated');
            $table->string('wallpaper_preset')->nullable();
            $table->string('contact_email')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('bands');
    }
};
