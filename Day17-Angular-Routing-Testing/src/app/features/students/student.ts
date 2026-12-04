import { Injectable } from '@angular/core';

export interface Student {
  id: number;
  name: string;
  email: string;
  course: string;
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
      course: 'Computer Science'
    },
    {
      id: 2,
      name: 'Priya Patil',
      email: 'priya@gmail.com',
      course: 'Information Technology'
    },
    {
      id: 3,
      name: 'Amit Kumar',
      email: 'amit@gmail.com',
      course: 'Data Science'
    },
    {
      id: 4,
      name: 'Sneha Deshmukh',
      email: 'sneha@gmail.com',
      course: 'Computer Engineering'
    }
  ];

  getStudents(): Student[] {
    return this.students;
  }

  getStudentById(id: number): Student | undefined {
    return this.students.find(student => student.id === id);
  }
}