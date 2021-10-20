import { HttpResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { catchError, concatMap, tap } from 'rxjs/operators';
import { Movie } from '../../models/movies.model';
import { MainHeaderService } from './../../../../core/services/main-header.service';
import { MoviesService } from './../../services/movies.service';

@Component({
  selector: 'app-movies-list',
  templateUrl: './movies-list.component.html',
  styleUrls: ['./movies-list.component.scss']
})
export class MoviesListComponent implements OnInit {
  movies$!: Observable<any>;
  currentPage$ = new BehaviorSubject<number>(1);

  allMovies: Movie[] = [];
  private totalPages!: number;
  private currentPage!: number;

  constructor(
    protected mainHeaderService: MainHeaderService,
    protected moviesService: MoviesService,
    private spinner: NgxSpinnerService,
    private router: Router
  ) {
    this.mainHeaderService.setTitle('menu.movies');
    this.mainHeaderService.setBack('');
  }

  ngOnInit(): void {
    this.getMovies();
  }

  onScrollDown(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage$.next(this.currentPage + 1);
    }
  }

  onAddClick(): void {
    this.router.navigate(['/movies/add']);
  }

  onCardClick(id: any): void {
    this.router.navigate([`/movies/${id}`]);
  }

  protected getMovies(): void {
    this.movies$ = this.currentPage$.asObservable().pipe(
      tap((page: number) => {
        this.spinner.show();
        this.currentPage = page;
      }),
      concatMap((page: number) =>
        this.moviesService.getPaginated(this.currentPage).pipe(
          catchError(error => {
            this.spinner.hide();
            return throwError(error);
          }),
          tap((res: HttpResponse<any>) => {
            if (!this.totalPages) {
              const totalCount = Number(res.headers.get('x-total-count')) ?? 0;
              this.totalPages = Math.ceil(totalCount / res.body.length);
            }
            res.body.forEach((movie: Movie) => this.allMovies.push(movie));
            this.spinner.hide();
          })
        )
      )
    );
  }
}
