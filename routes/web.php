<?php

use Illuminate\Support\Facades\Route;
use Laravel\Fortify\Features;
use App\Http\Controllers\EmployeeController;
use App\Http\Controllers\LocaleController;
use App\Http\Controllers\Admin\CourseController as AdminCourseController;
use App\Http\Controllers\Admin\ExerciseController as AdminExerciseController;
use App\Http\Controllers\Admin\LessonController as AdminLessonController;
use App\Http\Controllers\Admin\ModuleController as AdminModuleController;
use App\Http\Controllers\Learning\CatalogController as LearningCatalogController;
use App\Http\Controllers\Learning\CourseController as LearningCourseController;
use App\Http\Controllers\Learning\ExerciseAttemptController as LearningExerciseAttemptController;
use App\Http\Controllers\Learning\LessonController as LearningLessonController;
use App\Http\Controllers\Learning\ProgressController as LearningProgressController;
use App\Http\Controllers\Learning\RecommendationsController as LearningRecommendationsController;
use App\Http\Middleware\EnsureAdmin;

Route::inertia('/', 'welcome', [
    'canRegister' => Features::enabled(Features::registration()),
])->name('home');

Route::post('/locale', [LocaleController::class, 'update'])->name('locale.update');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/dashboard', [App\Http\Controllers\DashboardController::class, 'index'])->name('dashboard');
    Route::resource('/employees', EmployeeController::class);
    Route::resource('/payroll', App\Http\Controllers\PayrollController::class);
    Route::resource('/attendance', App\Http\Controllers\AttendanceController::class);
    Route::get('/leave', [App\Http\Controllers\LeaveController::class, 'index'])->name('leave.index');
    Route::put('/leave/{leaveRequest}/status', [App\Http\Controllers\LeaveController::class, 'updateStatus'])->name('leave.updateStatus');
    Route::resource('/leave-requests', App\Http\Controllers\LeaveRequestController::class)->except(['index']);
    Route::resource('/payslips', App\Http\Controllers\PayslipController::class);

    Route::prefix('learn')->name('learning.')->group(function () {
        Route::get('/', [LearningCatalogController::class, 'index'])->name('catalog');
        Route::get('/courses/{course}', [LearningCourseController::class, 'show'])->name('courses.show');
        Route::get('/lessons/{lesson}', [LearningLessonController::class, 'show'])->name('lessons.show');
        Route::post('/exercises/{exercise}/attempt', [LearningExerciseAttemptController::class, 'store'])->name('exercises.attempt');
        Route::get('/recommendations', [LearningRecommendationsController::class, 'index'])->name('recommendations');
        Route::get('/progress', [LearningProgressController::class, 'show'])->name('progress');
    });

    Route::middleware([EnsureAdmin::class])->prefix('admin')->name('admin.')->group(function () {
        Route::resource('courses', AdminCourseController::class)->except(['show']);
        Route::resource('courses.lessons', AdminLessonController::class)->except(['show']);
        Route::resource('lessons.modules', AdminModuleController::class)->except(['show']);
        Route::resource('modules.exercises', AdminExerciseController::class)->except(['show']);
    });
});

require __DIR__.'/settings.php';
