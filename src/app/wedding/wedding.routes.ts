import { Routes } from '@angular/router';
import { WeddingShell } from './wedding-shell';

/** Mounted at /wedding in app.routes.ts, outside SiteShell. */
export default [
  {
    path: '',
    component: WeddingShell,
    children: [
      { path: '', loadComponent: () => import('./pages/details/details-page').then((m) => m.DetailsPage) },
      { path: 'szallas', loadComponent: () => import('./pages/stay/stay-page').then((m) => m.StayPage) },
      { path: 'visszajelzes', loadComponent: () => import('./pages/rsvp/rsvp-page').then((m) => m.RsvpPage) },
      { path: '**', redirectTo: '' },
    ],
  },
] satisfies Routes;
