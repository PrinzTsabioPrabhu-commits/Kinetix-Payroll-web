<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Exercise;
use App\Models\Module;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ExerciseController extends Controller
{
    public function index(Module $module)
    {
        return Inertia::render('admin/exercises/index', [
            'module' => $module->load('lesson.course'),
            'exercises' => $module->exercises()->latest()->get(),
        ]);
    }

    public function create(Module $module)
    {
        return Inertia::render('admin/exercises/create', [
            'module' => $module->load('lesson.course'),
        ]);
    }

    public function store(Request $request, Module $module)
    {
        $validated = $request->validate([
            'type' => ['required', 'string', 'in:flashcard,mcq,text'],
            'prompt_translations.en' => ['required', 'string'],
            'prompt_translations.ja' => ['required', 'string'],
            'prompt_translations.ko' => ['required', 'string'],
            'choices_translations.en' => ['nullable', 'array'],
            'choices_translations.ja' => ['nullable', 'array'],
            'choices_translations.ko' => ['nullable', 'array'],
            'answer_key' => ['required', 'array'],
            'skill_tags' => ['nullable', 'array'],
        ]);

        $module->exercises()->create([
            'type' => $validated['type'],
            'prompt_translations' => $validated['prompt_translations'],
            'choices_translations' => $validated['choices_translations'] ?? null,
            'answer_key' => $validated['answer_key'],
            'skill_tags' => $validated['skill_tags'] ?? null,
            'config' => $request->input('config'),
        ]);

        return redirect()->route('admin.modules.exercises.index', $module)->with('success', 'Exercise created.');
    }

    public function edit(Module $module, Exercise $exercise)
    {
        abort_unless($exercise->module_id === $module->id, 404);

        return Inertia::render('admin/exercises/edit', [
            'module' => $module->load('lesson.course'),
            'exercise' => $exercise,
        ]);
    }

    public function update(Request $request, Module $module, Exercise $exercise)
    {
        abort_unless($exercise->module_id === $module->id, 404);

        $validated = $request->validate([
            'type' => ['required', 'string', 'in:flashcard,mcq,text'],
            'prompt_translations.en' => ['required', 'string'],
            'prompt_translations.ja' => ['required', 'string'],
            'prompt_translations.ko' => ['required', 'string'],
            'choices_translations.en' => ['nullable', 'array'],
            'choices_translations.ja' => ['nullable', 'array'],
            'choices_translations.ko' => ['nullable', 'array'],
            'answer_key' => ['required', 'array'],
            'skill_tags' => ['nullable', 'array'],
        ]);

        $exercise->update([
            'type' => $validated['type'],
            'prompt_translations' => $validated['prompt_translations'],
            'choices_translations' => $validated['choices_translations'] ?? null,
            'answer_key' => $validated['answer_key'],
            'skill_tags' => $validated['skill_tags'] ?? null,
            'config' => $request->input('config'),
        ]);

        return redirect()->route('admin.modules.exercises.index', $module)->with('success', 'Exercise updated.');
    }

    public function destroy(Module $module, Exercise $exercise)
    {
        abort_unless($exercise->module_id === $module->id, 404);

        $exercise->delete();

        return redirect()->route('admin.modules.exercises.index', $module)->with('success', 'Exercise deleted.');
    }
}

