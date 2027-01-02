import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { firstValueFrom } from 'rxjs';

import { environment } from '../../../../environments/environment';
import { shrinkImage } from '../../../site/shrink-image';
import { Settings, SiteService, imageUrl } from '../../../site/site.service';
import { IconComponent } from '../../../icons/icon.component';

@Component({
  selector: 'app-admin-settings',
  standalone: true,
  imports: [IconComponent, CommonModule, FormsModule, TranslatePipe],
  templateUrl: './admin-settings.component.html',
  styleUrl: './admin-settings.component.css'
})
export class AdminSettingsComponent implements OnInit {
  private http = inject(HttpClient);
  private translate = inject(TranslateService);
  private site = inject(SiteService);

  readonly imageUrl = imageUrl;
  /** The logo stays PNG to keep a transparent background. */
  readonly images = [
    { key: 'platform_logo_url', title: 'ADMIN.LOGO', hint: 'ADMIN.LOGO_HINT', maxSize: 512, type: 'image/png' },
    { key: 'instructor_image_url', title: 'ADMIN.PHOTO', hint: 'ADMIN.PHOTO_HINT', maxSize: 800, type: 'image/jpeg' }
  ] as const;

  settings: Settings = {
    platform_name_ar: '',
    platform_name_en: '',
    platform_logo_url: '',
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
  loadFailed = false;
  saving = false;
  /** The setting whose image is being uploaded. */
  uploading: string | null = null;

  ngOnInit() {
    this.http.get<Settings>(`${environment.apiUrl}/settings`).subscribe({
      next: (data) => {
        // Merge fetched data with defaults
        this.settings = { ...this.settings, ...data };
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        alert(this.translate.instant('ADMIN.ERR_LOAD_SETTINGS'));
        this.loading = false;
        // Saving the empty form would wipe the real settings.
        this.loadFailed = true;
      }
    });
  }

  async uploadImage(image: AdminSettingsComponent['images'][number], input: HTMLInputElement) {
    const file = input.files?.[0];
    input.value = ''; // lets the same file be picked again
    if (!file) {
      return;
    }

    this.uploading = image.key;
    try {
      const blob = await shrinkImage(file, image.maxSize, image.type).catch((err) => {
        console.error(err);
        alert(this.translate.instant('ADMIN.ERR_IMAGE_TYPE'));
        return null;
      });
      if (!blob) {
        return;
      }
      const body = new FormData();
      body.append('image', blob, 'image');
      // Null when the session has expired: the interceptor is already opening the login page.
      const saved = await firstValueFrom(this.http.post<{ path: string }>(`${environment.apiUrl}/images`, body), { defaultValue: null });
      if (saved) {
        this.settings[image.key] = saved.path;
      }
    } catch (err) {
      console.error(err);
      alert(this.translate.instant('ADMIN.ERR_UPLOAD'));
    } finally {
      this.uploading = null;
    }
  }

  saveSettings() {
    this.saving = true;
    const settings = { ...this.settings };
    this.http.post(`${environment.apiUrl}/settings`, settings).subscribe({
      next: () => {
        this.saving = false;
        this.site.set(settings);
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
