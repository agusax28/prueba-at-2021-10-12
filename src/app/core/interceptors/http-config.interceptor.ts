import {
  HttpErrorResponse,
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest
} from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { catchError, map, switchMap } from 'rxjs/operators';

@Injectable()
export class HttpConfigInterceptor implements HttpInterceptor {
  constructor() {}

  intercept(
    request: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    return of('1a2b3c').pipe(
      switchMap(token => {
        if (token) {
          request = request.clone({
            setHeaders: {
              Authorization: token,
              Accept: 'application/json',
              'Content-Type': 'application/json'
            }
          });
        }

        return next.handle(request).pipe(
          catchError((error: HttpErrorResponse) => throwError(error)),
          map((event: HttpEvent<any>) => event)
        );
      })
    );
  }
}
