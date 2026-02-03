import { Routes } from '@angular/router';
import { EmployeeListComponent } from './components/employee-list/employee-list';
import { AdminDashboardComponent } from './components/admin-dashboard/admin-dashboard';
import { LoginComponent } from './components/login/login';
import { authGuard } from './guards/auth.guard';
import { roleGuard } from './guards/role.guard';

export const routes: Routes = [
    { path: 'login', component: LoginComponent },
    {
        path: '',
        component: EmployeeListComponent,
        canActivate: [authGuard]
    },
    {
        path: 'admin',
        component: AdminDashboardComponent,
        canActivate: [authGuard, roleGuard('ADMIN')]
    },
    {
        path: 'employee-dashboard',
        loadComponent: () => import('./components/employee-dashboard/employee-dashboard').then(m => m.EmployeeDashboardComponent),
        canActivate: [authGuard, roleGuard('EMPLOYEE')]
    },
    {
        path: 'client-dashboard',
        loadComponent: () => import('./components/client-dashboard/client-dashboard').then(m => m.ClientDashboardComponent),
        canActivate: [authGuard, roleGuard('CLIENT')]
    },
    { path: '**', redirectTo: '' }
];
