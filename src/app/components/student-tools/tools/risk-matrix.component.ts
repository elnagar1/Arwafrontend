import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

import { riskGrade } from './tools-logic';
import { IconComponent } from '../../../icons/icon.component';

interface Risk {
  id: number;
  name: string;
  impact: number;
  likelihood: number;
}

@Component({
  selector: 'app-risk-matrix',
  standalone: true,
  imports: [IconComponent, FormsModule, TranslatePipe],
  template: `
    <p class="tool-formula">{{ 'TOOLS.RISK_FORMULA' | translate }}</p>
    <form class="tool-fields" (ngSubmit)="add()">
      <label style="flex: 3 1 220px">{{ 'TOOLS.RISK_NAME' | translate }}<input type="text" name="name" maxlength="80" [(ngModel)]="name"></label>
      <label>{{ 'TOOLS.RISK_IMPACT' | translate }}
        <select name="impact" [(ngModel)]="impact">
          @for (level of levels; track level) { <option [ngValue]="level">{{ level }} - {{ 'TOOLS.RISK_LEVEL_' + level | translate }}</option> }
        </select>
      </label>
      <label>{{ 'TOOLS.RISK_LIKELIHOOD' | translate }}
        <select name="likelihood" [(ngModel)]="likelihood">
          @for (level of levels; track level) { <option [ngValue]="level">{{ level }} - {{ 'TOOLS.RISK_LEVEL_' + level | translate }}</option> }
        </select>
      </label>
      <button type="submit" class="tool-pill active" [disabled]="!name().trim()">{{ 'TOOLS.RISK_ADD' | translate }}</button>
    </form>

    <div class="tool-table-wrap">
      <table class="tool-table risk-matrix">
        <tr><th>{{ 'TOOLS.RISK_IMPACT' | translate }} \\ {{ 'TOOLS.RISK_LIKELIHOOD' | translate }}</th>
          @for (l of levels; track l) { <th>{{ 'TOOLS.RISK_LEVEL_' + l | translate }}</th> }
        </tr>
        @for (i of [3, 2, 1]; track i) {
          <tr><th>{{ 'TOOLS.RISK_LEVEL_' + i | translate }}</th>
            @for (l of levels; track l) {
              <td [class]="'risk-' + grade(i, l)">{{ 'TOOLS.RISK_' + grade(i, l) | translate }} ({{ i * l }})
                @for (risk of risksAt(i, l); track risk.id) { <div>• {{ risk.name }}</div> }
              </td>
            }
          </tr>
        }
      </table>
    </div>

    <h3>{{ 'TOOLS.RISK_ORDER' | translate }}</h3>
    @if (sorted().length) {
      <ol class="risk-list">
        @for (risk of sorted(); track risk.id) {
          <li><span>{{ risk.name }}</span>
            <strong [class]="'risk-' + grade(risk.impact, risk.likelihood)"><bdi dir="ltr">{{ risk.impact }} × {{ risk.likelihood }} = {{ risk.impact * risk.likelihood }}</bdi></strong>
            <button type="button" class="tool-pill" [attr.aria-label]="('TOOLS.RISK_REMOVE' | translate) + ' ' + risk.name" (click)="remove(risk)"><app-icon name="x" /></button>
          </li>
        }
      </ol>
    } @else {
      <p class="tool-note">{{ 'TOOLS.RISK_EMPTY' | translate }}</p>
    }
  `,
  styles: `
    .risk-matrix td { width: 28%; }
    .risk-VERY_LOW { background: rgba(34, 197, 94, 0.15); }
    .risk-LOW { background: rgba(34, 197, 94, 0.35); }
    .risk-MEDIUM { background: rgba(234, 179, 8, 0.35); }
    .risk-HIGH { background: rgba(249, 115, 22, 0.5); }
    .risk-VERY_HIGH { background: rgba(220, 38, 38, 0.7); }
    .risk-list { padding-inline-start: 25px; }
    .risk-list li { padding: 6px 0; }
    .risk-list strong { display: inline-block; white-space: nowrap; margin: 0 10px; padding: 3px 10px; border-radius: 8px; }
    .risk-list .tool-pill { padding: 2px 10px; }
  `
})
export class RiskMatrixComponent {
  private translate = inject(TranslateService);
  private nextId = 4;

  readonly levels = [1, 2, 3];
  readonly grade = riskGrade;
  name = signal('');
  impact = signal(2);
  likelihood = signal(2);
  risks = signal<Risk[]>([
    { id: 1, name: this.translate.instant('TOOLS.RISK_EXAMPLE_1'), impact: 3, likelihood: 3 },
    { id: 2, name: this.translate.instant('TOOLS.RISK_EXAMPLE_2'), impact: 3, likelihood: 1 },
    { id: 3, name: this.translate.instant('TOOLS.RISK_EXAMPLE_3'), impact: 1, likelihood: 2 }
  ]);
  sorted = computed(() => [...this.risks()].sort((a, b) => b.impact * b.likelihood - a.impact * a.likelihood));

  risksAt(impact: number, likelihood: number): Risk[] {
    return this.risks().filter((risk) => risk.impact === impact && risk.likelihood === likelihood);
  }

  add() {
    const name = this.name().trim();
    if (name) {
      this.risks.update((risks) => [...risks, { id: this.nextId++, name, impact: this.impact(), likelihood: this.likelihood() }]);
      this.name.set('');
    }
  }

  remove(risk: Risk) {
    this.risks.update((risks) => risks.filter((other) => other !== risk));
  }
}
