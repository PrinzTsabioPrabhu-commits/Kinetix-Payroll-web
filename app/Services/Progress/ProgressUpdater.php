<?php

namespace App\Services\Progress;

use App\Models\CourseProgress;
use App\Models\Exercise;
use App\Models\ExerciseAttempt;
use App\Models\LessonProgress;
use App\Models\User;
use App\Models\UserSkillStat;
use Illuminate\Support\Facades\DB;

class ProgressUpdater
{
    public function recordAttempt(
        User $user,
        Exercise $exercise,
        bool $isCorrect,
        ?array $answer = null,
        ?int $durationMs = null,
    ): ExerciseAttempt {
        return DB::transaction(function () use ($user, $exercise, $isCorrect, $answer, $durationMs) {
            $exercise->loadMissing('module.lesson.course');

            $attempt = ExerciseAttempt::create([
                'user_id' => $user->id,
                'exercise_id' => $exercise->id,
                'is_correct' => $isCorrect,
                'answer' => $answer,
                'duration_ms' => $durationMs,
            ]);

            $skillTags = $exercise->skill_tags ?? [];
            foreach ($skillTags as $tag) {
                if (! is_string($tag) || $tag === '') {
                    continue;
                }

                $stat = UserSkillStat::query()->firstOrCreate(
                    ['user_id' => $user->id, 'skill_tag' => $tag],
                    ['attempts' => 0, 'correct' => 0],
                );

                $stat->attempts += 1;
                if ($isCorrect) {
                    $stat->correct += 1;
                }
                $stat->save();
            }

            $lesson = $exercise->module->lesson;
            $course = $lesson->course;

            $lessonExerciseIds = Exercise::query()
                ->whereHas('module', fn ($q) => $q->where('lesson_id', $lesson->id))
                ->pluck('id');

            $totalLessonExercises = $lessonExerciseIds->count();
            $attemptedLessonExercises = $totalLessonExercises === 0
                ? 0
                : ExerciseAttempt::query()
                    ->where('user_id', $user->id)
                    ->whereIn('exercise_id', $lessonExerciseIds)
                    ->distinct('exercise_id')
                    ->count('exercise_id');

            $lessonStatus = match (true) {
                $attemptedLessonExercises === 0 => 'not_started',
                $attemptedLessonExercises < $totalLessonExercises => 'in_progress',
                default => 'completed',
            };

            $lessonProgress = LessonProgress::query()->firstOrCreate(
                ['user_id' => $user->id, 'lesson_id' => $lesson->id],
                ['status' => 'not_started'],
            );

            $lessonProgress->status = $lessonStatus;
            $lessonProgress->completed_at = $lessonStatus === 'completed' ? now() : null;
            $lessonProgress->save();

            $courseLessonIds = $course->lessons()->pluck('id');
            $courseExerciseIds = Exercise::query()
                ->whereHas('module.lesson', fn ($q) => $q->whereIn('lessons.id', $courseLessonIds))
                ->pluck('id');

            $totalCourseExercises = $courseExerciseIds->count();
            $attemptedCourseExercises = $totalCourseExercises === 0
                ? 0
                : ExerciseAttempt::query()
                    ->where('user_id', $user->id)
                    ->whereIn('exercise_id', $courseExerciseIds)
                    ->distinct('exercise_id')
                    ->count('exercise_id');

            $percent = $totalCourseExercises === 0
                ? 0
                : (int) floor(($attemptedCourseExercises / $totalCourseExercises) * 100);

            $courseProgress = CourseProgress::query()->firstOrCreate(
                ['user_id' => $user->id, 'course_id' => $course->id],
                ['percent' => 0],
            );

            $courseProgress->percent = $percent;
            $courseProgress->completed_at = $percent >= 100 ? now() : null;
            $courseProgress->save();

            return $attempt;
        });
    }
}

