import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./home/home').then((m) => m.Home),
  },

  {
    path: 'about',
    loadComponent: () => import('./about/about').then((m) => m.About),
  },
  {
    path: 'contact',
    loadComponent: () => import('./contact/contact').then((m) => m.Contact),
  },

  {
    path: 'builder-financing',
    loadComponent: () => import('./builder/builder').then((m) => m.Builder),
  },

  {
    path: 'buyer-loans',
    loadComponent: () => import('./builder/builder').then((m) => m.Builder),
  },
];
