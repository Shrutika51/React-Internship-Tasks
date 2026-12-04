import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { StudentService } from './student';

export const studentGuard: CanActivateFn = (route) => {

  const studentService = inject(StudentService);
  const router = inject(Router);

  const id = Number(route.paramMap.get('id'));

  const student = studentService.getStudentById(id);

  if (student) {
    return true;
  }

  return router.createUrlTree(['/students']);
};