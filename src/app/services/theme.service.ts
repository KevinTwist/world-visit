import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private _darkMode$ = new BehaviorSubject<boolean>(false);
  darkMode$ = this._darkMode$.asObservable();

  get isDark(): boolean {
    return this._darkMode$.getValue();
  }

  toggle() {
    const newValue = !this._darkMode$.getValue();
    this._darkMode$.next(newValue);
    if (newValue) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }

  init() {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      this._darkMode$.next(true);
      document.documentElement.classList.add('dark');
    }
  }
}
