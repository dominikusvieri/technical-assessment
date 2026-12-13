import { Routes } from '@angular/router';
import { AuthGuard } from './core/guard/auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login').then((e) => e.Login),
    pathMatch:'full'
  },
  {
    path: 'employee',
    canActivate: [AuthGuard],
    loadComponent: () => import('./pages/employee-list/employee-list').then((e) => e.EmployeeList),
  },
  {
    path: 'employee/add',
    canActivate: [AuthGuard],
    loadComponent: () => import('./pages/employee-add/employee-add').then((e) => e.EmployeeAdd),
  },
  {
    path: 'employee/:username',
    canActivate: [AuthGuard],
    loadComponent: () =>
      import('./pages/employee-detail/employee-detail').then((e) => e.EmployeeDetail),
  },
  {
    path:'employee/edit/:username',
    canActivate:[AuthGuard],
    loadComponent:()=> import('./pages/employee-edit/employee-edit').then(e=>e.EmployeeEdit)
  },
  {
    path:'**',
    redirectTo:'login'
  }
];
