import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { SharedModule } from 'src/app/shared/shared.module';
import { MoviesRoutingModule } from './movies-routing.module';
import { MoviesDetailFormComponent } from './pages/detail/form/movies-detail-form.component';
import { MoviesDetailInfoComponent } from './pages/detail/info/movies-detail-info.component';
import { MoviesDetailComponent } from './pages/detail/movies-detail.component';
import { MoviesListComponent } from './pages/list/movies-list.component';
import { MoviesService } from './services/movies.service';

@NgModule({
  declarations: [
    MoviesListComponent,
    MoviesDetailComponent,
    MoviesDetailFormComponent,
    MoviesDetailInfoComponent
  ],
  imports: [CommonModule, MoviesRoutingModule, SharedModule],
  providers: [MoviesService]
})
export class MoviesModule {}
