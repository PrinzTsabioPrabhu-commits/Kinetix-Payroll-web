<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[Fillable([
    'user_id',
    'ui_locale',
    'native_language_code',
    'target_language_code',
    'goals',
    'xp',
])]
class UserProfile extends Model
{
    protected function casts(): array
    {
        return [
            'goals' => 'array',
            'xp' => 'integer',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}

