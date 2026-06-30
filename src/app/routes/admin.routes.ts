import { Route } from '@angular/router';
import { MainLayout } from '../layout/main-layout/main-layout';
import path from 'path';

export const ADMIN_ROUTES: Route[] = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full',
  },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('../features/dashboard/admin/dashboard-admin/dashboard-admin')
        .then(m => m.DashboardAdmin),
  },
  {
    path: 'setting',
    loadComponent: () =>
      import('../features/configuracion/configuracion')
        .then(m => m.Configuracion),
  },
  {
    path: 'user',
    loadComponent: () =>
      import('../features/user/user/user')
        .then(m => m.User),
  },
  {
    path: 'facultades',
    loadComponent: () =>
      import('../features/facultad/facultad')
        .then(m => m.Facultad),
  },
  {
    path: 'asignacion',
    loadComponent: () =>
      import('../features/asignaciones/asignaciones')
        .then(m => m.Asignaciones),
  },
  {
    path: 'carreras',
    loadComponent: () =>
      import('../features/carreras/carreras')
        .then(m => m.Carreras),
  },
  {
    path: 'notas',
    loadComponent: () =>
      import('../features/notas/notas')
        .then(m => m.Notas),
  },
];
