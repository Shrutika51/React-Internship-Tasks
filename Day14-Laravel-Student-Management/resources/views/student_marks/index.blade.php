<!DOCTYPE html>
<html>
<head>
    <title>Student Marks</title>
</head>
<body>
    <h2>Student Marks Management</h2>

    <a href="{{ route('student-marks.create') }}">Add Marks</a>
    <a href="{{ route('students.index') }}">Students</a>

    @if(session('success'))
        <p style="color:green">{{ session('success') }}</p>
    @endif

    <table border="1" cellpadding="10">
        <tr>
            <th>ID</th>
            <th>Student Name</th>
            <th>Subject</th>
            <th>Marks</th>
        </tr>

        @forelse($marks as $mark)
            <tr>
                <td>{{ $mark->id }}</td>
                <td>{{ $mark->student->name ?? 'Student not found' }}</td>
                <td>{{ $mark->subject }}</td>
                <td>{{ $mark->marks }}</td>
            </tr>
        @empty
            <tr>
                <td colspan="4">No marks available.</td>
            </tr>
        @endforelse
    </table>

    {{ $marks->links() }}
</body>
</html>