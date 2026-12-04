
import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { StudentApi } from '../student-api';

@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './student-form.html',
  styleUrl: './student-form.css'
})
export class StudentFormComponent {

  private fb = inject(FormBuilder);
  private studentApi = inject(StudentApi);

  loading = false;
  successMessage = '';
  errorMessage = '';

  studentForm = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    course: ['', Validators.required]
  });

  onSubmit() {

    if (this.studentForm.invalid) {
      this.studentForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.successMessage = '';
    this.errorMessage = '';

    const student = this.studentForm.getRawValue();

    this.studentApi.registerStudent(student).subscribe({

      next: (response) => {
        this.loading = false;
        this.successMessage =
          'Student registered successfully! Student ID: ' + response.id;

        this.studentForm.reset();
      },

      error: (error) => {
        this.loading = false;
        this.errorMessage =
          'Something went wrong. Please try again.';
        console.error('API Error:', error);
      }

    });
  }
}

