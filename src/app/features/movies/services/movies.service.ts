import { HttpClient, HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { AppConfigService } from './../../../core/services/app-config.service';
import { Movie } from './../models/movies.model';

@Injectable()
export class MoviesService {
  constructor(
    protected http: HttpClient,
    protected appConfigService: AppConfigService
  ) {}

  /**
   * Get all movies
   * @returns Array of movie
   */
  getAll(): Observable<Movie[]> {
    return this.http.get<Movie[]>(`${this.appConfigService.getApi()}/movies`);
  }

  /**
   * Get paginated movie
   * @param page Index of page to search (default: 1)
   * @param limit Limit per page to search (default: 4)
   * @returns Page of movies
   */
  getPaginated(
    page: number = 1,
    limit: number = 4
  ): Observable<HttpResponse<any>> {
    return this.http.get(
      `${this.appConfigService.getApi()}/movies?_page=${page}&_limit=${limit}`,
      { observe: 'response' }
    );
  }

  /**
   * Get movie by id
   * @param id Movie id
   * @returns Movie
   */
  getById(id: number): Observable<Movie> {
    return this.http.get<Movie>(
      `${this.appConfigService.getApi()}/movies/${id}`
    );
  }

  /**
   * Get movies by array of ids
   * @param ids Array movies id
   * @returns Return array of movies
   */
  getByIds(ids: number[]): Observable<Movie[]> {
    let idParam = '';
    ids.forEach((id: number, i: number) => {
      if (i != 0) {
        idParam += '&';
      }
      idParam += `id=${id}`;
    });
    return this.http.get<Movie[]>(
      `${this.appConfigService.getApi()}/movies?${idParam}`
    );
  }

  /**
   * Get new movie object
   * @returns Return empty movie
   */
  getNew(): Observable<Movie> {
    return of({
      id: null,
      title: '',
      poster: '',
      genre: [],
      year: 0,
      duration: 0,
      imdbRating: 0,
      actors: []
    } as Movie);
  }

  /**
   * Save a movie
   * @param movie Movie object
   * @returns Updated movie object
   */
  save(movie: Movie): Observable<Movie> {
    return movie.id ? this.update(movie) : this.create(movie);
  }

  protected update(movie: Movie): Observable<Movie> {
    return this.http.put<Movie>(
      `${this.appConfigService.getApi()}/movies/${movie.id}`,
      movie
    );
  }

  protected create(movie: Movie): Observable<Movie> {
    return this.http.post<Movie>(
      `${this.appConfigService.getApi()}/movies`,
      movie
    );
  }

  /**
   * Delete a movie
   * @param id Movie id
   */
  delete(id: number): Observable<Movie> {
    return this.http.delete<Movie>(
      `${this.appConfigService.getApi()}/movies/${id}`
    );
  }
}
