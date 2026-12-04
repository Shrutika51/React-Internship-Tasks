<?php

namespace Database\Seeders;

use App\Models\Student;
use App\Models\StudentMark;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $student = Student::factory()->create();

        StudentMark::factory()
            ->count(5)
            ->create([
                'student_id' => $student->id,
            ]);
    }
}