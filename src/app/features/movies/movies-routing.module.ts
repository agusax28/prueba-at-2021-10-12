import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MoviesDetailComponent } from './pages/detail/movies-detail.component';
import { MoviesListComponent } from './pages/list/movies-list.component';

const routes: Routes = [
  { path: '', component: MoviesListComponent },
  { path: 'add', component: MoviesDetailComponent },
  { path: ':id', component: MoviesDetailComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MoviesRoutingModule {}
