import { OverlayModule } from '@angular/cdk/overlay';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { APP_INITIALIZER, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { NgxSpinnerModule } from 'ngx-spinner';
import { of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { CoreModule } from './core/core.module';
import { SharedModule } from './shared/shared.module';

export function initApp(http: HttpClient, translate: TranslateService) {
  return () =>
    new Promise<boolean>((resolve: (res: boolean) => void) => {
      const url = '/assets/i18n';
      const sufix = '.json';
      const defaultLocale = 'es';
      const storageLocale = localStorage.getItem('locale');
      const locale = storageLocale || defaultLocale;

      http
        .get(`${url}/${locale}${sufix}`)
        .pipe(catchError(() => of(null)))
        .subscribe(response => {
          translate.setTranslation(locale, response || {});
          translate.setDefaultLang(defaultLocale);
          translate.use(locale);

          resolve(true);
        });
    });
}

@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule,
    OverlayModule,
    TranslateModule.forRoot(),
    CoreModule,
    SharedModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    HttpClientModule,
    NgxSpinnerModule
  ],
  providers: [
    {
      provide: APP_INITIALIZER,
      useFactory: initApp,
      deps: [HttpClient, TranslateService],
      multi: true
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}
