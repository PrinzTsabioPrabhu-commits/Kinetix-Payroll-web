<?php

namespace App\Http\Controllers\Learning;

use App\Http\Controllers\Controller;
use App\Models\Course;
use Inertia\Inertia;

class CourseController extends Controller
{
    public function show(Course $course)
    {
        abort_unless($course->is_published, 404);

        return Inertia::render('learning/course', [
            'course' => $course->load('language'),
            'lessons' => $course->lessons()->where('is_published', true)->orderBy('order')->get(),
        ]);
    }
}

