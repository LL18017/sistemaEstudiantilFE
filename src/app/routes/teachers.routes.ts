import { Route } from "@angular/router";
import { DashboardTeacher } from "../features/dashboard/teacher/dashboard-teacher/dashboard-teacher";

export const TEACHER_ROUTES: Route[] = [
    {
           path: '',
           component: DashboardTeacher
       },
       {
           path: 'dashboard',
           pathMatch: 'full',
           redirectTo: 'DashboardTeacher'   
       },
    // },
    // {
    //     path: 'profile',
    //     component: Profile
    // }
];