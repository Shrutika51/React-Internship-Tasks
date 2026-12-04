<!DOCTYPE html>
<html>
<head>
    <title>Add Student Marks</title>
</head>
<body style="font-family: Arial; padding: 30px; background: #eef4ff;">

    <h1>Day 14 - Student Marks Management</h1>
    <h2>Add Student Marks</h2>
@if ($errors->any())
    <div style="color: red; background: #ffe6e6; padding: 10px;">
        <ul>
            @foreach ($errors->all() as $error)
                <li>{{ $error }}</li>
            @endforeach
        </ul>
    </div>
@endif
    <form action="{{ route('student-marks.store') }}" method="POST">
        @csrf

        <label>Select Student:</label>
        <select name="student_id">
            <option value="">Select Student</option>

            @foreach($students as $student)
                <option value="{{ $student->id }}">
                    {{ $student->name }}
                </option>
            @endforeach
        </select>

        <br><br>

        <label>Subject:</label>
        <input type="text" name="subject" placeholder="Enter subject">

        <br><br>

        <label>Marks:</label>
        <input type="number" name="marks" min="0" max="100">

        <br><br>

        <button type="submit">Save Marks</button>
    </form>

    <br>
    <a href="{{ route('student-marks.index') }}">Back to Student Marks</a>

</body>
</html>