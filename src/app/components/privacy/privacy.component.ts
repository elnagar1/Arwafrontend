import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-privacy',
  standalone: true,
  imports: [TranslatePipe],
  template: `
    <h1>{{ 'PRIVACY.TITLE' | translate }}</h1>
    <p class="intro">{{ 'PRIVACY.INTRO' | translate }}</p>
    @for (section of sections; track section) {
      <section class="panel">
        <h2>{{ 'PRIVACY.' + section + '_TITLE' | translate }}</h2>
        <p>{{ 'PRIVACY.' + section | translate }}</p>
      </section>
    }
  `,
  styleUrl: '../../students/student-pages.css',
  styles: ':host { display: block; max-width: 800px; margin: 0 auto; }'
})
export class PrivacyComponent {
  readonly sections = ['WHAT', 'WHY', 'WHO', 'GUEST', 'DELETE'];
}
