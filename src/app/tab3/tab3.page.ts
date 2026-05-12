import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ThemeService } from '../services/theme.service';

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  standalone: false,
})
export class Tab3Page {
  isDark: boolean;

  constructor(private router: Router, private themeService: ThemeService) {
    this.themeService.darkMode$.subscribe(dark => {
      this.isDark = dark;
    });
    this.isDark = this.themeService.isDark;
  }

  logout() {
    this.router.navigate(['/']);
  }

  toggleTheme() {
    this.themeService.toggle();
  }
}
