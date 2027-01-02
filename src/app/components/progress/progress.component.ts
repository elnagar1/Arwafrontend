import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

import { StudentService } from '../../students/student.service';
import { Progress } from '../../students/types';
import { ProgressViewComponent } from '../progress-view/progress-view.component';
import { StudentNavComponent } from '../student-nav/student-nav.component';

@Component({
  selector: 'app-progress',
  standalone: true,
  imports: [ProgressViewComponent, RouterLink, StudentNavComponent, TranslatePipe],
  template: `
    <app-student-nav />
    <h1>{{ 'STUDENT.PROGRESS' | translate }}</h1>
    @if (students.student(); as student) {
      <p class="intro">{{ 'PROGRESS.WELCOME' | translate: { name: student.name } }}</p>
    } @else {
      <p class="panel">{{ 'PROGRESS.GUEST' | translate }} <a routerLink="/account">{{ 'STUDENT.SIGN_IN_OR_UP' | translate }}</a></p>
    }
    @if (progress(); as progress) {
      <app-progress-view [progress]="progress" />
    } @else {
      <p class="message">{{ (failed() ? 'COURSES.ERR_LOAD' : 'COURSES.LOADING') | translate }}</p>
    }
  `,
  styleUrl: '../../students/student-pages.css'
})
export class ProgressComponent {
  students = inject(StudentService);
  progress = signal<Progress | null>(null);
  failed = signal(false);

  constructor() {
    this.students.progress().subscribe({
      next: (progress) => this.progress.set(progress),
      error: (err) => {
        console.error('Failed to load progress', err);
        this.failed.set(true);
      }
    });
  }
}
