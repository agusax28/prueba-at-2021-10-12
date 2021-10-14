import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { MoviesRoutingModule } from './movies-routing.module';
import { MoviesDetailComponent } from './pages/detail/movies-detail.component';
import { MoviesListComponent } from './pages/list/movies-list.component';
import { MoviesService } from './services/movies.service';

@NgModule({
  declarations: [MoviesListComponent, MoviesDetailComponent],
  imports: [CommonModule, MoviesRoutingModule],
  providers: [MoviesService]
})
export class MoviesModule {}
