import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { Movie } from '../../models/movies.model';
import { MainHeaderService } from './../../../../core/services/main-header.service';
import { MoviesService } from './../../services/movies.service';

@Component({
  selector: 'app-movies-list',
  templateUrl: './movies-list.component.html',
  styleUrls: ['./movies-list.component.scss']
})
export class MoviesListComponent implements OnInit {
  movies$!: Observable<Movie[]>;

  allMovies: Movie[] = [];

  constructor(
    protected mainHeaderService: MainHeaderService,
    protected moviesService: MoviesService
  ) {
    this.mainHeaderService.setTitle('menu.movies');
  }

  ngOnInit(): void {
    this.movies$ = this.moviesService.getMovies().pipe(
      tap(res => {
        this.allMovies = res;
      })
    );
  }

  onScrollDown() {
    console.log('scrolled down!!');
  }
}
