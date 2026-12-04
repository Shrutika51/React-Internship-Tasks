<!DOCTYPE html>
<html>
<head>
    <title>Student Marks</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            background: #f0f5ff;
            padding: 30px;
        }

        .container {
            max-width: 900px;
            margin: auto;
            background: white;
            padding: 25px;
            border-radius: 10px;
        }

        h2 {
            color: #2563eb;
        }

        a, button {
            background: #2563eb;
            color: white;
            padding: 9px 14px;
            text-decoration: none;
            border: none;
            border-radius: 5px;
            cursor: pointer;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 20px;
        }

        th, td {
            padding: 12px;
            border: 1px solid #ddd;
            text-align: left;
        }

        th {
            background: #dbeafe;
        }

        .success {
            color: green;
            margin: 15px 0;
        }
    </style>
</head>
<body>
    <div class="container">
        <h2>Student Marks Management</h2>

        <a href="{{ route('student-marks.create') }}">Add Student Marks</a>

        @if(session('success'))
            <p class="success">{{ session('success') }}</p>
        @endif

        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Student Name</th>
                    <th>Subject</th>
                    <th>Marks</th>
                </tr>
            </thead>
            <tbody>
                @forelse($marks as $mark)
                    <tr>
                        <td>{{ $mark->id }}</td>
                        <td>{{ $mark->student->name }}</td>
                        <td>{{ $mark->subject }}</td>
                        <td>{{ $mark->marks }}</td>
                    </tr>
                @empty
                    <tr>
                        <td colspan="4">No student marks available.</td>
                    </tr>
                @endforelse
            </tbody>
        </table>

        <div style="margin-top: 20px;">
            {{ $marks->links() }}
        </div>
    </div>
</body>
</html>