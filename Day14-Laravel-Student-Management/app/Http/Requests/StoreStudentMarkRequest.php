<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreStudentMarkRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'student_id' => 'required|exists:students,id',
            'subject' => 'required|string|max:255',
            'marks' => 'required|integer|min:0|max:100',
        ];
    }

    public function messages(): array
    {
        return [
            'student_id.required' => 'Please select a student.',
            'student_id.exists' => 'Selected student does not exist.',
            'subject.required' => 'Subject name is required.',
            'marks.required' => 'Please enter marks.',
            'marks.min' => 'Marks cannot be less than 0.',
            'marks.max' => 'Marks cannot be greater than 100.',
        ];
    }
}