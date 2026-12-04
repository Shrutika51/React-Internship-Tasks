
import { Component, Input } from '@angular/core';
import { Student } from '../student';

@Component({
  selector: 'app-student-card',
  standalone: true,
  imports: [],
  templateUrl: './student-card.html',
  styleUrl: './student-card.css'
})
export class StudentCardComponent {

  @Input() student!: Student;

}
