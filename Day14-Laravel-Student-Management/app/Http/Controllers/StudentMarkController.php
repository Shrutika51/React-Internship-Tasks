<?php

namespace App\Http\Controllers;

use App\Models\Student;
use App\Models\StudentMark;
use App\Http\Requests\StoreStudentMarkRequest;

class StudentMarkController extends Controller
{
    public function index()
    {
        $marks = StudentMark::with('student')->latest()->paginate(5);

        return view('student_marks.index', compact('marks'));
    }

    public function create()
    {
        $students = Student::all();

        return view('student_marks.create', compact('students'));
    }

public function store(StoreStudentMarkRequest $request)
{
    StudentMark::create($request->validated());

    return redirect()
        ->route('student-marks.index')
        ->with('success', 'Student marks added successfully!');
}
}