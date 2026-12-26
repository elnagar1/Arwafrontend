import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-admin-settings',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslatePipe],
  templateUrl: './admin-settings.component.html',
  styleUrl: './admin-settings.component.css'
})
export class AdminSettingsComponent implements OnInit {
  private http = inject(HttpClient);
  private translate = inject(TranslateService);

  settings: { [key: string]: string } = {
    whatsapp_number: '',
    instructor_name_ar: '',
    instructor_name_en: '',
    instructor_role_ar: '',
    instructor_role_en: '',
    instructor_bio_ar: '',
    instructor_bio_en: '',
    instructor_image_url: ''
  };

  loading = true;
  saving = false;

  ngOnInit() {
    this.http.get<{ [key: string]: string }>(`${environment.apiUrl}/settings`).subscribe({
      next: (data) => {
        // Merge fetched data with defaults
        this.settings = { ...this.settings, ...data };
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        alert(this.translate.instant('ADMIN.ERR_LOAD_SETTINGS'));
        this.loading = false;
      }
    });
  }

  saveSettings() {
    this.saving = true;
    this.http.post(`${environment.apiUrl}/settings`, this.settings).subscribe({
      next: () => {
        this.saving = false;
        alert(this.translate.instant('ADMIN.SETTINGS_SAVED'));
      },
      error: (err) => {
        console.error(err);
        this.saving = false;
        alert(this.translate.instant('ADMIN.ERR_SAVE'));
      }
    });
  }
}
