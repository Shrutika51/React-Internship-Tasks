
<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\StudentController;

// Home page
Route::get('/', function () {
    return redirect()->route('students.index');
});

// Student routes
Route::get('/students', [StudentController::class, 'index'])
    ->name('students.index');

Route::get('/students/create', [StudentController::class, 'create'])
    ->name('students.create');

Route::post('/students', [StudentController::class, 'store'])
    ->name('students.store');

Route::get('/students/{student}/edit', [StudentController::class, 'edit'])
    ->name('students.edit');

Route::put('/students/{student}', [StudentController::class, 'update'])
    ->name('students.update');

// Delete student
Route::delete('/students/{student}', [StudentController::class, 'destroy'])
    ->name('students.destroy');

    use App\Http\Controllers\StudentMarkController;

Route::get('/student-marks', [StudentMarkController::class, 'index'])
    ->name('student-marks.index');

Route::get('/student-marks/create', [StudentMarkController::class, 'create'])
    ->name('student-marks.create');

Route::post('/student-marks', [StudentMarkController::class, 'store'])
    ->name('student-marks.store');