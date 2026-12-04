import { Routes } from '@angular/router';

import { StudentListComponent } from './features/students/student-list/student-list';
import { StudentDetailsComponent } from './features/students/student-details/student-details';
import { studentGuard } from './features/students/student.guard';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'students',
    pathMatch: 'full'
  },

  {
    path: 'students',
    component: StudentListComponent
  },

  {
    path: 'students/:id',
    component: StudentDetailsComponent,
    canActivate: [studentGuard]
  },

  {
    path: '**',
    redirectTo: 'students'
  }

];