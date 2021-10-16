import { HttpClient, HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AppConfigService } from './../../../core/services/app-config.service';

@Injectable()
export class MoviesService {
  constructor(
    protected http: HttpClient,
    protected appConfigService: AppConfigService
  ) {}

  getMovies(
    page: number = 1,
    limit: number = 4
  ): Observable<HttpResponse<any>> {
    return this.http.get(
      `${this.appConfigService.getApi()}/movies?_page=${page}&_limit=${limit}`,
      { observe: 'response' }
    );
  }
}
