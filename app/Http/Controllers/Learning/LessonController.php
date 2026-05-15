<?php

namespace App\Http\Controllers\Learning;

use App\Http\Controllers\Controller;
use App\Models\ExerciseAttempt;
use App\Models\Lesson;
use Illuminate\Http\Request;
use Inertia\Inertia;

class LessonController extends Controller
{
    public function show(Request $request, Lesson $lesson)
    {
        abort_unless($lesson->is_published, 404);
        abort_unless($lesson->course->is_published, 404);

        $lesson->load(['course', 'modules' => function ($q) {
            $q->orderBy('order')->with(['exercises' => function ($q) {
                $q->orderBy('id');
            }]);
        }]);

        $exerciseIds = $lesson->modules->flatMap(fn ($m) => $m->exercises->pluck('id'))->unique()->values();
        $attemptedExerciseIds = [];

        if ($request->user() && $exerciseIds->count()) {
            $attemptedExerciseIds = ExerciseAttempt::query()
                ->where('user_id', $request->user()->id)
                ->whereIn('exercise_id', $exerciseIds)
                ->distinct('exercise_id')
                ->pluck('exercise_id')
                ->all();
        }

        return Inertia::render('learning/lesson', [
            'lesson' => $lesson,
            'attemptedExerciseIds' => $attemptedExerciseIds,
        ]);
    }
}

