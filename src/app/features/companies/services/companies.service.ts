import { HttpClient, HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AppConfigService } from 'src/app/core/services/app-config.service';
import { Company } from '../models/companies.model';

@Injectable()
export class CompaniesService {
  constructor(
    protected http: HttpClient,
    protected appConfigService: AppConfigService
  ) {}

  getAll(): Observable<Company[]> {
    return this.http.get<Company[]>(
      `${this.appConfigService.getApi()}/companies`
    );
  }

  getPaginated(
    page: number = 1,
    limit: number = 4
  ): Observable<HttpResponse<any>> {
    return this.http.get(
      `${this.appConfigService.getApi()}/companies?_page=${page}&_limit=${limit}`,
      { observe: 'response' }
    );
  }

  getById(id: number): Observable<Company> {
    return this.http.get<Company>(
      `${this.appConfigService.getApi()}/companies?id=${id}`
    );
  }

  getByIds(ids: number[]): Observable<Company[]> {
    let idParam = '';
    ids.forEach((id: number, i: number) => {
      if (i != 0) {
        idParam += '&';
      }
      idParam += `id=${id}`;
    });
    return this.http.get<Company[]>(
      `${this.appConfigService.getApi()}/companies?${idParam}`
    );
  }
}
