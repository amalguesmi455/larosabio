import { Routes } from '@angular/router';
import { AdminComponent } from './pages/admin.component';

export const routes: Routes = [
  { path: 'admin', component: AdminComponent },
  { path: '', loadComponent: () => import('./pages/landingpage.component').then((m) => m.LandingPageComponent) },
  { path: '**', redirectTo: '' }
];
