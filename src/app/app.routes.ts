import { Routes } from '@angular/router';
import { Error404 } from './features/users/shared/error404/error404';

export const routes: Routes = [
  {
    path: 'users',
    loadChildren: () => import('./features/users/users.module').then((m) => m.UsersModule),
  },
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'users',
  },
  {
    path: '**',
    component: Error404,
  },
];
