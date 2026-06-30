import { Route } from "@angular/router";

export const DIRECTORS_ROUTES: Route[] = [
   {
    path: 'notas',
    loadComponent: () =>
      import('../features/notas/notas')
        .then(m => m.Notas),
  },
    // },
    // {
    //     path: 'profile',
    //     component: Profile
    // }
];