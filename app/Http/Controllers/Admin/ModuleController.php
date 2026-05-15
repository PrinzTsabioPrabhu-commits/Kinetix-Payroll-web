<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Lesson;
use App\Models\Module;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ModuleController extends Controller
{
    public function index(Lesson $lesson)
    {
        return Inertia::render('admin/modules/index', [
            'lesson' => $lesson->load('course'),
            'modules' => $lesson->modules()->orderBy('order')->get(),
        ]);
    }

    public function create(Lesson $lesson)
    {
        return Inertia::render('admin/modules/create', [
            'lesson' => $lesson->load('course'),
        ]);
    }

    public function store(Request $request, Lesson $lesson)
    {
        $validated = $request->validate([
            'type' => ['required', 'string', 'in:vocab,grammar,shadowing,listening'],
            'order' => ['required', 'integer', 'min:0'],
            'title_translations.en' => ['required', 'string', 'max:255'],
            'title_translations.ja' => ['required', 'string', 'max:255'],
            'title_translations.ko' => ['required', 'string', 'max:255'],
        ]);

        $lesson->modules()->create([
            'type' => $validated['type'],
            'order' => (int) $validated['order'],
            'title_translations' => $validated['title_translations'],
            'config' => $request->input('config'),
        ]);

        return redirect()->route('admin.lessons.modules.index', $lesson)->with('success', 'Module created.');
    }

    public function edit(Lesson $lesson, Module $module)
    {
        abort_unless($module->lesson_id === $lesson->id, 404);

        return Inertia::render('admin/modules/edit', [
            'lesson' => $lesson->load('course'),
            'module' => $module,
        ]);
    }

    public function update(Request $request, Lesson $lesson, Module $module)
    {
        abort_unless($module->lesson_id === $lesson->id, 404);

        $validated = $request->validate([
            'type' => ['required', 'string', 'in:vocab,grammar,shadowing,listening'],
            'order' => ['required', 'integer', 'min:0'],
            'title_translations.en' => ['required', 'string', 'max:255'],
            'title_translations.ja' => ['required', 'string', 'max:255'],
            'title_translations.ko' => ['required', 'string', 'max:255'],
        ]);

        $module->update([
            'type' => $validated['type'],
            'order' => (int) $validated['order'],
            'title_translations' => $validated['title_translations'],
            'config' => $request->input('config'),
        ]);

        return redirect()->route('admin.lessons.modules.index', $lesson)->with('success', 'Module updated.');
    }

    public function destroy(Lesson $lesson, Module $module)
    {
        abort_unless($module->lesson_id === $lesson->id, 404);

        $module->delete();

        return redirect()->route('admin.lessons.modules.index', $lesson)->with('success', 'Module deleted.');
    }
}

