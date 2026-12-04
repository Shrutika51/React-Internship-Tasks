
import { Injectable } from '@angular/core';

export interface Student {
  id: number;
  name: string;
  email: string;
  course: string;
  status: string;
}

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  private students: Student[] = [
    {
      id: 1,
      name: 'Rahul Sharma',
      email: 'rahul@gmail.com',
      course: 'Computer Science',
      status: 'Active'
    },
    {
      id: 2,
      name: 'Priya Patil',
      email: 'priya@gmail.com',
      course: 'Information Technology',
      status: 'Active'
    },
    {
      id: 3,
      name: 'Amit Kumar',
      email: 'amit@gmail.com',
      course: 'Computer Engineering',
      status: 'Inactive'
    },
    {
      id: 4,
      name: 'Sneha Deshmukh',
      email: 'sneha@gmail.com',
      course: 'Data Science',
      status: 'Active'
    }
  ];

  getStudents(): Student[] {
    return this.students;
  }
}
