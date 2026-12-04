<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\StudentMark;

class StudentMarkApiController extends Controller
{
    public function index()
    {
        $marks = StudentMark::with('student')->latest()->get();

        return response()->json([
            'success' => true,
            'message' => 'Student marks retrieved successfully',
            'data' => $marks
        ], 200);
    }
}
