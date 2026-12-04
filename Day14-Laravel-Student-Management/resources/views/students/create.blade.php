<!DOCTYPE html>
<html>
<head>
    <title>Add Student Marks</title>
    <style>
        body {
            font-family: Arial;
            background: #f0f5ff;
            padding: 30px;
        }

        .container {
            max-width: 500px;
            margin: auto;
            background: white;
            padding: 25px;
            border-radius: 10px;
        }

        h2 { color: #2563eb; }

        label {
            display: block;
            margin-top: 15px;
        }

        input, select {
            width: 100%;
            padding: 10px;
            margin-top: 7px;
            box-sizing: border-box;
        }

        button, a {
            display: inline-block;
            margin-top: 20px;
            background: #2563eb;
            color: white;
            padding: 10px 15px;
            border: none;
            border-radius: 5px;
            text-decoration: none;
            cursor: pointer;
        }

        .error { color: red; }
    </style>
</head>
<body>
    <div class="container">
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

            <label>Select Student</label>
            <select name="student_id">
                <option value="">-- Select Student --</option>
                @foreach($students as $student)
                    <option value="{{ $student->id }}"
                        {{ old('student_id') == $student->id ? 'selected' : '' }}>
                        {{ $student->name }}
                    </option>
                @endforeach
            </select>
            @error('student_id')
                <p class="error">{{ $message }}</p>
            @enderror

            <label>Subject</label>
            <input type="text" name="subject"
                   value="{{ old('subject') }}"
                   placeholder="Enter subject">
            @error('subject')
                <p class="error">{{ $message }}</p>
            @enderror

            <label>Marks (0–100)</label>
            <input type="number" name="marks"
                   value="{{ old('marks') }}"
                   min="0" max="100"
                   placeholder="Enter marks">
            @error('marks')
                <p class="error">{{ $message }}</p>
            @enderror

            <button type="submit">Save Marks</button>
            <a href="{{ route('student-marks.index') }}">Back</a>
        </form>
    </div>
</body>
</html>