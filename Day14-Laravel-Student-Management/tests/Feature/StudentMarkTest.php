<?php

namespace Tests\Feature;

use Tests\TestCase;
use App\Models\Student;
use App\Models\StudentMark;
use Illuminate\Foundation\Testing\RefreshDatabase;

class StudentMarkTest extends TestCase
{
    use RefreshDatabase;

    public function test_student_marks_page_loads(): void
    {
        $response = $this->get('/student-marks');

        $response->assertStatus(200);
    }

    public function test_student_marks_can_be_created(): void
    {
        $student = Student::create([
            'name' => 'Test Student',
            'email' => 'test@example.com',
            'course' => 'Java',
        ]);

        $response = $this->post('/student-marks', [
            'student_id' => $student->id,
            'subject' => 'Java',
            'marks' => 85,
        ]);

        $response->assertRedirect('/student-marks');

        $this->assertDatabaseHas('student_marks', [
            'student_id' => $student->id,
            'subject' => 'Java',
            'marks' => 85,
        ]);
    }

    public function test_marks_above_100_are_rejected(): void
    {
        $student = Student::create([
            'name' => 'Test Student',
            'email' => 'test@example.com',
            'course' => 'Java',
        ]);

        $response = $this->from('/student-marks/create')
            ->post('/student-marks', [
                'student_id' => $student->id,
                'subject' => 'Java',
                'marks' => 150,
            ]);

        $response->assertSessionHasErrors('marks');
    }

    public function test_subject_is_required(): void
    {
        $student = Student::create([
            'name' => 'Test Student',
            'email' => 'test@example.com',
            'course' => 'Java',
        ]);

        $response = $this->from('/student-marks/create')
            ->post('/student-marks', [
                'student_id' => $student->id,
                'subject' => '',
                'marks' => 80,
            ]);

        $response->assertSessionHasErrors('subject');
    }
}