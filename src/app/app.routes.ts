import { Routes } from '@angular/router';
import { authGuard } from './core/auth-guard';

export const routes: Routes = [
    {
        path: 'layout',
        loadComponent: () => {
            return import('./core/components/layout/layout').then((m) => m.Layout)
        },
        children: [
            {
                path: '',
                redirectTo: 'home',
                pathMatch: 'full'
            },
            {
                path: 'home',
                loadComponent: () => {
                    return import('./pages/home/home').then((m) => m.Home)
                }
            },
            {
                path: 'rooms',
                loadComponent: () => {
                    return import('./pages/rooms/rooms').then((m) => m.Rooms)
                }
            },
            {
                path: 'team',
                loadComponent: () => {
                    return import('./pages/team/team').then((m) => m.Team)
                }
            }
        ]
    },
    {
        path: 'admin-layout',
        loadComponent: () => {
            return import('./core/components/admin-layout/admin-layout').then((m) => m.AdminLayout)
        },
        children: [
            {
                path: '',
                redirectTo: 'login',
                pathMatch: 'full'
            },
            {
                path: 'login',
                loadComponent: () => {
                    return import('./pages/login/login').then((m) => m.Login)
                }
            },
            {
                path: 'admin',
                loadComponent: () => {
                    return import('./pages/admin/admin').then((m) => m.Admin)
                },
                canActivate: [authGuard]
            },
            {
                path: 'access-denied',
                loadComponent: () => {
                    return import('./pages/access-denied/access-denied').then((m) => m.AccessDenied)
                }
            }
        ]
    },
    
    
];
