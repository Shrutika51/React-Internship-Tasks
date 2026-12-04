<?php

namespace Database\Factories;

use App\Models\Student;
use Illuminate\Database\Eloquent\Factories\Factory;

class StudentMarkFactory extends Factory
{
    public function definition(): array
    {
        return [
            'student_id' => Student::factory(),
            'subject' => fake()->randomElement([
                'Java',
                'Python',
                'PHP',
                'Database',
                'Web Development'
            ]),
            'marks' => fake()->numberBetween(0, 100),
        ];
    }
}