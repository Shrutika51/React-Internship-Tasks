import { StudentService } from './student';

describe('StudentService', () => {
  let service: StudentService;

  beforeEach(() => {
    service = new StudentService();
  });

  it('should return all students', () => {
    const students = service.getStudents();
    expect(students.length).toBe(4);
  });

  it('should return Rahul Sharma using student ID 1', () => {
    const student = service.getStudentById(1);

    expect(student?.name).toBe('Rahul Sharma');
    expect(student?.email).toBe('rahul@gmail.com');
  });

  it('should return Priya Patil using student ID 2', () => {
    const student = service.getStudentById(2);
    expect(student?.name).toBe('Priya Patil');
  });

  it('should return undefined for an invalid student ID', () => {
    const student = service.getStudentById(99);
    expect(student).toBeUndefined();
  });
});