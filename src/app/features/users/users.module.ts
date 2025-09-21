import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { About } from './components/about/about';
import { Courses } from './components/courses/courses';
import { Home } from './components/home/home';
import { Trainers } from './components/trainers/trainers';
import { Layout } from './layout/layout';

const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      { path: 'home', component: Home },
      { path: 'courses', component: Courses },
      { path: 'trainers', component: Trainers },
      { path: 'about', component: About },
      { path: '', pathMatch: 'full', redirectTo: 'home' },
    ],
  },
];
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class UsersModule {}
