import { HttpClient, HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError, mergeMap } from 'rxjs/operators';
import { AppConfigService } from 'src/app/core/services/app-config.service';
import { Company } from './../models/companies.model';

@Injectable()
export class CompaniesService {
  constructor(
    protected http: HttpClient,
    protected appConfigService: AppConfigService
  ) {}

  /**
   * Get all companies
   * @returns Array of company
   */
  getAll(filter: string = ''): Observable<Company[]> {
    return this.http.get<Company[]>(
      `${this.appConfigService.getApi()}/companies${filter}`
    );
  }

  /**
   * Get paginated company
   * @param page Index of page to search (default: 1)
   * @param limit Limit per page to search (default: 4)
   * @returns Page of companies
   */
  getPaginated(
    page: number = 1,
    limit: number = 4
  ): Observable<HttpResponse<any>> {
    return this.http.get(
      `${this.appConfigService.getApi()}/companies?_page=${page}&_limit=${limit}`,
      { observe: 'response' }
    );
  }

  /**
   * Get company by id
   * @param id Company id
   * @returns Company
   */
  getById(id: number): Observable<Company> {
    return this.http.get<Company>(
      `${this.appConfigService.getApi()}/companies/${id}`
    );
  }

  /**
   * Get companies by array of ids
   * @param ids Array companies id
   * @returns Return array of companies
   */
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

  /**
   * Save a company (create or update)
   * @param company Company object
   * @returns Updated company object
   */
  save(company: Company): Observable<Company> {
    return company.id ? this.update(company) : this.create(company);
  }

  protected update(company: Company): Observable<Company> {
    return this.http.put<Company>(
      `${this.appConfigService.getApi()}/companies/${company.id}`,
      company
    );
  }

  protected create(company: Company): Observable<Company> {
    return this.http.post<Company>(
      `${this.appConfigService.getApi()}/companies`,
      company
    );
  }

  /**
   * Delete a company
   * @param id Company id
   */
  delete(id: number): Observable<Company> {
    return this.http.delete<Company>(
      `${this.appConfigService.getApi()}/companies/${id}`
    );
  }

  deleteMovie(id: number): Observable<Company> {
    return this.getAll(`?movies_like=${id}`).pipe(
      catchError(error => throwError(error)),
      mergeMap((companies: Company[]) => {
        let company = companies[0];
        let cIndex = company.movies.findIndex(id => id === id);
        company.movies.splice(cIndex, 1);
        return this.save(company);
      })
    );
  }
}
