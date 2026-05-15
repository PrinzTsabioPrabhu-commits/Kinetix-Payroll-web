<?php

namespace App\Http\Controllers\Learning;

use App\Http\Controllers\Controller;
use App\Services\Recommendations\RecommendationService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class RecommendationsController extends Controller
{
    public function index(Request $request, RecommendationService $recommendationService)
    {
        $user = $request->user();
        abort_unless($user, 401);

        return Inertia::render('learning/recommendations', [
            'lessons' => $recommendationService->recommendLessons($user, 10),
        ]);
    }
}

