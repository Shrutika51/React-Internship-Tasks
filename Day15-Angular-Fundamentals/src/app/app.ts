
import { Component } from '@angular/core';
import { StudentService, Student } from './features/students/student';
import { StudentCardComponent } from './features/students/student-card/student-card';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [StudentCardComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  students: Student[] = [];

  constructor(private studentService: StudentService) {
    this.students = this.studentService.getStudents();
  }

}
