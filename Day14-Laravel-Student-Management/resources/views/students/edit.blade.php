
<!DOCTYPE html>
<html>
<head>
    <title>Edit Student</title>

    <style>
        body {
            font-family: Arial, sans-serif;
            background: #eef4ff;
            padding: 30px;
        }

        .container {
            max-width: 500px;
            margin: auto;
            background: white;
            padding: 25px;
            border-radius: 10px;
        }

        h1 {
            color: #2455a4;
        }

        input {
            width: 100%;
            padding: 10px;
            margin: 10px 0;
            box-sizing: border-box;
        }

        button {
            background: #2455a4;
            color: white;
            padding: 10px 20px;
            border: none;
            cursor: pointer;
        }

        .error {
            color: red;
        }

        a {
            color: #2455a4;
        }
    </style>
</head>

<body>

<div class="container">

    <h1>Edit Student Details</h1>

    @if($errors->any())
        <div class="error">
            <ul>
                @foreach($errors->all() as $error)
                    <li>{{ $error }}</li>
                @endforeach
            </ul>
        </div>
    @endif

    <form action="{{ route('students.update', $student->id) }}" method="POST">

        @csrf
        @method('PUT')

        <label>Student Name</label>
        <input type="text" name="name"
               value="{{ old('name', $student->name) }}">

        <label>Email</label>
        <input type="email" name="email"
               value="{{ old('email', $student->email) }}">

        <label>Course</label>
        <input type="text" name="course"
               value="{{ old('course', $student->course) }}">

        <button type="submit">Update Student</button>

    </form>

    <br>

    <a href="{{ route('students.index') }}">Back to Student List</a>

</div>

</body>
</html>
