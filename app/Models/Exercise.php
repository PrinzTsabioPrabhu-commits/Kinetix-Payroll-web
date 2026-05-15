<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[Fillable([
    'module_id',
    'type',
    'prompt_translations',
    'choices_translations',
    'answer_key',
    'skill_tags',
    'config',
])]
class Exercise extends Model
{
    protected function casts(): array
    {
        return [
            'prompt_translations' => 'array',
            'choices_translations' => 'array',
            'answer_key' => 'array',
            'skill_tags' => 'array',
            'config' => 'array',
        ];
    }

    public function module(): BelongsTo
    {
        return $this->belongsTo(Module::class);
    }
}

