<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('user_profiles', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->string('ui_locale', 10)->default('en');
            $table->string('native_language_code', 10)->nullable();
            $table->string('target_language_code', 10)->nullable();
            $table->json('goals')->nullable();
            $table->unsignedBigInteger('xp')->default(0);
            $table->timestamps();

            $table->unique('user_id');
            $table->foreign('native_language_code')->references('code')->on('languages');
            $table->foreign('target_language_code')->references('code')->on('languages');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('user_profiles');
    }
};

