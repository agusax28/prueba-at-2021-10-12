import { HttpClient, HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError, mergeMap } from 'rxjs/operators';
import { AppConfigService } from 'src/app/core/services/app-config.service';
import { Actor } from '../models/actors.model';

@Injectable()
export class ActorsService {
  constructor(
    protected http: HttpClient,
    protected appConfigService: AppConfigService
  ) {}

  /**
   * Get all actors
   * @returns Array of actor
   */
  getAll(filter: string = ''): Observable<Actor[]> {
    return this.http.get<Actor[]>(
      `${this.appConfigService.getApi()}/actors${filter}`
    );
  }

  /**
   * Get paginated actor
   * @param page Index of page to search (default: 1)
   * @param limit Limit per page to search (default: 4)
   * @returns Page of actors
   */
  getPaginated(
    page: number = 1,
    limit: number = 4
  ): Observable<HttpResponse<any>> {
    return this.http.get(
      `${this.appConfigService.getApi()}/actors?_page=${page}&_limit=${limit}`,
      { observe: 'response' }
    );
  }

  /**
   * Get actor by id
   * @param id Actor id
   * @returns Actor
   */
  getById(id: number): Observable<Actor> {
    return this.http.get<Actor>(
      `${this.appConfigService.getApi()}/actors/${id}`
    );
  }

  /**
   * Get actors by array of ids
   * @param ids Array actors id
   * @returns Return array of actors
   */
  getByIds(ids: number[]): Observable<Actor[]> {
    let idParam = '';
    ids.forEach((id: number, i: number) => {
      if (i != 0) {
        idParam += '&';
      }
      idParam += `id=${id}`;
    });
    return this.http.get<Actor[]>(
      `${this.appConfigService.getApi()}/actors?${idParam}`
    );
  }

  /**
   * Save an actor (create or update)
   * @param actor Actor object
   * @returns Updated actor object
   */
  save(actor: Actor): Observable<Actor> {
    return actor.id ? this.update(actor) : this.create(actor);
  }

  protected update(actor: Actor): Observable<Actor> {
    return this.http.put<Actor>(
      `${this.appConfigService.getApi()}/actors/${actor.id}`,
      actor
    );
  }

  protected create(actor: Actor): Observable<Actor> {
    return this.http.post<Actor>(
      `${this.appConfigService.getApi()}/actors`,
      actor
    );
  }

  /**
   * Delete a actor
   * @param id Actor id
   */
  delete(id: number): Observable<Actor> {
    return this.http.delete<Actor>(
      `${this.appConfigService.getApi()}/actors/${id}`
    );
  }

  deleteMovie(id: number): Observable<Actor> {
    return this.getAll(`?movies_like=${id}`).pipe(
      catchError(error => throwError(error)),
      mergeMap((actors: Actor[]) => {
        let actor = actors[0];
        let aIndex = actor.movies.findIndex(id => id === id);
        actor.movies.splice(aIndex, 1);
        return this.save(actor);
      })
    );
  }
}
