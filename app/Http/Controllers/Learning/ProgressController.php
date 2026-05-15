<?php

namespace App\Http\Controllers\Learning;

use App\Http\Controllers\Controller;
use App\Models\CourseProgress;
use App\Models\UserProfile;
use App\Models\UserSkillStat;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ProgressController extends Controller
{
    public function show(Request $request)
    {
        $user = $request->user();
        abort_unless($user, 401);

        $profile = UserProfile::query()->firstOrCreate(
            ['user_id' => $user->id],
            ['ui_locale' => app()->getLocale()],
        );

        return Inertia::render('learning/progress', [
            'profile' => $profile,
            'courseProgress' => CourseProgress::query()
                ->where('user_id', $user->id)
                ->with('course')
                ->orderByDesc('updated_at')
                ->get(),
            'skillStats' => UserSkillStat::query()
                ->where('user_id', $user->id)
                ->orderByRaw('(correct * 1.0 / attempts) asc')
                ->orderByDesc('attempts')
                ->limit(50)
                ->get(),
        ]);
    }
}

