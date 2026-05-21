import { Route } from "@angular/router";
import { DashboardStudent } from "../features/dashboard/student/dashboard-student/dashboard-student";

export const STUDENT_ROUTES: Route[] = [
    {
        path: '',
        component: DashboardStudent
    },
    {
        path: 'dashboard',
        pathMatch: 'full',
        redirectTo: 'DashboardStudent'   
    },
    // },
    // {
    //     path: 'profile',
    //     component: Profile
    // }
];