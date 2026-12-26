import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

import { LanguageService } from '../../i18n/language.service';
import { LESSONS, LessonText } from './lesson-content';

@Component({
  selector: 'app-lesson',
  standalone: true,
  imports: [CommonModule, RouterLink, TranslatePipe],
  templateUrl: './lesson.component.html',
  styleUrl: './lesson.component.css'
})
export class LessonComponent {
  private language = inject(LanguageService);
  private params = toSignal(inject(ActivatedRoute).paramMap);

  /** Undefined when the address names a lesson that doesn't exist. */
  lesson = computed<LessonText | undefined>(() => LESSONS[this.language.lang()][this.params()?.get('id') ?? '']);
}
