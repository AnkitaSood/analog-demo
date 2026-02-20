import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./pages/home.component').then(m => m.HomeComponent),
    },
    {
        path: 'genre/:id',
        loadComponent: () => import('./pages/genre/genre-page.component').then(m => m.GenrePageComponent),
    },
    {
        path: 'checkout',
        loadComponent: () => import('./pages/checkout.component').then(m => m.CheckoutComponent),
    },
    {
        path: '**',
        redirectTo: '',
    },
];
