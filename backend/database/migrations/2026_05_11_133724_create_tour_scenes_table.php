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
        Schema::create('tour_scenes', function (Blueprint $table) {
            $table->id();
            $table->foreignId('tour_id')->constrained()->cascadeOnDelete();
            $table->string('title');
            $table->string('scene_key');
            $table->string('panorama_path');
            $table->string('thumbnail_path')->nullable();
            $table->decimal('default_yaw', 8, 3)->default(0);
            $table->decimal('default_pitch', 8, 3)->default(0);
            $table->decimal('default_zoom', 8, 3)->nullable();
            $table->boolean('is_start_scene')->default(false);
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();

            $table->unique(['tour_id', 'scene_key']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('tour_scenes');
    }
};
