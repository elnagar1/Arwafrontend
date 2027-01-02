import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { IconComponent } from '../../icons/icon.component';
import { IconName } from '../../icons/icons';

/** Links between the student's own pages. */
@Component({
  selector: 'app-student-nav',
  standalone: true,
  imports: [IconComponent, RouterLink, RouterLinkActive, TranslatePipe],
  template: `
    <nav class="tool-pills" [attr.aria-label]="'STUDENT.NAV' | translate">
      @for (page of pages; track page.path) {
        <a [routerLink]="page.path" routerLinkActive="active" ariaCurrentWhenActive="page" class="tool-pill"><app-icon [name]="page.icon" /> {{ page.label | translate }}</a>
      }
    </nav>
  `,
  styles: '.tool-pills { margin-bottom: 30px; }'
})
export class StudentNavComponent {
  readonly pages: { path: string; icon: IconName; label: string }[] = [
    { path: '/exams', icon: 'clipboard-list', label: 'STUDENT.EXAMS' },
    { path: '/challenge', icon: 'target', label: 'STUDENT.CHALLENGE' },
    { path: '/progress', icon: 'chart-line', label: 'STUDENT.PROGRESS' },
    { path: '/account', icon: 'user', label: 'STUDENT.ACCOUNT' }
  ];
}
