import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { StudentService } from '../student';

@Component({
  selector: 'app-student-details',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './student-details.html',
  styleUrl: './student-details.css'
})
export class StudentDetailsComponent {

  private route = inject(ActivatedRoute);
  private studentService = inject(StudentService);

  student = this.studentService.getStudentById(
    Number(this.route.snapshot.paramMap.get('id'))
  );

}