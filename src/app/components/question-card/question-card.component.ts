import { Component, computed, inject, input, output } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

import { LanguageService } from '../../i18n/language.service';
import { Answer, Question } from '../../students/types';
import { IconComponent } from '../../icons/icon.component';

/** One question. Once its right answer is known, it shows the correction instead of taking an answer. */
@Component({
  selector: 'app-question-card',
  standalone: true,
  imports: [IconComponent, TranslatePipe],
  templateUrl: './question-card.component.html',
  styleUrl: './question-card.component.css'
})
export class QuestionCardComponent {
  language = inject(LanguageService);

  question = input.required<Question>();
  answer = input<Answer>(null);
  number = input<number>();
  disabled = input(false);
  choose = output<number>();

  corrected = computed(() => this.question().correct !== undefined);
  options = computed(() => this.question().options.map((option, index) => this.language.pick(option, this.question().options_en?.[index])));
  /** Keeps the radio buttons of one question together. */
  name = computed(() => `question-${this.number() ?? 0}-${this.question().id}`);
}
