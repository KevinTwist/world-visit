import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ThemeService } from '../services/theme.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false,
})
export class LoginPage {
  email: string = '';
  password: string = '';
  mostrarPassword: boolean = false;
  isDark: boolean;

  constructor(private router: Router, private themeService: ThemeService) {
    this.themeService.darkMode$.subscribe(dark => {
      this.isDark = dark;
    });
    this.isDark = this.themeService.isDark;
  }

  iniciarSesion(){
    this.router.navigate(['/tabs/tab1']);
  }

  togglePassword(){
    this.mostrarPassword = !this.mostrarPassword;
  }

  toggleTheme() {
    this.themeService.toggle();
  }
}
