import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DirtyGuard } from './../../core/guards/dirty.guard';
import { MoviesDetailComponent } from './pages/detail/movies-detail.component';
import { MoviesListComponent } from './pages/list/movies-list.component';

const routes: Routes = [
  { path: '', component: MoviesListComponent },
  {
    path: 'add',
    component: MoviesDetailComponent,
    canDeactivate: [DirtyGuard]
  },
  { path: ':id', component: MoviesDetailComponent, canDeactivate: [DirtyGuard] }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MoviesRoutingModule {}
