<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Course;
use App\Models\Lesson;
use Illuminate\Http\Request;
use Inertia\Inertia;

class LessonController extends Controller
{
    public function index(Course $course)
    {
        return Inertia::render('admin/lessons/index', [
            'course' => $course,
            'lessons' => $course->lessons()->orderBy('order')->get(),
        ]);
    }

    public function create(Course $course)
    {
        return Inertia::render('admin/lessons/create', [
            'course' => $course,
        ]);
    }

    public function store(Request $request, Course $course)
    {
        $validated = $request->validate([
            'order' => ['required', 'integer', 'min:0'],
            'title_translations.en' => ['required', 'string', 'max:255'],
            'title_translations.ja' => ['required', 'string', 'max:255'],
            'title_translations.ko' => ['required', 'string', 'max:255'],
            'summary_translations.en' => ['nullable', 'string'],
            'summary_translations.ja' => ['nullable', 'string'],
            'summary_translations.ko' => ['nullable', 'string'],
            'is_published' => ['boolean'],
        ]);

        $course->lessons()->create([
            'order' => (int) $validated['order'],
            'title_translations' => $validated['title_translations'],
            'summary_translations' => $validated['summary_translations'] ?? null,
            'is_published' => (bool) ($validated['is_published'] ?? false),
        ]);

        return redirect()->route('admin.courses.lessons.index', $course)->with('success', 'Lesson created.');
    }

    public function edit(Course $course, Lesson $lesson)
    {
        abort_unless($lesson->course_id === $course->id, 404);

        return Inertia::render('admin/lessons/edit', [
            'course' => $course,
            'lesson' => $lesson,
        ]);
    }

    public function update(Request $request, Course $course, Lesson $lesson)
    {
        abort_unless($lesson->course_id === $course->id, 404);

        $validated = $request->validate([
            'order' => ['required', 'integer', 'min:0'],
            'title_translations.en' => ['required', 'string', 'max:255'],
            'title_translations.ja' => ['required', 'string', 'max:255'],
            'title_translations.ko' => ['required', 'string', 'max:255'],
            'summary_translations.en' => ['nullable', 'string'],
            'summary_translations.ja' => ['nullable', 'string'],
            'summary_translations.ko' => ['nullable', 'string'],
            'is_published' => ['boolean'],
        ]);

        $lesson->update([
            'order' => (int) $validated['order'],
            'title_translations' => $validated['title_translations'],
            'summary_translations' => $validated['summary_translations'] ?? null,
            'is_published' => (bool) ($validated['is_published'] ?? false),
        ]);

        return redirect()->route('admin.courses.lessons.index', $course)->with('success', 'Lesson updated.');
    }

    public function destroy(Course $course, Lesson $lesson)
    {
        abort_unless($lesson->course_id === $course->id, 404);

        $lesson->delete();

        return redirect()->route('admin.courses.lessons.index', $course)->with('success', 'Lesson deleted.');
    }
}

