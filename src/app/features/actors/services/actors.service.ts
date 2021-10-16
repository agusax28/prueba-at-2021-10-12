import { HttpClient, HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AppConfigService } from 'src/app/core/services/app-config.service';
import { Actor } from '../models/actors.model';

@Injectable()
export class ActorsService {
  constructor(
    protected http: HttpClient,
    protected appConfigService: AppConfigService
  ) {}

  getAll(): Observable<Actor[]> {
    return this.http.get<Actor[]>(`${this.appConfigService.getApi()}/actors`);
  }

  getPaginated(
    page: number = 1,
    limit: number = 4
  ): Observable<HttpResponse<any>> {
    return this.http.get(
      `${this.appConfigService.getApi()}/actors?_page=${page}&_limit=${limit}`,
      { observe: 'response' }
    );
  }

  getById(id: number): Observable<Actor> {
    return this.http.get<Actor>(
      `${this.appConfigService.getApi()}/actors?id=${id}`
    );
  }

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
}
