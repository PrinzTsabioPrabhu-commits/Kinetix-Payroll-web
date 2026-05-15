<?php

namespace App\Services\Recommendations;

use App\Models\Lesson;
use App\Models\User;
use App\Models\UserProfile;
use App\Models\UserSkillStat;

class RecommendationService
{
    public function recommendLessons(User $user, int $limit = 5)
    {
        $profile = UserProfile::query()->where('user_id', $user->id)->first();
        $targetLanguageCode = $profile?->target_language_code;

        $weakSkills = UserSkillStat::query()
            ->where('user_id', $user->id)
            ->where('attempts', '>', 0)
            ->orderByRaw('(correct * 1.0 / attempts) asc')
            ->orderBy('attempts', 'desc')
            ->limit(5)
            ->pluck('skill_tag')
            ->filter()
            ->values()
            ->all();

        $query = Lesson::query()
            ->where('is_published', true)
            ->whereHas('course', function ($q) use ($targetLanguageCode) {
                $q->where('is_published', true);

                if ($targetLanguageCode) {
                    $q->where('target_language_code', $targetLanguageCode);
                }
            })
            ->with('course')
            ->orderBy('order');

        if (count($weakSkills)) {
            $query->whereHas('modules.exercises', function ($q) use ($weakSkills) {
                $q->where(function ($inner) use ($weakSkills) {
                    foreach ($weakSkills as $tag) {
                        $inner->orWhereJsonContains('skill_tags', $tag);
                    }
                });
            });
        }

        return $query->limit($limit)->get();
    }
}

