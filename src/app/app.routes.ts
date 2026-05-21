import { Routes } from '@angular/router';
import { MainLayout } from './layout/main-layout/main-layout';
import { UnauthorizedAccess } from './features/unauthorized-access/unauthorized-access';
import { Facultad } from './features/facultad/facultad';

export const routes: Routes = [
  {
    path: 'auth',
    loadChildren: () =>
      import('./routes/auth.routes').then(m => m.AUTH_ROUTES),
  },
  {
    path: '',
    component: MainLayout,
    children: [
      {
        path: 'admin',
        loadChildren: () =>
          import('./routes/admin.routes').then(m => m.ADMIN_ROUTES),
      },
    ],
  },
  {
    path: '**',
    component: UnauthorizedAccess,
  },
];
