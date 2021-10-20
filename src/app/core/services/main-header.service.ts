import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MainHeaderService {
  title$: BehaviorSubject<string> = new BehaviorSubject<string>('');
  back$: BehaviorSubject<string> = new BehaviorSubject<string>('');

  constructor() {}

  setTitle(title: string): void {
    this.title$.next(title);
  }

  setBack(back: string): void {
    this.back$.next(back);
  }
}
