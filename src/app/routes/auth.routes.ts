import { Route } from "@angular/router";
import { Login } from "../features/auth/login/login/login";

export const AUTH_ROUTES: Route[] = [
    {
        path: 'login',
        component: Login
    },
     {
        path: '',
        pathMatch: 'full',
        redirectTo: 'login'   
    },
    // },
    // {
    //     path: 'profile',
    //     component: Profile
    // }
];