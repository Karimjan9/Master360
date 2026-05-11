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
        Schema::create('tour_hotspots', function (Blueprint $table) {
            $table->id();
            $table->foreignId('tour_scene_id')->constrained()->cascadeOnDelete();
            $table->foreignId('target_scene_id')->nullable()->constrained('tour_scenes')->nullOnDelete();
            $table->string('label');
            $table->decimal('yaw', 8, 3);
            $table->decimal('pitch', 8, 3);
            $table->string('type')->default('scene');
            $table->json('meta')->nullable();
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('tour_hotspots');
    }
};
