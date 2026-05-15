<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('courses', function (Blueprint $table) {
            $table->id();
            $table->string('target_language_code', 10);
            $table->string('level', 8);
            $table->json('title_translations');
            $table->json('description_translations')->nullable();
            $table->boolean('is_published')->default(false);
            $table->timestamps();

            $table->foreign('target_language_code')->references('code')->on('languages');
            $table->index(['target_language_code', 'level']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('courses');
    }
};

