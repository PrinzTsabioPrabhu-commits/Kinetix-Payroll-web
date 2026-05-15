<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Course;
use App\Models\Language;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CourseController extends Controller
{
    public function index()
    {
        return Inertia::render('admin/courses/index', [
            'courses' => Course::with('language')->latest()->get(),
        ]);
    }

    public function create()
    {
        return Inertia::render('admin/courses/create', [
            'languages' => Language::query()->where('is_active', true)->orderBy('code')->get(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'target_language_code' => ['required', 'string', 'exists:languages,code'],
            'level' => ['required', 'string', 'max:8'],
            'title_translations.en' => ['required', 'string', 'max:255'],
            'title_translations.ja' => ['required', 'string', 'max:255'],
            'title_translations.ko' => ['required', 'string', 'max:255'],
            'description_translations.en' => ['nullable', 'string'],
            'description_translations.ja' => ['nullable', 'string'],
            'description_translations.ko' => ['nullable', 'string'],
            'is_published' => ['boolean'],
        ]);

        Course::create([
            'target_language_code' => $validated['target_language_code'],
            'level' => $validated['level'],
            'title_translations' => $validated['title_translations'],
            'description_translations' => $validated['description_translations'] ?? null,
            'is_published' => (bool) ($validated['is_published'] ?? false),
        ]);

        return redirect()->route('admin.courses.index')->with('success', 'Course created.');
    }

    public function edit(Course $course)
    {
        return Inertia::render('admin/courses/edit', [
            'course' => $course->load('language'),
            'languages' => Language::query()->where('is_active', true)->orderBy('code')->get(),
        ]);
    }

    public function update(Request $request, Course $course)
    {
        $validated = $request->validate([
            'target_language_code' => ['required', 'string', 'exists:languages,code'],
            'level' => ['required', 'string', 'max:8'],
            'title_translations.en' => ['required', 'string', 'max:255'],
            'title_translations.ja' => ['required', 'string', 'max:255'],
            'title_translations.ko' => ['required', 'string', 'max:255'],
            'description_translations.en' => ['nullable', 'string'],
            'description_translations.ja' => ['nullable', 'string'],
            'description_translations.ko' => ['nullable', 'string'],
            'is_published' => ['boolean'],
        ]);

        $course->update([
            'target_language_code' => $validated['target_language_code'],
            'level' => $validated['level'],
            'title_translations' => $validated['title_translations'],
            'description_translations' => $validated['description_translations'] ?? null,
            'is_published' => (bool) ($validated['is_published'] ?? false),
        ]);

        return redirect()->route('admin.courses.index')->with('success', 'Course updated.');
    }

    public function destroy(Course $course)
    {
        $course->delete();

        return redirect()->route('admin.courses.index')->with('success', 'Course deleted.');
    }
}

