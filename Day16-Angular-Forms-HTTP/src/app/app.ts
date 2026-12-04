import { Component } from '@angular/core';
import { StudentFormComponent } from './features/students/student-form/student-form';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [StudentFormComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}