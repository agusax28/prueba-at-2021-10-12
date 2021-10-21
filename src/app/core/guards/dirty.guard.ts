import { Injectable } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  CanDeactivate,
  RouterStateSnapshot,
  UrlTree
} from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DirtyGuard implements CanDeactivate<DirtyComponent> {
  constructor(private translate: TranslateService) {}

  canDeactivate(
    component: DirtyComponent,
    next: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ):
    | Observable<boolean | UrlTree>
    | Promise<boolean | UrlTree>
    | boolean
    | UrlTree {
    if (component.canDeactivate()) {
      return confirm(this.translate.instant('movies.cancel.message'));
    } else {
      return true;
    }
  }
}

export declare interface DirtyComponent {
  canDeactivate: () => boolean | Observable<boolean>;
}
