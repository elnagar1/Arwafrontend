import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

import { environment } from '../../../../environments/environment';
import { LanguageService } from '../../../i18n/language.service';
import { IconComponent } from '../../../icons/icon.component';

interface Course {
  id: number;
  title: string;
  title_en?: string;
}

interface Video {
  id?: number;
  course_id: number;
  title: string;
  title_en?: string;
  description?: string;
  description_en?: string;
  youtube_url: string;
  notes_url?: string;
  quiz_url?: string;
  available_from?: string;
  available_until?: string;
  is_locked?: boolean;
  is_free?: boolean;
  section?: string | null;
  section_en?: string | null;
  course?: Course;
}

@Component({
  selector: 'app-admin-videos',
  standalone: true,
  imports: [IconComponent, CommonModule, FormsModule, TranslatePipe],
  templateUrl: './admin-videos.component.html',
  styleUrl: './admin-videos.component.css'
})
export class AdminVideosComponent implements OnInit {
  private http = inject(HttpClient);
  private translate = inject(TranslateService);
  language = inject(LanguageService);

  videos: Video[] = [];
  courses: Course[] = [];
  
  loading = true;
  saving = false;
  showForm = false;
  isEditing = false;
  
  currentVideo: Video = this.getEmptyVideo();

  ngOnInit() {
    this.fetchData();
  }

  fetchData() {
    this.loading = true;
    
    // Fetch courses for the dropdown
    this.http.get<Course[]>(`${environment.apiUrl}/courses?admin=1`).subscribe(c => {
      this.courses = c;
      
      // Fetch videos with admin=1 to get all URLs even if locked
      this.http.get<Video[]>(`${environment.apiUrl}/videos?admin=1`).subscribe({
        next: (data) => {
          this.videos = data;
          this.loading = false;
        },
        error: (err) => {
          console.error(err);
          alert(this.translate.instant('ADMIN.ERR_LOAD'));
          this.loading = false;
        }
      });
    });
  }

  /** Sections already used in the chosen course, offered while typing. */
  get sections(): string[] {
    return [...new Set(this.courseVideos.map((video) => video.section).filter((section): section is string => !!section))];
  }

  /** A section used before brings its English name with it. */
  fillSectionEnglish() {
    const known = this.courseVideos.find((video) => video.section === this.currentVideo.section && video.section_en);
    if (known) {
      this.currentVideo.section_en = known.section_en;
    }
  }

  private get courseVideos(): Video[] {
    return this.videos.filter((video) => video.course_id === Number(this.currentVideo.course_id));
  }

  openForm() {
    this.currentVideo = this.getEmptyVideo();
    if (this.courses.length > 0) {
      this.currentVideo.course_id = this.courses[0].id;
    }
    this.isEditing = false;
    this.showForm = true;
  }

  editVideo(video: Video) {
    this.currentVideo = { ...video }; // Clone the object
    
    // Format dates for datetime-local input (YYYY-MM-DDThh:mm)
    if (this.currentVideo.available_from) {
      this.currentVideo.available_from = this.currentVideo.available_from.substring(0, 16);
    }
    if (this.currentVideo.available_until) {
      this.currentVideo.available_until = this.currentVideo.available_until.substring(0, 16);
    }
    
    this.isEditing = true;
    this.showForm = true;
  }

  closeForm() {
    this.showForm = false;
  }

  saveVideo() {
    this.saving = true;
    
    if (this.isEditing && this.currentVideo.id) {
      // Update
      this.http.put(`${environment.apiUrl}/videos/${this.currentVideo.id}`, this.currentVideo)
        .subscribe({
          next: () => {
            this.saving = false;
            this.showForm = false;
            this.fetchData();
            alert(this.translate.instant('ADMIN.LESSON_UPDATED'));
          },
          error: (err) => {
            this.saving = false;
            console.error(err);
            alert(this.translate.instant('ADMIN.ERR_SAVE'));
          }
        });
    } else {
      // Create
      this.http.post(`${environment.apiUrl}/videos`, this.currentVideo)
        .subscribe({
          next: () => {
            this.saving = false;
            this.showForm = false;
            this.fetchData();
            alert(this.translate.instant('ADMIN.LESSON_ADDED'));
          },
          error: (err) => {
            this.saving = false;
            console.error(err);
            alert(this.translate.instant('ADMIN.ERR_SAVE'));
          }
        });
    }
  }

  deleteVideo(id?: number) {
    if (!id) return;
    
    if (confirm(this.translate.instant('ADMIN.CONFIRM_DELETE'))) {
      this.http.delete(`${environment.apiUrl}/videos/${id}`)
        .subscribe({
          next: () => {
            this.fetchData();
            alert(this.translate.instant('ADMIN.LESSON_DELETED'));
          },
          error: (err) => {
            console.error(err);
            alert(this.translate.instant('ADMIN.ERR_DELETE'));
          }
        });
    }
  }

  private getEmptyVideo(): Video {
    return {
      course_id: 0,
      title: '',
      title_en: '',
      youtube_url: '',
      description: '',
      description_en: '',
      notes_url: '',
      quiz_url: '',
      available_from: '',
      available_until: '',
      is_locked: false,
      is_free: false,
      section: '',
      section_en: ''
    };
  }
}
