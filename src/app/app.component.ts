import { Component, OnInit, inject } from '@angular/core';
import { RouterOutlet, RouterModule } from '@angular/router';
import { TranslatePipe, TranslateDirective } from '@ngx-translate/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

import { environment } from '../environments/environment';
import { LanguageService } from './i18n/language.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterModule, TranslatePipe, TranslateDirective, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  title = 'frontend';
  private http = inject(HttpClient);
  language = inject(LanguageService);
  whatsapp_number = '01033466109';
  isMobileMenuOpen = false;

  toggleMobileMenu() {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  ngOnInit() {
    this.http.get<{ [key: string]: string }>(`${environment.apiUrl}/settings`).subscribe({
      next: (data) => {
        if(data['whatsapp_number']) {
          this.whatsapp_number = data['whatsapp_number'];
        }
      },
      error: (err) => console.error('Failed to load settings in nav', err)
    });
  }
}
