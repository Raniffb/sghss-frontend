import { Routes } from '@angular/router';
import { Login } from './features/auth/pages/login/login';
import { Dashboard } from './features/dashboard/pages/main/main';
import { PatientsList } from './features/patients/pages/list/list';
import { PatientForm } from './features/patients/pages/form/form';
import { AppointmentsList } from './features/appointments/pages/list/list';
import { authGuard } from './core/auth/auth.guard';
import { NotFound } from './shared/not-found/not-found';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'login' },
  { path: 'login', component: Login },
  { path: 'dashboard', component: Dashboard, canActivate: [authGuard] },
  { path: 'patients', component: PatientsList, canActivate: [authGuard] },
  { path: 'patients/new', component: PatientForm, canActivate: [authGuard] },
  {
    path: 'appointments',
    component: AppointmentsList,
    canActivate: [authGuard],
  },
  { path: '**', component: NotFound },
];
