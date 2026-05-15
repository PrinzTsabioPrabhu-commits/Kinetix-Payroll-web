<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('user_skill_stats', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->string('skill_tag', 100);
            $table->unsignedInteger('attempts')->default(0);
            $table->unsignedInteger('correct')->default(0);
            $table->timestamps();

            $table->unique(['user_id', 'skill_tag']);
            $table->index(['user_id', 'attempts']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('user_skill_stats');
    }
};

