import { AdminComponent } from './pages/admin.component';
export const routes = [
    { path: 'admin', component: AdminComponent },
    { path: '', loadComponent: () => import('./pages/home.component').then((m) => m.HomeComponent) },
    { path: '**', redirectTo: '' }
];
//# sourceMappingURL=app.routes.js.map