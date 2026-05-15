<?php

namespace App\Http\Controllers\Learning;

use App\Http\Controllers\Controller;
use App\Models\Exercise;
use App\Services\Progress\ProgressUpdater;
use Illuminate\Http\Request;

class ExerciseAttemptController extends Controller
{
    public function store(Request $request, Exercise $exercise, ProgressUpdater $progressUpdater)
    {
        $user = $request->user();
        abort_unless($user, 401);

        $exercise->loadMissing('module.lesson.course');
        abort_unless($exercise->module->lesson->is_published, 404);
        abort_unless($exercise->module->lesson->course->is_published, 404);

        $validated = match ($exercise->type) {
            'mcq' => $request->validate([
                'selected_index' => ['required', 'integer', 'min:0'],
                'duration_ms' => ['nullable', 'integer', 'min:0'],
            ]),
            default => $request->validate([
                'is_correct' => ['required', 'boolean'],
                'answer' => ['nullable', 'array'],
                'duration_ms' => ['nullable', 'integer', 'min:0'],
            ]),
        };

        $isCorrect = match ($exercise->type) {
            'mcq' => (int) $validated['selected_index'] === (int) ($exercise->answer_key['correct_index'] ?? -1),
            default => (bool) $validated['is_correct'],
        };

        $answer = match ($exercise->type) {
            'mcq' => ['selected_index' => (int) $validated['selected_index']],
            default => $validated['answer'] ?? null,
        };

        $progressUpdater->recordAttempt(
            $user,
            $exercise,
            $isCorrect,
            $answer,
            isset($validated['duration_ms']) ? (int) $validated['duration_ms'] : null,
        );

        return back()->with('success', 'Saved.');
    }
}

