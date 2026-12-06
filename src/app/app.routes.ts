import { Routes } from '@angular/router';

export const routes: Routes = [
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
];
