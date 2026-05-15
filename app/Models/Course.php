<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

#[Fillable([
    'target_language_code',
    'level',
    'title_translations',
    'description_translations',
    'is_published',
])]
class Course extends Model
{
    protected function casts(): array
    {
        return [
            'title_translations' => 'array',
            'description_translations' => 'array',
            'is_published' => 'boolean',
        ];
    }

    public function language(): BelongsTo
    {
        return $this->belongsTo(Language::class, 'target_language_code', 'code');
    }

    public function lessons(): HasMany
    {
        return $this->hasMany(Lesson::class);
    }
}

