<?php

namespace App\Http\Controllers\Learning;

use App\Http\Controllers\Controller;
use App\Models\Course;
use App\Models\Language;
use Inertia\Inertia;

class CatalogController extends Controller
{
    public function index()
    {
        return Inertia::render('learning/catalog', [
            'languages' => Language::query()->where('is_active', true)->orderBy('code')->get(),
            'courses' => Course::query()
                ->where('is_published', true)
                ->withCount('lessons')
                ->orderBy('target_language_code')
                ->orderBy('level')
                ->get(),
        ]);
    }
}

