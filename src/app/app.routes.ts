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
                path: 'room-details/:id',
                loadComponent: () => {
                    return import('./features/room-details/room-details').then((m) => m.RoomDetails)
                }
            },
            {
                path: 'location',
                loadComponent: () => {
                    return import('./pages/local/local').then((m) => m.Local)
                },
                canActivate: [authGuard]
            },
             {
                path: 'contacts',
                loadComponent: () => {
                    return import('./pages/contacts/contacts').then((m) => m.Contacts)
                },
                canActivate: [authGuard]
            },
            {
                path: 'events',
                loadComponent: () => {
                    return import('./pages/events/events').then((m) => m.Events)
                },
                canActivate: [authGuard]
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
