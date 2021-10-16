import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Movie } from '../models/movies.model';
import { AppConfigService } from './../../../core/services/app-config.service';

@Injectable()
export class MoviesService {
  constructor(
    protected http: HttpClient,
    protected appConfigService: AppConfigService
  ) {}

  getMovies(page: number = 1, limit: number = 5): Observable<Movie[]> {
    return this.http.get<Movie[]>(
      `${this.appConfigService.getApi()}/movies?_page=${page}&_limit=${limit}`
    );
  }
}
