<?php

namespace App\Http\Controllers;

use App\Models\Student;
use App\Models\StudentMark;
use Illuminate\Http\Request;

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

    public function store(Request $request)
    {
        $validated = $request->validate([
            'student_id' => 'required|exists:students,id',
            'subject' => 'required|string|max:255',
            'marks' => 'required|integer|min:0|max:100',
        ]);

        StudentMark::create($validated);

        return redirect()->route('student-marks.index')
            ->with('success', 'Student marks added successfully!');
    }
}