import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

/** Links between the student's own pages. */
@Component({
  selector: 'app-student-nav',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, TranslatePipe],
  template: `
    <nav class="tool-pills" [attr.aria-label]="'STUDENT.NAV' | translate">
      @for (page of pages; track page.path) {
        <a [routerLink]="page.path" routerLinkActive="active" ariaCurrentWhenActive="page" class="tool-pill">{{ page.icon }} {{ page.label | translate }}</a>
      }
    </nav>
  `,
  styles: '.tool-pills { margin-bottom: 30px; }'
})
export class StudentNavComponent {
  readonly pages = [
    { path: '/exams', icon: '📝', label: 'STUDENT.EXAMS' },
    { path: '/challenge', icon: '🔥', label: 'STUDENT.CHALLENGE' },
    { path: '/progress', icon: '📈', label: 'STUDENT.PROGRESS' },
    { path: '/account', icon: '👤', label: 'STUDENT.ACCOUNT' }
  ];
}
