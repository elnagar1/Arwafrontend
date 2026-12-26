import { Component, AfterViewInit, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TranslatePipe, TranslateDirective } from '@ngx-translate/core';
import { HttpClient } from '@angular/common/http';

import { environment } from '../../../environments/environment';
import { LanguageService } from '../../i18n/language.service';

declare var AOS: any;

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [RouterLink, CommonModule, TranslatePipe, TranslateDirective],
  templateUrl: './landing.component.html',
  styleUrl: './landing.component.css'
})
export class LandingComponent implements AfterViewInit, OnInit {
  private http = inject(HttpClient);
  private language = inject(LanguageService);
  
  settings: { [key: string]: string } = {
    whatsapp_number: '01033466109',
    instructor_name_ar: 'أ. أروى عبد الرحمن',
    instructor_name_en: 'Ms. Arwa Abdulrahman',
    instructor_role_ar: 'أستاذة علوم الحاسب',
    instructor_role_en: 'Computer Science Instructor',
    instructor_image_url: 'assets/arwa_profile.jpg'
  };

  get localizedName() {
    return this.language.pick(this.settings['instructor_name_ar'], this.settings['instructor_name_en']);
  }

  get localizedRole() {
    return this.language.pick(this.settings['instructor_role_ar'], this.settings['instructor_role_en']);
  }

  get localizedBio() {
    return this.language.pick(this.settings['instructor_bio_ar'], this.settings['instructor_bio_en']);
  }

  ngOnInit() {
    this.http.get<{ [key: string]: string }>(`${environment.apiUrl}/settings`).subscribe({
      next: (data) => {
        if(Object.keys(data).length > 0) {
          this.settings = { ...this.settings, ...data };
        }
      },
      error: (err) => console.error('Failed to load settings', err)
    });
  }

  ngAfterViewInit() {
    if (typeof AOS !== 'undefined') {
      setTimeout(() => {
        AOS.init({
          duration: 800,
          once: true,
          offset: 100
        });
        AOS.refresh();
      }, 100);
    }
  }
}
